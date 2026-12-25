(function (global) {
  'use strict';

  var CHROMATIC_NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
  var OCTAVE_NUMBERED_BASE = ['1', '1#', '2', '2#', '3', '4', '4#', '5', '5#', '6', '6#', '7'];

  var INSECURE_MESSAGE = 'Phone microphone requires HTTPS (Touch Piano mode still works right now).';

  var MIN_FREQ_HZ = 110;
  var MAX_FREQ_HZ = 1050;
  var YIN_BUFFER_SIZE = 4096;
  var YIN_THRESHOLD = 0.18;
  var YIN_FALLBACK_MAX = 0.32;
  var CENTS_TOLERANCE = 45;
  var SEMITONE_TOLERANCE = CENTS_TOLERANCE / 100;

  function midiToFreq(midi) {
    return 440 * Math.pow(2, (midi - 69) / 12);
  }

  function freqToFloatMidi(freq) {
    return 69 + 12 * (Math.log(freq / 440) / Math.LN2);
  }

  function midiToPitch(midi) {
    var rounded = Math.round(midi);
    var pitchClass = ((rounded % 12) + 12) % 12;
    var octave = Math.floor(rounded / 12) - 1;
    return CHROMATIC_NAMES[pitchClass] + String(octave);
  }

  function pitchToMidi(pitch) {
    if (typeof pitch !== 'string') {
      return null;
    }
    var match = /^([A-G]#?)(-?\d+)$/.exec(pitch.trim());
    if (!match) {
      return null;
    }
    var pc = CHROMATIC_NAMES.indexOf(match[1]);
    if (pc === -1) {
      return null;
    }
    var octave = parseInt(match[2], 10);
    return (octave + 1) * 12 + pc;
  }

  // Build NOTE_FREQ for 'C3' (MIDI 48) through 'A5' (MIDI 81) with A4 = 440 Hz.
  var NOTE_FREQ = {};
  (function buildNoteFreq() {
    for (var midi = 48; midi <= 81; midi++) {
      NOTE_FREQ[midiToPitch(midi)] = midiToFreq(midi);
    }
  })();

  var RH_LABEL_TO_PITCH = {
    '1': 'C4',
    '2': 'D4',
    '3': 'E4',
    '4': 'F4',
    '5': 'G4',
    '5#': 'G#4',
    '6': 'A4',
    '7': 'B4',
    "1'": 'C5',
    "2'": 'D5',
    "3'": 'E5',
    "4'": 'F5',
    "5'": 'G5',
    "6'": 'A5'
  };

  var LH_LABEL_TO_PITCH = {
    '1': 'C3',
    '2': 'D3',
    '3': 'E3',
    '4': 'F3',
    '5': 'G3',
    '6': 'A3',
    '7': 'B3'
  };

  var PITCH_TO_LABEL = {};
  (function buildReverseLabelMap() {
    var lhKeys = Object.keys(LH_LABEL_TO_PITCH);
    for (var i = 0; i < lhKeys.length; i++) {
      PITCH_TO_LABEL[LH_LABEL_TO_PITCH[lhKeys[i]]] = lhKeys[i];
    }
    var rhKeys = Object.keys(RH_LABEL_TO_PITCH);
    for (var j = 0; j < rhKeys.length; j++) {
      PITCH_TO_LABEL[RH_LABEL_TO_PITCH[rhKeys[j]]] = rhKeys[j];
    }
  })();

  function midiToLabel(midi) {
    var rounded = Math.round(midi);
    var pitch = midiToPitch(rounded);
    if (Object.prototype.hasOwnProperty.call(PITCH_TO_LABEL, pitch)) {
      return PITCH_TO_LABEL[pitch];
    }
    var pc = ((rounded % 12) + 12) % 12;
    var octave = Math.floor(rounded / 12) - 1;
    var base = OCTAVE_NUMBERED_BASE[pc];
    if (base === '5#') {
      return '5#';
    }
    if (octave >= 5) {
      if (base.indexOf('#') !== -1) {
        return base.charAt(0) + "'#";
      }
      return base + "'";
    }
    return base;
  }

  function resolveTargetMidi(targetLabel) {
    if (typeof targetLabel === 'number' && isFinite(targetLabel)) {
      return targetLabel;
    }
    if (typeof targetLabel !== 'string') {
      return null;
    }
    var key = targetLabel.trim();
    if (!key) {
      return null;
    }
    if (key.indexOf('LH:') === 0) {
      var lhPart = key.slice(3);
      if (Object.prototype.hasOwnProperty.call(LH_LABEL_TO_PITCH, lhPart)) {
        return pitchToMidi(LH_LABEL_TO_PITCH[lhPart]);
      }
    }
    if (key.indexOf('RH:') === 0) {
      var rhPart = key.slice(3);
      if (Object.prototype.hasOwnProperty.call(RH_LABEL_TO_PITCH, rhPart)) {
        return pitchToMidi(RH_LABEL_TO_PITCH[rhPart]);
      }
    }
    if (Object.prototype.hasOwnProperty.call(RH_LABEL_TO_PITCH, key)) {
      return pitchToMidi(RH_LABEL_TO_PITCH[key]);
    }
    if (Object.prototype.hasOwnProperty.call(LH_LABEL_TO_PITCH, key)) {
      return pitchToMidi(LH_LABEL_TO_PITCH[key]);
    }
    return pitchToMidi(key);
  }

  function resolveDetectedMidi(detectedMidi) {
    if (typeof detectedMidi === 'number' && isFinite(detectedMidi)) {
      return detectedMidi;
    }
    if (typeof detectedMidi === 'string') {
      var fromLabelOrPitch = resolveTargetMidi(detectedMidi);
      return fromLabelOrPitch;
    }
    if (detectedMidi && typeof detectedMidi === 'object') {
      if (typeof detectedMidi.midi === 'number' && isFinite(detectedMidi.midi)) {
        var cents = typeof detectedMidi.cents === 'number' && isFinite(detectedMidi.cents)
          ? detectedMidi.cents
          : 0;
        return detectedMidi.midi + cents / 100;
      }
      if (typeof detectedMidi.pitch === 'string') {
        return pitchToMidi(detectedMidi.pitch);
      }
    }
    return null;
  }

  /**
   * Matches a detected MIDI pitch against a target numbered label or pitch name.
   * Enforces exact semitone match within +/- 45 cents, and allows +/- 12 semitones
   * when octaveForgiving is enabled so 61-key keyboards and octave shifts work smoothly.
   */
  function matchLabel(detectedMidi, targetLabel, octaveForgiving) {
    var forgiving = octaveForgiving === undefined ? true : Boolean(octaveForgiving);
    var det = resolveDetectedMidi(detectedMidi);
    var target = resolveTargetMidi(targetLabel);
    if (det === null || target === null) {
      return false;
    }

    if (Math.abs(det - target) <= SEMITONE_TOLERANCE) {
      return true;
    }

    if (forgiving) {
      if (
        Math.abs(det - (target - 12)) <= SEMITONE_TOLERANCE ||
        Math.abs(det - (target + 12)) <= SEMITONE_TOLERANCE
      ) {
        return true;
      }
      // Also check LH octave 3 base (+/- 12) when targetLabel is a shared '1'..'7' label.
      if (
        typeof targetLabel === 'string' &&
        Object.prototype.hasOwnProperty.call(LH_LABEL_TO_PITCH, targetLabel.trim())
      ) {
        var lhMidi = pitchToMidi(LH_LABEL_TO_PITCH[targetLabel.trim()]);
        if (
          lhMidi !== null &&
          (Math.abs(det - lhMidi) <= SEMITONE_TOLERANCE ||
            Math.abs(det - (lhMidi - 12)) <= SEMITONE_TOLERANCE ||
            Math.abs(det - (lhMidi + 12)) <= SEMITONE_TOLERANCE)
        ) {
          return true;
        }
      }
    }

    return false;
  }

  // Shared Web Audio API context for synth + microphone analysis (critical on iOS Safari).
  var sharedAudioCtx = null;
  var unlockBound = false;

  function getAudioContextConstructor() {
    if (!global) {
      return null;
    }
    return global.AudioContext || global.webkitAudioContext || null;
  }

  function resumeAudioContext(ctx) {
    if (!ctx) {
      return Promise.resolve(null);
    }
    if (ctx.state === 'suspended' || ctx.state === 'interrupted') {
      try {
        return ctx.resume().then(
          function () {
            return ctx;
          },
          function () {
            return ctx;
          }
        );
      } catch (_err) {
        return Promise.resolve(ctx);
      }
    }
    return Promise.resolve(ctx);
  }

  function bindIosUnlockListeners() {
    if (unlockBound || !global || !global.document || typeof global.document.addEventListener !== 'function') {
      return;
    }
    unlockBound = true;
    var events = ['touchstart', 'touchend', 'pointerdown', 'keydown'];
    function handleGesture() {
      if (!sharedAudioCtx) {
        return;
      }
      resumeAudioContext(sharedAudioCtx);
      if (sharedAudioCtx.state === 'running') {
        for (var i = 0; i < events.length; i++) {
          global.document.removeEventListener(events[i], handleGesture, true);
        }
      }
    }
    for (var i = 0; i < events.length; i++) {
      global.document.addEventListener(events[i], handleGesture, true);
    }
  }

  function ensureAudioContext() {
    if (sharedAudioCtx && sharedAudioCtx.state !== 'closed') {
      resumeAudioContext(sharedAudioCtx);
      return sharedAudioCtx;
    }
    var Ctor = getAudioContextConstructor();
    if (!Ctor) {
      return null;
    }
    try {
      sharedAudioCtx = new Ctor();
    } catch (_err) {
      return null;
    }
    bindIosUnlockListeners();
    resumeAudioContext(sharedAudioCtx);
    return sharedAudioCtx;
  }

  function resolvePitchFrequency(pitch) {
    if (typeof pitch === 'number' && isFinite(pitch) && pitch > 0) {
      if (pitch <= 108) {
        return midiToFreq(pitch);
      }
      return pitch;
    }
    if (typeof pitch !== 'string') {
      return null;
    }
    var key = pitch.trim();
    if (Object.prototype.hasOwnProperty.call(NOTE_FREQ, key)) {
      return NOTE_FREQ[key];
    }
    if (Object.prototype.hasOwnProperty.call(RH_LABEL_TO_PITCH, key)) {
      return NOTE_FREQ[RH_LABEL_TO_PITCH[key]] || midiToFreq(pitchToMidi(RH_LABEL_TO_PITCH[key]));
    }
    if (Object.prototype.hasOwnProperty.call(LH_LABEL_TO_PITCH, key)) {
      return NOTE_FREQ[LH_LABEL_TO_PITCH[key]] || midiToFreq(pitchToMidi(LH_LABEL_TO_PITCH[key]));
    }
    var midi = pitchToMidi(key);
    if (midi !== null) {
      return midiToFreq(midi);
    }
    return null;
  }

  /**
   * Warm multi-harmonic Web Audio API piano synth reusing a single shared AudioContext.
   */
  function playPianoNote(pitch, durationSec, volume) {
    var freq = resolvePitchFrequency(pitch);
    if (!freq || !(freq > 0)) {
      return false;
    }
    var ctx = ensureAudioContext();
    if (!ctx) {
      return false;
    }

    var dur = typeof durationSec === 'number' && durationSec > 0.04 ? durationSec : 0.65;
    var vol = typeof volume === 'number' && isFinite(volume) ? Math.max(0, Math.min(1, volume)) : 0.24;
    if (vol === 0) {
      return true;
    }

    var now = ctx.currentTime;
    var stopTime = now + dur + 0.14;

    // Hammer-bright-to-warm lowpass filter.
    var filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    var attackCutoff = Math.min(7200, Math.max(900, freq * 6.5));
    var sustainCutoff = Math.min(2600, Math.max(500, freq * 2.3));
    filter.frequency.setValueAtTime(attackCutoff, now);
    filter.frequency.exponentialRampToValueAtTime(sustainCutoff, now + Math.min(0.35, dur * 0.65));
    filter.Q.setValueAtTime(0.85, now);

    // Master piano amplitude envelope.
    var masterGain = ctx.createGain();
    var attackEnd = now + 0.007;
    var decayMid = now + Math.min(0.095, dur * 0.35);
    masterGain.gain.setValueAtTime(0.0001, now);
    masterGain.gain.linearRampToValueAtTime(vol, attackEnd);
    masterGain.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol * 0.54), decayMid);
    masterGain.gain.exponentialRampToValueAtTime(0.0001, stopTime - 0.01);

    filter.connect(masterGain);
    masterGain.connect(ctx.destination);

    // Fundamental (triangle for warm acoustic body) + subtle detuned unison + 2nd & 3rd partials.
    var partials = [
      { type: 'triangle', ratio: 1, detune: -1.5, gain: 0.64, endOffset: 0 },
      { type: 'sine', ratio: 1, detune: 1.5, gain: 0.28, endOffset: 0 },
      { type: 'sine', ratio: 2, detune: 0.5, gain: 0.18, endOffset: -0.05 },
      { type: 'sine', ratio: 3, detune: 0, gain: 0.06, endOffset: -0.12 }
    ];

    var nyquistSafe = (ctx.sampleRate || 44100) * 0.45;
    var activeOscCount = 0;

    function checkCleanup() {
      activeOscCount -= 1;
      if (activeOscCount <= 0) {
        try {
          filter.disconnect();
          masterGain.disconnect();
        } catch (_err) {
          // Ignore post-stop disconnect errors.
        }
      }
    }

    for (var i = 0; i < partials.length; i++) {
      var p = partials[i];
      var partialFreq = freq * p.ratio;
      if (partialFreq >= nyquistSafe) {
        continue;
      }
      var osc = ctx.createOscillator();
      var pGain = ctx.createGain();
      osc.type = p.type;
      osc.frequency.setValueAtTime(partialFreq, now);
      if (p.detune) {
        osc.detune.setValueAtTime(p.detune, now);
      }

      var partialStop = Math.max(now + 0.06, stopTime + p.endOffset);
      pGain.gain.setValueAtTime(p.gain, now);
      if (p.ratio >= 2) {
        pGain.gain.exponentialRampToValueAtTime(0.0001, partialStop);
      }

      osc.connect(pGain);
      pGain.connect(filter);

      activeOscCount += 1;
      osc.onended = (function (partialGainNode) {
        return function () {
          try {
            partialGainNode.disconnect();
          } catch (_err) {
            // Ignore disconnect errors.
          }
          checkCleanup();
        };
      })(pGain);

      osc.start(now);
      osc.stop(partialStop);
    }

    return true;
  }

  function sensitivityToRmsThreshold(sensitivity) {
    var s = typeof sensitivity === 'number' && isFinite(sensitivity) ? sensitivity : 0.5;
    var clamped = Math.min(1.0, Math.max(0.1, s));
    // Maps 0.1 -> ~0.040 RMS (quiet room rejection), 0.5 -> ~0.0117 RMS, 1.0 -> ~0.0025 RMS.
    return 0.055 * Math.pow(0.045, clamped);
  }

  /**
   * YIN pitch detector tuned for 110 Hz to 1050 Hz on a 4096-sample Float32Array buffer.
   * Preallocated scratch buffers can be supplied to run with zero per-frame allocations.
   */
  function detectPitchYIN(buffer, sampleRate, rmsThreshold, scratch) {
    var n = buffer.length;
    if (!n || !(sampleRate > 0)) {
      return { freq: null, clarity: 0, rms: 0 };
    }

    // DC-compensated RMS amplitude calculation.
    var mean = 0;
    for (var i = 0; i < n; i++) {
      mean += buffer[i];
    }
    mean /= n;

    var sumSq = 0;
    for (var j = 0; j < n; j++) {
      var centered = buffer[j] - mean;
      sumSq += centered * centered;
    }
    var rms = Math.sqrt(sumSq / n);
    var gate = typeof rmsThreshold === 'number' && rmsThreshold >= 0 ? rmsThreshold : 0.0117;
    if (rms < gate) {
      return { freq: null, clarity: 0, rms: rms };
    }

    var tauMin = Math.max(2, Math.floor(sampleRate / MAX_FREQ_HZ));
    var tauMax = Math.min(Math.floor(n / 2) - 2, Math.ceil(sampleRate / MIN_FREQ_HZ));
    if (tauMax <= tauMin) {
      return { freq: null, clarity: 0, rms: rms };
    }

    var windowSize = Math.min(n >> 1, n - tauMax - 1);
    var startOffset = Math.max(0, n - windowSize - tauMax - 1);

    var diff = scratch && scratch.diff && scratch.diff.length > tauMax + 1
      ? scratch.diff
      : new Float32Array(tauMax + 2);
    var cmnd = scratch && scratch.cmnd && scratch.cmnd.length > tauMax + 1
      ? scratch.cmnd
      : new Float32Array(tauMax + 2);

    diff[0] = 0;
    cmnd[0] = 1;
    var runningSum = 0;

    for (var tau = 1; tau <= tauMax + 1; tau++) {
      var sum = 0;
      var baseIdx = startOffset;
      var shiftedIdx = startOffset + tau;
      for (var k = 0; k < windowSize; k++) {
        var delta = buffer[baseIdx + k] - buffer[shiftedIdx + k];
        sum += delta * delta;
      }
      diff[tau] = sum;
      runningSum += sum;
      cmnd[tau] = runningSum > 0 ? (sum * tau) / runningSum : 1;
    }

    // Step 4: Find first local minimum below YIN_THRESHOLD to avoid sub-octave errors.
    var bestTau = -1;
    for (var t = tauMin; t <= tauMax; t++) {
      if (cmnd[t] < YIN_THRESHOLD) {
        while (t + 1 <= tauMax && cmnd[t + 1] < cmnd[t]) {
          t += 1;
        }
        bestTau = t;
        break;
      }
    }

    // Fallback: global minimum if sufficiently periodic (< YIN_FALLBACK_MAX).
    if (bestTau === -1) {
      var minVal = Infinity;
      var minIdx = -1;
      for (var g = tauMin; g <= tauMax; g++) {
        if (cmnd[g] < minVal) {
          minVal = cmnd[g];
          minIdx = g;
        }
      }
      if (minIdx !== -1 && minVal < YIN_FALLBACK_MAX) {
        bestTau = minIdx;
      }
    }

    if (bestTau === -1) {
      return { freq: null, clarity: 0, rms: rms };
    }

    // Step 5: Parabolic interpolation around bestTau on CMND curve.
    var s0 = cmnd[bestTau - 1];
    var s1 = cmnd[bestTau];
    var s2 = cmnd[bestTau + 1];
    var refinedTau = bestTau;
    var interpolatedMin = s1;

    var denom = 2 * (s0 + s2 - 2 * s1);
    if (Math.abs(denom) > 1e-12) {
      var offset = (s0 - s2) / denom;
      if (offset > -0.6 && offset < 0.6) {
        refinedTau = bestTau + offset;
        interpolatedMin = s1 - ((s2 - s0) * (s2 - s0)) / (4 * denom);
      }
    }

    var freq = sampleRate / refinedTau;
    if (!(freq >= MIN_FREQ_HZ && freq <= MAX_FREQ_HZ)) {
      return { freq: null, clarity: 0, rms: rms };
    }

    var clarity = Math.max(0, Math.min(1, 1 - interpolatedMin));
    return {
      freq: freq,
      clarity: clarity,
      rms: rms
    };
  }

  function median3(a, b, c) {
    if (a > b) {
      if (b > c) return b;
      return a > c ? c : a;
    }
    if (a > c) return a;
    return b > c ? c : b;
  }

  function freqToPitchPayload(freq, clarity, rms, stable) {
    var floatMidi = freqToFloatMidi(freq);
    var nearestMidi = Math.round(floatMidi);
    var cents = Math.round((floatMidi - nearestMidi) * 100);
    var pitch = midiToPitch(nearestMidi);
    var pc = ((nearestMidi % 12) + 12) % 12;
    var letter = CHROMATIC_NAMES[pc];
    var label = midiToLabel(nearestMidi);

    return {
      freq: freq,
      pitch: pitch,
      label: label,
      letter: letter,
      midi: nearestMidi,
      cents: cents,
      clarity: clarity,
      rms: rms,
      stable: Boolean(stable)
    };
  }

  function silentPitchPayload(rms, clarity) {
    return {
      freq: null,
      pitch: null,
      label: null,
      letter: null,
      midi: null,
      cents: 0,
      clarity: clarity || 0,
      rms: rms || 0,
      stable: false
    };
  }

  /**
   * Creates a real-time microphone YIN pitch listener for acoustic/digital pianos.
   */
  function createMicListener(options) {
    var opts = options || {};
    var onPitch = typeof opts.onPitch === 'function' ? opts.onPitch : function () {};
    var onStatus = typeof opts.onStatus === 'function' ? opts.onStatus : function () {};
    var currentSensitivity = opts.sensitivity === undefined ? 0.5 : opts.sensitivity;
    var currentOctaveForgiving = opts.octaveForgiving === undefined ? true : Boolean(opts.octaveForgiving);
    var rmsThreshold = sensitivityToRmsThreshold(currentSensitivity);

    var running = false;
    var starting = false;
    var stream = null;
    var sourceNode = null;
    var analyserNode = null;
    var rafId = null;

    var timeBuffer = new Float32Array(YIN_BUFFER_SIZE);
    var yinScratch = {
      diff: new Float32Array((YIN_BUFFER_SIZE >> 1) + 2),
      cmnd: new Float32Array((YIN_BUFFER_SIZE >> 1) + 2)
    };

    // 2-frame pitch stability + 3-frame median filter state to suppress octave glitches.
    var recentFloats = [];
    var silentFrames = 0;

    function isMicEnvironmentSecure() {
      if (!global || !global.isSecureContext) {
        return false;
      }
      if (!global.navigator || !global.navigator.mediaDevices) {
        return false;
      }
      return typeof global.navigator.mediaDevices.getUserMedia === 'function';
    }

    function emitStatus(state, message) {
      try {
        onStatus({ state: state, message: message, octaveForgiving: currentOctaveForgiving });
      } catch (_err) {
        // Keep listener resilient if consumer callback throws.
      }
    }

    if (!isMicEnvironmentSecure()) {
      emitStatus('insecure', INSECURE_MESSAGE);
    }

    function scheduleNextFrame() {
      if (!running) {
        return;
      }
      var raf = (global && global.requestAnimationFrame) || function (cb) {
        return setTimeout(cb, 16);
      };
      rafId = raf(processAudioFrame);
    }

    function cancelNextFrame() {
      if (rafId === null) {
        return;
      }
      var caf = (global && global.cancelAnimationFrame) || clearTimeout;
      caf(rafId);
      rafId = null;
    }

    function processAudioFrame() {
      if (!running || !analyserNode || !sharedAudioCtx) {
        return;
      }

      analyserNode.getFloatTimeDomainData(timeBuffer);
      var result = detectPitchYIN(timeBuffer, sharedAudioCtx.sampleRate, rmsThreshold, yinScratch);

      if (!result.freq) {
        silentFrames += 1;
        if (silentFrames >= 2) {
          recentFloats.length = 0;
        }
        onPitch(silentPitchPayload(result.rms, result.clarity));
        scheduleNextFrame();
        return;
      }

      silentFrames = 0;
      var rawFloatMidi = freqToFloatMidi(result.freq);
      recentFloats.push(rawFloatMidi);
      if (recentFloats.length > 3) {
        recentFloats.shift();
      }

      var filteredFloatMidi = rawFloatMidi;
      var isStable = false;

      if (recentFloats.length === 2) {
        var prev2 = recentFloats[0];
        var curr2 = recentFloats[1];
        if (Math.round(prev2) === Math.round(curr2) && Math.abs(curr2 - prev2) <= 0.7) {
          filteredFloatMidi = 0.5 * (prev2 + curr2);
          isStable = true;
        }
      } else if (recentFloats.length >= 3) {
        filteredFloatMidi = median3(recentFloats[0], recentFloats[1], recentFloats[2]);
        var prevMed = recentFloats[1];
        var currRaw = recentFloats[2];
        var agreesWithPrev = Math.round(filteredFloatMidi) === Math.round(prevMed) ||
          Math.round(filteredFloatMidi) === Math.round(currRaw);
        isStable = agreesWithPrev;
      }

      var filteredFreq = midiToFreq(filteredFloatMidi);
      var nearestMidi = Math.round(filteredFloatMidi);
      var centsOffset = Math.round((filteredFloatMidi - nearestMidi) * 100);
      if (Math.abs(centsOffset) > CENTS_TOLERANCE) {
        isStable = false;
      }

      onPitch(freqToPitchPayload(filteredFreq, result.clarity, result.rms, isStable));
      scheduleNextFrame();
    }

    function teardownAudioNodes() {
      cancelNextFrame();
      if (sourceNode) {
        try {
          sourceNode.disconnect();
        } catch (_err) {
          // Ignore disconnect errors.
        }
        sourceNode = null;
      }
      if (analyserNode) {
        try {
          analyserNode.disconnect();
        } catch (_err) {
          // Ignore disconnect errors.
        }
        analyserNode = null;
      }
      if (stream) {
        var tracks = stream.getTracks ? stream.getTracks() : [];
        for (var i = 0; i < tracks.length; i++) {
          try {
            tracks[i].stop();
          } catch (_err) {
            // Ignore track stop errors.
          }
        }
        stream = null;
      }
      recentFloats.length = 0;
      silentFrames = 0;
    }

    function start() {
      if (running) {
        return Promise.resolve(true);
      }
      if (!isMicEnvironmentSecure()) {
        emitStatus('insecure', INSECURE_MESSAGE);
        return Promise.resolve(false);
      }
      if (starting) {
        return Promise.resolve(false);
      }

      var ctx = ensureAudioContext();
      if (!ctx) {
        emitStatus('error', 'Web Audio API is unavailable in this browser.');
        return Promise.resolve(false);
      }

      starting = true;
      emitStatus('requesting', 'Requesting microphone access...');

      var primaryConstraints = {
        audio: {
          echoCancellation: false,
          noiseSuppression: false,
          autoGainControl: false
        },
        video: false
      };

      return resumeAudioContext(ctx)
        .then(function () {
          return global.navigator.mediaDevices.getUserMedia(primaryConstraints).catch(function (err) {
            if (err && (err.name === 'OverconstrainedError' || err.name === 'TypeError')) {
              return global.navigator.mediaDevices.getUserMedia({ audio: true });
            }
            throw err;
          });
        })
        .then(function (mediaStream) {
          starting = false;
          stream = mediaStream;

          return resumeAudioContext(ctx).then(function () {
            analyserNode = ctx.createAnalyser();
            analyserNode.fftSize = YIN_BUFFER_SIZE;
            analyserNode.smoothingTimeConstant = 0;

            sourceNode = ctx.createMediaStreamSource(mediaStream);
            sourceNode.connect(analyserNode);

            recentFloats.length = 0;
            silentFrames = 0;
            running = true;

            emitStatus('listening', 'Listening for piano notes...');
            scheduleNextFrame();
            return true;
          });
        })
        .catch(function (err) {
          starting = false;
          teardownAudioNodes();
          running = false;

          var errName = err && err.name ? err.name : '';
          if (errName === 'NotAllowedError' || errName === 'PermissionDeniedError' || errName === 'SecurityError') {
            emitStatus('denied', 'Microphone permission denied. Touch Piano mode still works right now.');
          } else {
            var detail = err && err.message ? err.message : 'Microphone unavailable';
            emitStatus('error', detail + ' (Touch Piano mode still works right now).');
          }
          return false;
        });
    }

    function stop() {
      var wasRunning = running || starting;
      running = false;
      starting = false;
      teardownAudioNodes();
      if (wasRunning) {
        onPitch(silentPitchPayload(0, 0));
        emitStatus('stopped', 'Microphone off.');
      }
    }

    function setSensitivity(value) {
      if (typeof value === 'number' && isFinite(value)) {
        currentSensitivity = Math.min(1.0, Math.max(0.1, value));
        rmsThreshold = sensitivityToRmsThreshold(currentSensitivity);
      }
      return currentSensitivity;
    }

    function setOctaveForgiving(value) {
      currentOctaveForgiving = Boolean(value);
      return currentOctaveForgiving;
    }

    function isRunning() {
      return running;
    }

    return {
      start: start,
      stop: stop,
      setSensitivity: setSensitivity,
      setOctaveForgiving: setOctaveForgiving,
      isRunning: isRunning
    };
  }

  var PitchEngine = {
    NOTE_FREQ: NOTE_FREQ,
    RH_LABEL_TO_PITCH: RH_LABEL_TO_PITCH,
    LH_LABEL_TO_PITCH: LH_LABEL_TO_PITCH,
    matchLabel: matchLabel,
    playPianoNote: playPianoNote,
    createMicListener: createMicListener,
    pitchToMidi: pitchToMidi,
    midiToPitch: midiToPitch,
    detectPitchYIN: detectPitchYIN
  };

  if (global) {
    global.PitchEngine = PitchEngine;
  }
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = PitchEngine;
  }
})(typeof window !== 'undefined' ? window : globalThis);
