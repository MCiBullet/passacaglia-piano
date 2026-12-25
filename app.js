(function () {
  'use strict';

  // ---------------- Song Definition: Passacaglia (Easy Version, A minor, 18 bars) ----------------
  const BASE_BPM = 72;
  const BEATS_PER_BAR = 4;
  const TOTAL_SONG_BARS = 18;
  const LEAD_IN_BEATS = 0.85;

  const SONG_BARS = [
    // Part 1: Main Theme (Bars 1-8)
    {
      bar: 1, part: 1, chord: 'Am',
      rh: [
        { label: "3'", offset: 0, dur: 2 },
        { label: "3'", offset: 2, dur: 1 },
        { label: "2'", offset: 3, dur: 0.5 },
        { label: "1'", offset: 3.5, dur: 0.5 }
      ],
      lh: [{ label: '6', offset: 0, dur: 4 }]
    },
    {
      bar: 2, part: 1, chord: 'Dm',
      rh: [
        { label: "4'", offset: 0, dur: 2 },
        { label: "4'", offset: 2, dur: 1 },
        { label: "3'", offset: 3, dur: 0.5 },
        { label: "2'", offset: 3.5, dur: 0.5 }
      ],
      lh: [{ label: '2', offset: 0, dur: 4 }]
    },
    {
      bar: 3, part: 1, chord: 'G',
      rh: [
        { label: "2'", offset: 0, dur: 2 },
        { label: "2'", offset: 2, dur: 1 },
        { label: "1'", offset: 3, dur: 0.5 },
        { label: '7', offset: 3.5, dur: 0.5 }
      ],
      lh: [{ label: '5', offset: 0, dur: 4 }]
    },
    {
      bar: 4, part: 1, chord: 'C',
      rh: [
        { label: "3'", offset: 0, dur: 2 },
        { label: "3'", offset: 2, dur: 1 },
        { label: "2'", offset: 3, dur: 0.5 },
        { label: "1'", offset: 3.5, dur: 0.5 }
      ],
      lh: [{ label: '1', offset: 0, dur: 4 }]
    },
    {
      bar: 5, part: 1, chord: 'F',
      rh: [
        { label: "1'", offset: 0, dur: 2 },
        { label: "1'", offset: 2, dur: 1 },
        { label: '7', offset: 3, dur: 0.5 },
        { label: '6', offset: 3.5, dur: 0.5 }
      ],
      lh: [{ label: '4', offset: 0, dur: 4 }]
    },
    {
      bar: 6, part: 1, chord: 'Dm',
      rh: [
        { label: "2'", offset: 0, dur: 2 },
        { label: "2'", offset: 2, dur: 1 },
        { label: "1'", offset: 3, dur: 0.5 },
        { label: '7', offset: 3.5, dur: 0.5 }
      ],
      lh: [{ label: '2', offset: 0, dur: 4 }]
    },
    {
      bar: 7, part: 1, chord: 'E',
      rh: [
        { label: '7', offset: 0, dur: 2 },
        { label: '7', offset: 2, dur: 1 },
        { label: '6', offset: 3, dur: 0.5 },
        { label: '5#', offset: 3.5, dur: 0.5 }
      ],
      lh: [{ label: '3', offset: 0, dur: 4 }]
    },
    {
      bar: 8, part: 1, chord: 'Am',
      rh: [{ label: '6', offset: 0, dur: 4 }],
      lh: [{ label: '6', offset: 0, dur: 4 }]
    },

    // Part 2: Flowing Version (Bars 9-16)
    {
      bar: 9, part: 2, chord: 'Am',
      rh: [
        { label: '6', offset: 0, dur: 1 },
        { label: "1'", offset: 1, dur: 1 },
        { label: "3'", offset: 2, dur: 1 },
        { label: "1'", offset: 3, dur: 1 }
      ],
      lh: [{ label: '6', offset: 0, dur: 4 }]
    },
    {
      bar: 10, part: 2, chord: 'Dm',
      rh: [
        { label: '6', offset: 0, dur: 1 },
        { label: "2'", offset: 1, dur: 1 },
        { label: "4'", offset: 2, dur: 1 },
        { label: "2'", offset: 3, dur: 1 }
      ],
      lh: [{ label: '2', offset: 0, dur: 4 }]
    },
    {
      bar: 11, part: 2, chord: 'G',
      rh: [
        { label: '5', offset: 0, dur: 1 },
        { label: '7', offset: 1, dur: 1 },
        { label: "2'", offset: 2, dur: 1 },
        { label: '7', offset: 3, dur: 1 }
      ],
      lh: [{ label: '5', offset: 0, dur: 4 }]
    },
    {
      bar: 12, part: 2, chord: 'C',
      rh: [
        { label: '5', offset: 0, dur: 1 },
        { label: "1'", offset: 1, dur: 1 },
        { label: "3'", offset: 2, dur: 1 },
        { label: "1'", offset: 3, dur: 1 }
      ],
      lh: [{ label: '1', offset: 0, dur: 4 }]
    },
    {
      bar: 13, part: 2, chord: 'F',
      rh: [
        { label: '4', offset: 0, dur: 1 },
        { label: '6', offset: 1, dur: 1 },
        { label: "1'", offset: 2, dur: 1 },
        { label: '6', offset: 3, dur: 1 }
      ],
      lh: [{ label: '4', offset: 0, dur: 4 }]
    },
    {
      bar: 14, part: 2, chord: 'Dm',
      rh: [
        { label: '4', offset: 0, dur: 1 },
        { label: '6', offset: 1, dur: 1 },
        { label: "2'", offset: 2, dur: 1 },
        { label: '6', offset: 3, dur: 1 }
      ],
      lh: [{ label: '2', offset: 0, dur: 4 }]
    },
    {
      bar: 15, part: 2, chord: 'E',
      rh: [
        { label: '3', offset: 0, dur: 1 },
        { label: '5#', offset: 1, dur: 1 },
        { label: '7', offset: 2, dur: 1 },
        { label: '5#', offset: 3, dur: 1 }
      ],
      lh: [{ label: '3', offset: 0, dur: 4 }]
    },
    {
      bar: 16, part: 2, chord: 'Am',
      rh: [
        { label: '6', offset: 0, dur: 1 },
        { label: "1'", offset: 1, dur: 1 },
        { label: "3'", offset: 2, dur: 1 },
        { label: "6'", offset: 3, dur: 1 }
      ],
      lh: [{ label: '6', offset: 0, dur: 4 }]
    },

    // Soft Ending (Bars 17-18)
    {
      bar: 17, part: 2, chord: 'E',
      rh: [
        { label: '7', offset: 0, dur: 2 },
        { label: '6', offset: 2, dur: 1 },
        { label: '5#', offset: 3, dur: 1 }
      ],
      lh: [{ label: '3', offset: 0, dur: 4 }]
    },
    {
      bar: 18, part: 2, chord: 'Am',
      rh: [{ label: '6', offset: 0, dur: 4 }],
      lh: [{ label: '6', offset: 0, dur: 4 }]
    }
  ];

  // ---------------- 1-to-1 Aligned Keyboard & Lane Layout ----------------
  const WHITE_KEYS = [
    { id: '3',  label: '3',  letter: 'E', pitch: 'E4', midi: 64 },
    { id: '4',  label: '4',  letter: 'F', pitch: 'F4', midi: 65 },
    { id: '5',  label: '5',  letter: 'G', pitch: 'G4', midi: 67 },
    { id: '6',  label: '6',  letter: 'A', pitch: 'A4', midi: 69 },
    { id: '7',  label: '7',  letter: 'B', pitch: 'B4', midi: 71 },
    { id: "1'", label: "1'", letter: 'C', pitch: 'C5', midi: 72 },
    { id: "2'", label: "2'", letter: 'D', pitch: 'D5', midi: 74 },
    { id: "3'", label: "3'", letter: 'E', pitch: 'E5', midi: 76 },
    { id: "4'", label: "4'", letter: 'F', pitch: 'F5', midi: 77 },
    { id: "5'", label: "5'", letter: 'G', pitch: 'G5', midi: 79 },
    { id: "6'", label: "6'", letter: 'A', pitch: 'A5', midi: 81 }
  ];

  const BLACK_KEYS = [
    { id: '4#',  label: '4#',  letter: 'F#', pitch: 'F#4', midi: 66, afterWhiteIdx: 1, featured: false },
    { id: '5#',  label: '5#',  letter: 'G#', pitch: 'G#4', midi: 68, afterWhiteIdx: 2, featured: true },
    { id: '6#',  label: '6#',  letter: 'A#', pitch: 'A#4', midi: 70, afterWhiteIdx: 3, featured: false },
    { id: "1'#", label: "1'#", letter: 'C#', pitch: 'C#5', midi: 73, afterWhiteIdx: 5, featured: false },
    { id: "2'#", label: "2'#", letter: 'D#', pitch: 'D#5', midi: 75, afterWhiteIdx: 6, featured: false },
    { id: "4'#", label: "4'#", letter: 'F#', pitch: 'F#5', midi: 78, afterWhiteIdx: 8, featured: false },
    { id: "5'#", label: "5'#", letter: 'G#', pitch: 'G#5', midi: 80, afterWhiteIdx: 9, featured: false }
  ];

  const LABEL_TO_LETTER = {
    '1': 'C', '2': 'D', '3': 'E', '4': 'F', '5': 'G', '5#': 'G#', '6': 'A', '7': 'B',
    "1'": 'C', "2'": 'D', "3'": 'E', "4'": 'F', "5'": 'G', "6'": 'A'
  };

  function labelToLaneId(label) {
    if (label === '1') return "1'";
    if (label === '2') return "2'";
    return label;
  }

  function labelToPitch(label, hand) {
    const engine = window.PitchEngine;
    if (engine) {
      if (hand === 'LH' && engine.LH_LABEL_TO_PITCH && engine.LH_LABEL_TO_PITCH[label]) {
        return engine.LH_LABEL_TO_PITCH[label];
      }
      if (engine.RH_LABEL_TO_PITCH && engine.RH_LABEL_TO_PITCH[label]) {
        return engine.RH_LABEL_TO_PITCH[label];
      }
    }
    const fallbackRH = {
      '1': 'C4', '2': 'D4', '3': 'E4', '4': 'F4', '5': 'G4', '5#': 'G#4', '6': 'A4', '7': 'B4',
      "1'": 'C5', "2'": 'D5', "3'": 'E5', "4'": 'F5', "5'": 'G5', "6'": 'A5'
    };
    const fallbackLH = {
      '1': 'C3', '2': 'D3', '3': 'E3', '4': 'F3', '5': 'G3', '6': 'A3', '7': 'B3'
    };
    return (hand === 'LH' ? fallbackLH[label] : fallbackRH[label]) || 'A4';
  }

  function pitchToMidiFallback(pitch) {
    const map = { C: 0, 'C#': 1, D: 2, 'D#': 3, E: 4, F: 5, 'F#': 6, G: 7, 'G#': 8, A: 9, 'A#': 10, B: 11 };
    const m = /^([A-G]#?)(\d)$/.exec(pitch || '');
    if (!m) return 69;
    return (parseInt(m[2], 10) + 1) * 12 + map[m[1]];
  }

  // ---------------- In-Memory Application State (zero web storage) ----------------
  const reducedMotionQuery = window.matchMedia
    ? window.matchMedia('(prefers-reduced-motion: reduce)')
    : { matches: false };

  const state = {
    mode: 'wait',          // 'wait' | 'flow'
    speed: 0.8,            // 0.6 | 0.8 | 1.0
    hands: 'right',        // 'right' | 'both' | 'left'
    part: 'all',           // 'all' | 'part1' | 'part2'
    soundGuide: true,
    audioUnlocked: false,
    sensitivity: 0.5,
    octaveForgiving: true,

    playing: true,
    completed: false,
    waiting: false,
    waitingGroupBeat: null,

    startBar: 1,
    endBar: TOTAL_SONG_BARS,
    startBeat: 0,
    endBeat: TOTAL_SONG_BARS * BEATS_PER_BAR,
    currentBeat: -LEAD_IN_BEATS,

    notes: [],
    score: 0,
    streak: 0,
    bestStreak: 0,
    hits: 0,
    misses: 0,

    // Microphone state
    micListener: null,
    micRunning: false,
    micStatus: 'idle',
    micUserRequested: false,
    micHeardLabel: null,
    micHeardLetter: null,
    micHeardMidi: null,
    micHeardLaneId: null,
    micNoteHoldUntil: 0,
    micRms: 0,
    micIgnoreUntil: 0,
    micLastConsumedMidi: null,
    micMinRmsSinceConsume: 1,

    // Visual effects & smooth 60fps/120fps interpolation
    visualBeat: -LEAD_IN_BEATS,
    laneGlows: {},
    particles: [],
    flashes: [],
    ripples: [],
    hitLineGlow: 0,
    hitLineColor: '56, 189, 248',
    lastFrameTime: 0,
    sheetCloseTimer: null,

    // Measured sub-pixel retina lane geometry
    lanes: {},
    canvasWidth: 390,
    canvasHeight: 540,
    hitLineY: 530,
    pixelsPerBeat: 96
  };

  // ---------------- DOM References ----------------
  const el = {
    btnMic: document.getElementById('btnMic'),
    micLabel: document.getElementById('micLabel'),
    waveBars: document.querySelectorAll('#btnMic .wave-bar'),
    micNotice: document.getElementById('micNotice'),
    micNoticeText: document.getElementById('micNoticeText'),
    btnDismissNotice: document.getElementById('btnDismissNotice'),

    btnSettings: document.getElementById('btnSettings'),
    sheetLayer: document.getElementById('sheetLayer'),
    sheetBackdrop: document.getElementById('sheetBackdrop'),
    btnCloseSettings: document.getElementById('btnCloseSettings'),

    btnPlayPause: document.getElementById('btnPlayPause'),
    iconPause: document.getElementById('iconPause'),
    iconPlay: document.getElementById('iconPlay'),
    btnRestart: document.getElementById('btnRestart'),

    barReadout: document.getElementById('barReadout'),
    chordReadout: document.getElementById('chordReadout'),
    songProgressFill: document.getElementById('songProgressFill'),

    highwayStage: document.getElementById('highwayStage'),
    canvas: document.getElementById('highwayCanvas'),

    whisperCue: document.getElementById('whisperCue'),
    whisperPrefix: document.getElementById('whisperPrefix'),
    whisperNote: document.getElementById('whisperNote'),
    whisperLetter: document.getElementById('whisperLetter'),

    completeOverlay: document.getElementById('completeOverlay'),
    completeSubtitle: document.getElementById('completeSubtitle'),
    finalAccuracy: document.getElementById('finalAccuracy'),
    finalMatched: document.getElementById('finalMatched'),
    finalStreak: document.getElementById('finalStreak'),
    btnPlayAgain: document.getElementById('btnPlayAgain'),
    btnTryBothHands: document.getElementById('btnTryBothHands'),

    guideToggle: document.getElementById('guideToggle'),
    octaveToggle: document.getElementById('octaveToggle'),
    sensitivitySlider: document.getElementById('sensitivitySlider'),
    sensitivityValue: document.getElementById('sensitivityValue'),

    pianoKeyboard: document.getElementById('pianoKeyboard')
  };

  const ctx = el.canvas.getContext('2d');
  const keyElements = new Map();
  const keyFlashTimers = new Map();

  // ---------------- Build Active Song Notes ----------------
  function getPartRange(part) {
    if (part === 'part1') return { startBar: 1, endBar: 8 };
    if (part === 'part2') return { startBar: 9, endBar: 18 };
    return { startBar: 1, endBar: 18 };
  }

  function buildNotes() {
    const range = getPartRange(state.part);
    state.startBar = range.startBar;
    state.endBar = range.endBar;
    state.startBeat = (range.startBar - 1) * BEATS_PER_BAR;
    state.endBeat = range.endBar * BEATS_PER_BAR;

    const list = [];
    let idCounter = 1;

    for (const barObj of SONG_BARS) {
      if (barObj.bar < range.startBar || barObj.bar > range.endBar) continue;
      const barStart = (barObj.bar - 1) * BEATS_PER_BAR;

      if (state.hands === 'right' || state.hands === 'both') {
        for (const n of barObj.rh) {
          list.push({
            id: idCounter++,
            bar: barObj.bar,
            part: barObj.part,
            chord: barObj.chord,
            hand: 'RH',
            label: n.label,
            letter: LABEL_TO_LETTER[n.label] || '',
            laneId: labelToLaneId(n.label),
            pitch: labelToPitch(n.label, 'RH'),
            beat: barStart + n.offset,
            dur: n.dur,
            isSharp: n.label === '5#',
            hit: false,
            hitAnim: 0,
            missed: false,
            guided: false
          });
        }
      }

      if (state.hands === 'left' || state.hands === 'both') {
        for (const n of barObj.lh) {
          list.push({
            id: idCounter++,
            bar: barObj.bar,
            part: barObj.part,
            chord: barObj.chord,
            hand: 'LH',
            label: n.label,
            letter: LABEL_TO_LETTER[n.label] || '',
            laneId: labelToLaneId(n.label),
            pitch: labelToPitch(n.label, 'LH'),
            beat: barStart + n.offset,
            dur: n.dur,
            isSharp: false,
            hit: false,
            hitAnim: 0,
            missed: false,
            guided: false
          });
        }
      }
    }

    // Sort chronologically; draw LH before RH so co-located octave tiles layer cleanly
    list.sort((a, b) => a.beat - b.beat || (a.hand === 'LH' ? -1 : 1));
    state.notes = list;
  }

  function resetRun() {
    buildNotes();
    state.currentBeat = state.startBeat - LEAD_IN_BEATS;
    state.visualBeat = state.currentBeat;
    state.playing = true;
    state.completed = false;
    state.waiting = false;
    state.waitingGroupBeat = null;
    state.score = 0;
    state.streak = 0;
    state.bestStreak = 0;
    state.hits = 0;
    state.misses = 0;
    state.particles = [];
    state.flashes = [];
    state.ripples = [];
    state.laneGlows = {};
    state.hitLineGlow = 0;
    state.micLastConsumedMidi = null;
    el.completeOverlay.classList.add('hidden');
    updatePlayPauseUi();
    updateProgressAndWhisperUi();
  }

  // ---------------- Interactive Tactile Touch Piano ----------------
  function buildPianoKeyboard() {
    el.pianoKeyboard.innerHTML = '';
    keyElements.clear();

    WHITE_KEYS.forEach((wk) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'piano-key white-key';
      btn.dataset.keyId = wk.id;
      btn.dataset.pitch = wk.pitch;
      btn.dataset.midi = String(wk.midi);
      btn.setAttribute('aria-label', `Piano key ${wk.label} ${wk.letter}`);
      btn.innerHTML = `<span class="key-num">${wk.label}</span><span class="key-letter">${wk.letter}</span>`;
      attachKeyEvents(btn, wk);
      el.pianoKeyboard.appendChild(btn);
      keyElements.set(wk.id, btn);
    });

    const whiteCount = WHITE_KEYS.length;
    BLACK_KEYS.forEach((bk) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'piano-key black-key ' + (bk.featured ? 'featured-sharp' : 'obsidian-black');
      btn.dataset.keyId = bk.id;
      btn.dataset.pitch = bk.pitch;
      btn.dataset.midi = String(bk.midi);
      btn.setAttribute('aria-label', `Piano key ${bk.label} ${bk.letter}`);

      const widthPct = bk.featured ? (100 / whiteCount) * 0.72 : (100 / whiteCount) * 0.56;
      const centerPct = ((bk.afterWhiteIdx + 1) / whiteCount) * 100;
      btn.style.width = `${widthPct.toFixed(2)}%`;
      btn.style.left = `${(centerPct - widthPct / 2).toFixed(2)}%`;

      if (bk.featured) {
        btn.innerHTML = `<span class="key-num">5#</span><span class="key-letter">G#</span>`;
      }
      attachKeyEvents(btn, bk);
      el.pianoKeyboard.appendChild(btn);
      keyElements.set(bk.id, btn);
    });
  }

  function attachKeyEvents(btn, keyDef) {
    const onDown = (ev) => {
      ev.preventDefault();
      btn.classList.add('pressed');
      if (ev.isTrusted) {
        state.audioUnlocked = true;
        if (window.PitchEngine && typeof window.PitchEngine.playPianoNote === 'function') {
          window.PitchEngine.playPianoNote(keyDef.pitch, 0.65, 0.24);
        }
      }
      state.micIgnoreUntil = performance.now() + 260;
      handleTouchKeyInput(keyDef);
    };

    const onUp = () => {
      btn.classList.remove('pressed');
    };

    btn.addEventListener('pointerdown', onDown);
    btn.addEventListener('pointerup', onUp);
    btn.addEventListener('pointerleave', onUp);
    btn.addEventListener('pointercancel', onUp);
  }

  function pulseKeyHit(laneId) {
    const btn = keyElements.get(laneId);
    if (!btn) return;
    btn.classList.add('just-hit');
    if (keyFlashTimers.has(laneId)) {
      clearTimeout(keyFlashTimers.get(laneId));
    }
    const timer = setTimeout(() => {
      btn.classList.remove('just-hit');
      keyFlashTimers.delete(laneId);
    }, 170);
    keyFlashTimers.set(laneId, timer);
  }

  // ---------------- Full Retina / Super-Retina HD Canvas & Lane Geometry ----------------
  function syncCanvasAndLanes() {
    const stageRect = el.highwayStage.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 4);

    const cssW = Math.max(240, stageRect.width);
    const cssH = Math.max(180, stageRect.height);
    const physW = Math.max(240, Math.round(cssW * dpr));
    const physH = Math.max(180, Math.round(cssH * dpr));

    state.canvasWidth = cssW;
    state.canvasHeight = cssH;

    if (el.canvas.width !== physW || el.canvas.height !== physH) {
      el.canvas.width = physW;
      el.canvas.height = physH;
    }
    ctx.setTransform(physW / cssW, 0, 0, physH / cssH, 0, 0);
    ctx.imageSmoothingEnabled = true;
    if ('imageSmoothingQuality' in ctx) {
      ctx.imageSmoothingQuality = 'high';
    }

    // Hit line sits cleanly near the bottom threshold above the dedicated keybed whisper rail
    state.hitLineY = cssH - 9;
    state.pixelsPerBeat = Math.max(74, Math.min(118, (state.hitLineY - 32) / 4.2));

    const lanes = {};
    keyElements.forEach((btn, id) => {
      const r = btn.getBoundingClientRect();
      lanes[id] = {
        x: r.left - stageRect.left,
        w: r.width,
        cx: r.left - stageRect.left + r.width / 2,
        isBlack: btn.classList.contains('black-key')
      };
    });
    state.lanes = lanes;
  }

  // ---------------- Note Matching & Celebration ----------------
  function getPendingWaitingNotes() {
    if (!state.waiting || state.waitingGroupBeat === null) return [];
    return state.notes.filter(
      (n) => !n.hit && !n.missed && Math.abs(n.beat - state.waitingGroupBeat) < 0.001
    );
  }

  function getUpcomingBeatNotes() {
    const next = state.notes.find((n) => !n.hit && !n.missed);
    if (!next) return [];
    return state.notes.filter(
      (n) => !n.hit && !n.missed && Math.abs(n.beat - next.beat) < 0.001
    );
  }

  function registerNoteGroupHit(matchedNotes, perfect) {
    if (!matchedNotes || matchedNotes.length === 0) return;

    matchedNotes.forEach((note, idx) => {
      note.hit = true;
      state.hits += 1;
      state.streak += 1;
      if (state.streak > state.bestStreak) state.bestStreak = state.streak;

      const basePts = perfect ? 100 : 75;
      const streakBonus = Math.min(50, Math.floor(state.streak / 4) * 10);
      state.score += basePts + streakBonus;

      if (idx === 0) {
        const rgb = note.isSharp ? '250, 204, 21' : note.hand === 'LH' ? '251, 191, 36' : '56, 189, 248';
        const hex = note.isSharp ? '#fde047' : note.hand === 'LH' ? '#fbbf24' : '#38bdf8';
        state.hitLineGlow = 1.0;
        state.hitLineColor = rgb;

        const lane = state.lanes[note.laneId];
        if (lane) {
          spawnCelebration(lane.cx, state.hitLineY - 2, lane.w, hex, rgb);
        }
        pulseKeyHit(note.laneId);
      }
    });

    if (state.mode === 'wait' && state.waiting) {
      if (getPendingWaitingNotes().length === 0) {
        state.waiting = false;
        state.waitingGroupBeat = null;
      }
    }

    updateProgressAndWhisperUi();
  }

  function handleTouchKeyInput(keyDef) {
    if (state.completed) return;
    if (!state.playing) {
      state.playing = true;
      updatePlayPauseUi();
    }

    if (state.mode === 'wait') {
      const candidates = state.waiting
        ? getPendingWaitingNotes()
        : state.notes.filter((n) => !n.hit && !n.missed && Math.abs(n.beat - state.currentBeat) <= 0.45);

      const matches = candidates.filter((n) => n.laneId === keyDef.id);
      if (matches.length > 0) {
        registerNoteGroupHit(matches, true);
      }
    } else {
      const first = state.notes.find(
        (n) => !n.hit && !n.missed && n.laneId === keyDef.id && Math.abs(n.beat - state.currentBeat) <= 0.5
      );
      if (first) {
        const coLocated = state.notes.filter(
          (n) => !n.hit && !n.missed && n.laneId === keyDef.id && Math.abs(n.beat - first.beat) < 0.001
        );
        const diff = Math.abs(first.beat - state.currentBeat);
        registerNoteGroupHit(coLocated, diff <= 0.22);
      }
    }
  }

  function doesMicMatchNote(detectedMidi, note) {
    if (detectedMidi == null) return false;
    const engine = window.PitchEngine;
    if (engine && typeof engine.matchLabel === 'function') {
      const scopedTarget = (note.hand === 'LH' ? 'LH:' : 'RH:') + note.label;
      if (engine.matchLabel(detectedMidi, scopedTarget, state.octaveForgiving)) {
        return true;
      }
    }
    const targetMidi = pitchToMidiFallback(note.pitch);
    if (state.octaveForgiving) {
      return ((Math.round(detectedMidi) % 12) + 12) % 12 === ((targetMidi % 12) + 12) % 12;
    }
    return Math.abs(detectedMidi - targetMidi) <= 0.5;
  }

  function updateMicWaveformHeights(rms) {
    if (!state.micRunning || !el.waveBars || el.waveBars.length < 3) return;
    const level = Math.min(1, rms * 18);
    if (level < 0.08) {
      el.waveBars[0].style.height = '';
      el.waveBars[1].style.height = '';
      el.waveBars[2].style.height = '';
      return;
    }
    el.waveBars[0].style.height = `${Math.round(5 + level * 8)}px`;
    el.waveBars[1].style.height = `${Math.round(7 + level * 11)}px`;
    el.waveBars[2].style.height = `${Math.round(5 + level * 7)}px`;
  }

  function handleMicPitch(data) {
    const now = performance.now();
    state.micRms = data && typeof data.rms === 'number' ? data.rms : 0;
    updateMicWaveformHeights(state.micRms);

    if (!data || !data.stable || data.midi == null) {
      state.micHeardMidi = null;
      state.micHeardLaneId = null;
      state.micLastConsumedMidi = null;
      state.micMinRmsSinceConsume = 1;

      if (state.micRunning && now >= state.micNoteHoldUntil) {
        state.micHeardLabel = null;
        state.micHeardLetter = null;
        el.btnMic.dataset.activeNote = 'false';
        el.micLabel.textContent = 'Listening';
      }
      updatePianoHighlights();
      return;
    }

    state.micHeardMidi = data.midi;
    state.micHeardLabel = data.label || '';
    state.micHeardLetter = data.letter || '';
    state.micHeardLaneId = data.label ? labelToLaneId(data.label) : null;
    state.micNoteHoldUntil = now + 450;

    if (state.micRunning) {
      el.btnMic.dataset.activeNote = 'true';
      const noteStr = data.label
        ? `${data.label} \u00B7 ${data.letter || ''}`
        : (data.pitch || 'Listening');
      el.micLabel.textContent = noteStr;
    }
    updatePianoHighlights();

    if (now < state.micIgnoreUntil || state.completed || !state.playing) {
      return;
    }

    // Re-strike transient detector so repeated notes (e.g. 3' -> 3') trigger smoothly
    if (state.micLastConsumedMidi !== null && Math.round(data.midi) === state.micLastConsumedMidi) {
      if (state.micRms < state.micMinRmsSinceConsume) {
        state.micMinRmsSinceConsume = state.micRms;
      }
      const isFreshAttack = state.micRms > Math.max(0.015, state.micMinRmsSinceConsume * 1.45);
      if (!isFreshAttack) {
        return;
      }
    }

    let matchedGroup = [];
    let perfect = true;

    if (state.mode === 'wait') {
      const candidates = state.waiting
        ? getPendingWaitingNotes()
        : state.notes.filter((n) => !n.hit && !n.missed && Math.abs(n.beat - state.currentBeat) <= 0.45);
      matchedGroup = candidates.filter((n) => doesMicMatchNote(data.midi, n));
    } else {
      const first = state.notes.find(
        (n) => !n.hit && !n.missed && Math.abs(n.beat - state.currentBeat) <= 0.5 && doesMicMatchNote(data.midi, n)
      );
      if (first) {
        matchedGroup = state.notes.filter(
          (n) => !n.hit && !n.missed && Math.abs(n.beat - first.beat) < 0.001 && doesMicMatchNote(data.midi, n)
        );
        perfect = Math.abs(first.beat - state.currentBeat) <= 0.22;
      }
    }

    if (matchedGroup.length > 0) {
      state.micLastConsumedMidi = Math.round(data.midi);
      state.micMinRmsSinceConsume = state.micRms;
      registerNoteGroupHit(matchedGroup, perfect);
    }
  }

  // ---------------- Microphone Lifecycle (Zero Clutter on Initial Load) ----------------
  function ensureMicListener() {
    if (state.micListener) return state.micListener;
    if (!window.PitchEngine || typeof window.PitchEngine.createMicListener !== 'function') {
      return null;
    }
    state.micListener = window.PitchEngine.createMicListener({
      onPitch: handleMicPitch,
      onStatus: handleMicStatus,
      sensitivity: state.sensitivity,
      octaveForgiving: state.octaveForgiving
    });
    return state.micListener;
  }

  function showMicNotice(message) {
    el.micNoticeText.textContent = message;
    el.micNotice.classList.remove('hidden');
    requestAnimationFrame(syncCanvasAndLanes);
  }

  function hideMicNotice() {
    if (!el.micNotice.classList.contains('hidden')) {
      el.micNotice.classList.add('hidden');
      requestAnimationFrame(syncCanvasAndLanes);
    }
  }

  function handleMicStatus(statusObj) {
    const st = (statusObj && statusObj.state) || 'idle';
    state.micStatus = st;

    if (st === 'listening') {
      state.micRunning = true;
      el.btnMic.dataset.state = 'listening';
      el.btnMic.dataset.activeNote = 'false';
      el.btnMic.setAttribute('aria-pressed', 'true');
      el.micLabel.textContent = 'Listening';
      hideMicNotice();
    } else if (st === 'requesting') {
      state.micRunning = false;
      el.btnMic.dataset.state = 'requesting';
      el.btnMic.setAttribute('aria-pressed', 'false');
      el.micLabel.textContent = 'Connecting';
    } else if (st === 'insecure') {
      state.micRunning = false;
      el.btnMic.dataset.state = 'idle';
      el.btnMic.setAttribute('aria-pressed', 'false');
      el.micLabel.textContent = 'Listen';
      if (state.micUserRequested) {
        showMicNotice('HTTPS required for live mic \u00B7 Touch keys active');
      }
    } else if (st === 'denied' || st === 'error') {
      state.micRunning = false;
      el.btnMic.dataset.state = 'idle';
      el.btnMic.setAttribute('aria-pressed', 'false');
      el.micLabel.textContent = 'Listen';
      if (state.micUserRequested) {
        showMicNotice('Microphone unavailable \u00B7 Touch keys active');
      }
    } else {
      state.micRunning = false;
      el.btnMic.dataset.state = 'idle';
      el.btnMic.dataset.activeNote = 'false';
      el.btnMic.setAttribute('aria-pressed', 'false');
      el.micLabel.textContent = 'Listen';
    }
  }

  function toggleMic() {
    state.micUserRequested = true;
    const listener = ensureMicListener();
    if (!listener) {
      showMicNotice('HTTPS required for live mic \u00B7 Touch keys active');
      return;
    }
    if (state.micRunning || listener.isRunning()) {
      listener.stop();
      handleMicStatus({ state: 'idle' });
    } else {
      listener.start();
    }
  }

  // ---------------- Celebratory Particles, Gossamer Ripples & Gentle Hit Flash ----------------
  function spawnCelebration(x, y, laneWidth, hexColor, rgbColor) {
    state.flashes.push({
      x,
      y,
      w: Math.max(28, laneWidth * 1.25),
      rgb: rgbColor,
      life: 1.0
    });

    if (!reducedMotionQuery.matches) {
      state.ripples.push({
        x,
        y,
        r: Math.max(10, laneWidth * 0.32),
        maxR: Math.max(30, laneWidth * 1.2),
        rgb: rgbColor,
        life: 1.0
      });
    }

    const count = reducedMotionQuery.matches ? 6 : 20;
    for (let i = 0; i < count; i++) {
      const spread = (Math.PI * 0.86) * (i / Math.max(1, count - 1) - 0.5) + (Math.random() - 0.5) * 0.22;
      const speed = reducedMotionQuery.matches ? 45 + Math.random() * 40 : 80 + Math.random() * 145;
      state.particles.push({
        x: x + (Math.random() - 0.5) * Math.min(18, laneWidth * 0.5),
        y,
        vx: Math.sin(spread) * speed,
        vy: -Math.cos(spread) * speed,
        radius: 1.7 + Math.random() * 2.3,
        isSpark: i % 3 === 0,
        color: i % 4 === 0 ? '#ffffff' : hexColor,
        life: 1.0,
        decay: 1.65 + Math.random() * 0.85
      });
    }
  }

  // ---------------- Header Progress, Whisper Cue & Key Highlights ----------------
  function updatePlayPauseUi() {
    el.iconPause.classList.toggle('hidden', !state.playing);
    el.iconPlay.classList.toggle('hidden', state.playing);
    el.btnPlayPause.setAttribute('aria-label', state.playing ? 'Pause' : 'Play');
  }

  function updateProgressAndWhisperUi() {
    const clampedBeat = Math.max(state.startBeat, Math.min(state.endBeat - 0.01, state.currentBeat));
    const currentBarNum = Math.floor(clampedBeat / BEATS_PER_BAR) + 1;
    const barMeta = SONG_BARS.find((b) => b.bar === currentBarNum) || SONG_BARS[0];

    el.barReadout.textContent = `Bar ${barMeta.bar}/${state.endBar}`;
    el.chordReadout.textContent = barMeta.chord;

    const totalSpan = Math.max(1, state.endBeat - state.startBeat);
    const ratio = Math.max(0, Math.min(1, (state.visualBeat - state.startBeat) / totalSpan));
    el.songProgressFill.style.transform = `scaleX(${ratio.toFixed(4)})`;

    // Non-overlapping whisper cue in dedicated keybed rail
    const targets = state.waiting ? getPendingWaitingNotes() : getUpcomingBeatNotes();

    if (targets.length === 0) {
      el.whisperPrefix.textContent = 'Complete';
      el.whisperNote.textContent = 'Am';
      el.whisperLetter.textContent = '';
      el.whisperCue.dataset.hand = 'RH';
    } else if (targets.length >= 2) {
      const hasSharp = targets.some((n) => n.isSharp);
      el.whisperCue.dataset.hand = hasSharp ? 'SHARP' : 'RH';
      el.whisperPrefix.textContent = 'Play';
      const summary = targets
        .map((n) => `${n.hand === 'LH' ? 'L' : 'R'} ${n.label}`)
        .join(' + ');
      el.whisperNote.textContent = summary;
      el.whisperLetter.textContent = `(${targets.map((n) => n.letter).join('/')})`;
    } else {
      const n = targets[0];
      el.whisperCue.dataset.hand = n.isSharp ? 'SHARP' : n.hand;
      el.whisperPrefix.textContent = state.hands === 'both' ? (n.hand === 'LH' ? 'Left' : 'Right') : 'Play';
      el.whisperNote.textContent = n.label;
      el.whisperLetter.textContent = `(${n.letter})`;
    }

    updatePianoHighlights();
  }

  function updatePianoHighlights() {
    const targetMap = new Map();
    if (state.waiting) {
      getPendingWaitingNotes().forEach((n) => {
        if (!targetMap.has(n.laneId) || n.hand === 'RH') {
          targetMap.set(n.laneId, n);
        }
      });
    } else {
      const upcoming = getUpcomingBeatNotes();
      upcoming.forEach((n) => {
        if (n.beat - state.currentBeat <= 1.35) {
          if (!targetMap.has(n.laneId) || n.hand === 'RH') {
            targetMap.set(n.laneId, n);
          }
        }
      });
    }

    keyElements.forEach((btn, id) => {
      btn.classList.remove('target-rh', 'target-lh', 'target-sharp', 'mic-heard');
      const target = targetMap.get(id);
      if (target) {
        if (target.isSharp) btn.classList.add('target-sharp');
        else if (target.hand === 'LH') btn.classList.add('target-lh');
        else btn.classList.add('target-rh');
      }
      if (state.micHeardLaneId && state.micHeardLaneId === id) {
        btn.classList.add('mic-heard');
      }
    });
  }

  function triggerCompletion() {
    state.completed = true;
    state.playing = false;
    updatePlayPauseUi();

    const total = state.hits + state.misses;
    const acc = total > 0 ? Math.round((state.hits / total) * 100) : 100;
    el.finalAccuracy.textContent = `${acc}%`;
    el.finalMatched.textContent = total > 0 ? `${state.hits}/${total}` : String(state.hits);
    el.finalStreak.textContent = String(state.bestStreak);

    const partText = state.part === 'all'
      ? 'Bars 1-18'
      : state.part === 'part1'
        ? 'Part 1'
        : 'Part 2';
    const handText = state.hands === 'both'
      ? 'Both Hands'
      : state.hands === 'left'
        ? 'Left Hand'
        : 'Right Hand';
    el.completeSubtitle.textContent = `Passacaglia in A minor \u00B7 ${partText} \u00B7 ${handText}`;
    el.btnTryBothHands.classList.toggle('hidden', state.hands === 'both');
    el.completeOverlay.classList.remove('hidden');
  }

  // ---------------- Simulation Step (60/120fps Smooth Interpolation) ----------------
  function step(dt) {
    if (state.hitLineGlow > 0) {
      state.hitLineGlow = Math.max(0, state.hitLineGlow - dt * 2.8);
    }

    for (let i = state.flashes.length - 1; i >= 0; i--) {
      state.flashes[i].life -= dt * 3.4;
      if (state.flashes[i].life <= 0) state.flashes.splice(i, 1);
    }

    for (let i = state.ripples.length - 1; i >= 0; i--) {
      const rp = state.ripples[i];
      rp.life -= dt * 3.1;
      rp.r += (rp.maxR - rp.r) * Math.min(1, dt * 12);
      if (rp.life <= 0) state.ripples.splice(i, 1);
    }

    for (let i = state.particles.length - 1; i >= 0; i--) {
      const p = state.particles[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += 240 * dt;
      p.life -= p.decay * dt;
      if (p.life <= 0) state.particles.splice(i, 1);
    }

    // Advance silky 160ms hit-melt animation on recently struck notes
    for (let i = 0; i < state.notes.length; i++) {
      const n = state.notes[i];
      if (n.hit && n.hitAnim < 1) {
        n.hitAnim = Math.min(1, n.hitAnim + dt * 6.4);
      }
    }

    // Smoothly cross-fade ambient lane spotlights like concert hall stage lighting
    const activeTargets = state.waiting ? getPendingWaitingNotes() : getUpcomingBeatNotes();
    const targetGlowByLane = {};
    activeTargets.forEach((n) => {
      const distBeats = Math.max(0, n.beat - state.visualBeat);
      if (distBeats <= 2.4) {
        const strength = 1 - Math.min(1, distBeats / 2.4);
        const rgb = n.isSharp ? '250, 204, 21' : n.hand === 'LH' ? '251, 191, 36' : '56, 189, 248';
        if (!targetGlowByLane[n.laneId] || strength > targetGlowByLane[n.laneId].strength) {
          targetGlowByLane[n.laneId] = { strength, rgb };
        }
      }
    });

    const damp = reducedMotionQuery.matches ? 1 : 1 - Math.exp(-dt * 14);
    Object.keys(state.lanes).forEach((laneId) => {
      const goal = targetGlowByLane[laneId];
      const prev = state.laneGlows[laneId] || { val: 0, rgb: '56, 189, 248' };
      const goalVal = goal ? goal.strength : 0;
      if (goal) prev.rgb = goal.rgb;
      prev.val += (goalVal - prev.val) * damp;
      if (prev.val < 0.003) prev.val = 0;
      state.laneGlows[laneId] = prev;
    });

    if (!state.playing || state.completed) return;

    const beatsPerSec = (BASE_BPM * state.speed) / 60;

    if (!state.waiting) {
      let stepSpeed = beatsPerSec;

      if (state.mode === 'wait') {
        const nextUnhit = state.notes.find((n) => !n.hit && !n.missed);
        if (nextUnhit) {
          const rem = nextUnhit.beat - state.currentBeat;
          // Gentle ease-in braking over final 0.22 beats so notes dock like silk rather than slamming
          if (rem > 0 && rem < 0.22 && !reducedMotionQuery.matches) {
            const t = rem / 0.22;
            stepSpeed = beatsPerSec * (0.42 + 0.58 * t);
          }
        }

        const nextBeat = state.currentBeat + stepSpeed * dt;
        if (nextUnhit && nextBeat >= nextUnhit.beat) {
          state.currentBeat = nextUnhit.beat;
          state.visualBeat = nextUnhit.beat;
          state.waiting = true;
          state.waitingGroupBeat = nextUnhit.beat;

          if (state.soundGuide && state.audioUnlocked && window.PitchEngine && typeof window.PitchEngine.playPianoNote === 'function') {
            getPendingWaitingNotes().forEach((n) => {
              if (!n.guided) {
                n.guided = true;
                window.PitchEngine.playPianoNote(n.pitch, Math.min(0.85, n.dur * 0.55), 0.14);
              }
            });
            state.micIgnoreUntil = performance.now() + 260;
          }
          updateProgressAndWhisperUi();
          return;
        }
        state.currentBeat = nextBeat;
      } else {
        state.currentBeat += stepSpeed * dt;
        for (let i = 0; i < state.notes.length; i++) {
          const n = state.notes[i];
          if (state.soundGuide && state.audioUnlocked && !n.guided && n.beat <= state.currentBeat) {
            n.guided = true;
            if (window.PitchEngine && typeof window.PitchEngine.playPianoNote === 'function') {
              window.PitchEngine.playPianoNote(n.pitch, Math.min(0.7, n.dur * 0.5), 0.13);
              state.micIgnoreUntil = performance.now() + 220;
            }
          }
          if (!n.hit && !n.missed && state.currentBeat > n.beat + 0.52) {
            n.missed = true;
            state.misses += 1;
            state.streak = 0;
          }
        }
      }

      // Smooth visual playhead follow
      if (reducedMotionQuery.matches) {
        state.visualBeat = state.currentBeat;
      } else {
        const beatLag = state.currentBeat - state.visualBeat;
        state.visualBeat = Math.abs(beatLag) > 0.6
          ? state.currentBeat
          : state.visualBeat + beatLag * Math.min(1, 1 - Math.exp(-dt * 26));
      }

      if (state.currentBeat >= state.endBeat + 0.45) {
        triggerCompletion();
        return;
      }

      updateProgressAndWhisperUi();
    } else {
      state.visualBeat += (state.currentBeat - state.visualBeat) * Math.min(1, 1 - Math.exp(-dt * 24));
    }
  }

  // ---------------- Serene 60fps Canvas Highway Renderer ----------------
  function drawRoundedRect(c, x, y, w, h, r) {
    const radius = Math.max(0, Math.min(r, w / 2, h / 2));
    c.beginPath();
    c.moveTo(x + radius, y);
    c.lineTo(x + w - radius, y);
    c.quadraticCurveTo(x + w, y, x + w, y + radius);
    c.lineTo(x + w, y + h - radius);
    c.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
    c.lineTo(x + radius, y + h);
    c.quadraticCurveTo(x, y + h, x, y + h - radius);
    c.lineTo(x, y + radius);
    c.quadraticCurveTo(x, y, x + radius, y);
    c.closePath();
  }

  function render(now) {
    const w = state.canvasWidth;
    const h = state.canvasHeight;
    const hitY = state.hitLineY;
    const ppb = state.pixelsPerBeat;
    const playBeat = state.visualBeat;

    ctx.clearRect(0, 0, w, h);

    // 1. Delicate HD lane dividers aligned 1-to-1 with the 11 white keys
    WHITE_KEYS.forEach((wk, idx) => {
      const lane = state.lanes[wk.id];
      if (!lane) return;

      if (idx % 2 === 1) {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.013)';
        ctx.fillRect(lane.x, 0, lane.w, hitY);
      }

      if (idx > 0) {
        const isOctaveC = wk.id === "1'";
        ctx.strokeStyle = isOctaveC ? 'rgba(148, 163, 184, 0.13)' : 'rgba(255, 255, 255, 0.045)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(lane.x, 0);
        ctx.lineTo(lane.x, hitY);
        ctx.stroke();

        // Precision micro-tick at the hit-bar threshold
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.24)';
        ctx.beginPath();
        ctx.moveTo(lane.x, hitY - 4);
        ctx.lineTo(lane.x, hitY + 3);
        ctx.stroke();
      }
    });

    // 2. Smoothly cross-faded concert-stage spotlight behind active target lane(s)
    Object.keys(state.laneGlows).forEach((laneId) => {
      const g = state.laneGlows[laneId];
      if (!g || g.val <= 0.004) return;
      const lane = state.lanes[laneId];
      if (!lane) return;

      const alpha = g.val * 0.16;
      const span = Math.min(260, hitY * 0.65);
      const grad = ctx.createLinearGradient(0, hitY, 0, Math.max(0, hitY - span));
      grad.addColorStop(0, `rgba(${g.rgb}, ${alpha.toFixed(3)})`);
      grad.addColorStop(0.55, `rgba(${g.rgb}, ${(alpha * 0.35).toFixed(3)})`);
      grad.addColorStop(1, `rgba(${g.rgb}, 0)`);
      ctx.fillStyle = grad;
      ctx.fillRect(lane.x, Math.max(0, hitY - span), lane.w, span);
    });

    // 3. Quiet horizontal measure lines & crisp margin bar numbers
    const visibleBeatsAhead = (hitY + 30) / ppb;
    const firstBar = Math.max(state.startBar, Math.floor((playBeat - 0.5) / BEATS_PER_BAR) + 1);
    const lastBar = Math.min(state.endBar, Math.ceil((playBeat + visibleBeatsAhead) / BEATS_PER_BAR) + 1);

    for (let bar = firstBar; bar <= lastBar; bar++) {
      const barBeat = (bar - 1) * BEATS_PER_BAR;
      const y = hitY - (barBeat - playBeat) * ppb;
      if (y >= 12 && y <= hitY - 4) {
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.068)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();

        ctx.fillStyle = 'rgba(148, 163, 184, 0.38)';
        ctx.font = '600 10px -apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI", sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'bottom';
        ctx.fillText(String(bar), 7, y - 3);
      }
    }

    // 4. Precision Crystal Hit-Bar & Receptor Cushions (drawn BEFORE notes so numbers are NEVER obscured)
    const pulse = reducedMotionQuery.matches ? 0.5 : 0.5 + 0.5 * Math.sin(now * 0.006);

    ctx.save();
    const baseLineAlpha = 0.28 + state.hitLineGlow * 0.56;
    ctx.strokeStyle = `rgba(${state.hitLineColor}, ${baseLineAlpha.toFixed(2)})`;
    ctx.lineWidth = 1.6 + state.hitLineGlow * 1.4;
    if (state.hitLineGlow > 0.04) {
      ctx.shadowColor = `rgba(${state.hitLineColor}, 0.9)`;
      ctx.shadowBlur = 14 * state.hitLineGlow;
    }
    ctx.beginPath();
    ctx.moveTo(0, hitY);
    ctx.lineTo(w, hitY);
    ctx.stroke();
    ctx.restore();

    // Luminous target receptor bar on the hit-line beneath active/approaching target lane
    Object.keys(state.laneGlows).forEach((laneId) => {
      const g = state.laneGlows[laneId];
      if (!g || g.val <= 0.15) return;
      const lane = state.lanes[laneId];
      if (!lane) return;

      ctx.save();
      const cushionAlpha = g.val * (0.42 + pulse * 0.22);
      const rad = ctx.createRadialGradient(lane.cx, hitY, 2, lane.cx, hitY, lane.w * 0.9);
      rad.addColorStop(0, `rgba(${g.rgb}, ${cushionAlpha.toFixed(3)})`);
      rad.addColorStop(1, `rgba(${g.rgb}, 0)`);
      ctx.fillStyle = rad;
      ctx.fillRect(lane.x - 10, hitY - 12, lane.w + 20, 21);

      ctx.fillStyle = `rgba(${g.rgb}, ${(g.val * 0.85).toFixed(3)})`;
      drawRoundedRect(ctx, lane.x + 3, hitY - 1.5, Math.max(8, lane.w - 6), 3, 1.5);
      ctx.fill();
      ctx.restore();
    });

    // Gentle hit flashes & gossamer expanding ripples
    for (let i = 0; i < state.flashes.length; i++) {
      const fl = state.flashes[i];
      ctx.save();
      const grad = ctx.createRadialGradient(fl.x, fl.y, 2, fl.x, fl.y, fl.w);
      grad.addColorStop(0, `rgba(255, 255, 255, ${(fl.life * 0.72).toFixed(2)})`);
      grad.addColorStop(0.4, `rgba(${fl.rgb}, ${(fl.life * 0.48).toFixed(2)})`);
      grad.addColorStop(1, `rgba(${fl.rgb}, 0)`);
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(fl.x, fl.y, fl.w, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    for (let i = 0; i < state.ripples.length; i++) {
      const rp = state.ripples[i];
      ctx.save();
      ctx.strokeStyle = `rgba(${rp.rgb}, ${(rp.life * 0.55).toFixed(3)})`;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(rp.x, rp.y, rp.r, Math.PI, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // 5. High-Definition Glassmorphic Note Tiles (with silky 160ms hit-melt transition!)
    for (let i = 0; i < state.notes.length; i++) {
      const n = state.notes[i];
      if (n.hit && n.hitAnim >= 1) continue;

      const lane = state.lanes[n.laneId];
      if (!lane) continue;

      const rawBottomY = hitY - (n.beat - playBeat) * ppb;
      const rawHeight = Math.max(38, n.dur * ppb - 6);
      const rawTopY = rawBottomY - rawHeight;

      if (rawBottomY < -24 || rawTopY > hitY + 14) continue;

      // Notes dock cleanly into hitY without ever dropping into the keybed below
      const hitEase = n.hit ? 1 - Math.pow(1 - n.hitAnim, 3) : 0;
      const bottomY = Math.min(hitY, rawBottomY);
      const baseTopY = Math.min(bottomY - 30, rawTopY);
      const topY = n.hit ? baseTopY + (bottomY - baseTopY) * 0.45 * hitEase : baseTopY;
      const blockH = Math.max(16, bottomY - topY);

      const padX = (lane.isBlack ? 1.5 : 3.0) - hitEase * 1.8;
      const bx = lane.x + padX;
      const bw = Math.max(20, lane.w - padX * 2);
      const radius = lane.isBlack ? 7 : 10;

      const isWaitingTarget =
        !n.hit &&
        state.waiting &&
        state.waitingGroupBeat !== null &&
        Math.abs(n.beat - state.waitingGroupBeat) < 0.001;

      ctx.save();
      if (n.hit) {
        ctx.globalAlpha = Math.max(0, 1 - hitEase);
      } else if (n.missed) {
        ctx.globalAlpha = Math.max(0.1, 0.34 - Math.max(0, playBeat - n.beat) * 0.4);
      }

      if (n.isSharp) {
        // Charcoal-Gold Obsidian Glass Tile for 5#
        const grad = ctx.createLinearGradient(bx, topY, bx, bottomY);
        grad.addColorStop(0, '#303c52');
        grad.addColorStop(1, '#131a27');
        ctx.fillStyle = grad;
        ctx.shadowColor = 'rgba(250, 204, 21, 0.5)';
        ctx.shadowBlur = isWaitingTarget ? 15 + pulse * 8 : 7;
        drawRoundedRect(ctx, bx, topY, bw, blockH, radius);
        ctx.fill();

        ctx.shadowBlur = 0;
        ctx.lineWidth = isWaitingTarget ? 2.0 : 1.4;
        ctx.strokeStyle = isWaitingTarget ? '#fef08a' : 'rgba(250, 204, 21, 0.78)';
        ctx.stroke();
      } else if (n.hand === 'LH') {
        // Warm Amber-Gold Jewel Tile for Left Hand
        const grad = ctx.createLinearGradient(bx, topY, bx, bottomY);
        grad.addColorStop(0, '#fde68a');
        grad.addColorStop(0.24, '#f59e0b');
        grad.addColorStop(1, '#b45309');
        ctx.fillStyle = grad;
        ctx.shadowColor = 'rgba(245, 158, 11, 0.44)';
        ctx.shadowBlur = isWaitingTarget ? 15 + pulse * 8 : 7;
        drawRoundedRect(ctx, bx, topY, bw, blockH, radius);
        ctx.fill();

        ctx.shadowBlur = 0;
        ctx.lineWidth = isWaitingTarget ? 1.8 : 1.1;
        ctx.strokeStyle = isWaitingTarget ? '#fffbeb' : 'rgba(254, 243, 199, 0.58)';
        ctx.stroke();
      } else {
        // Sapphire-Cyan Jewel Tile for Right Hand
        const grad = ctx.createLinearGradient(bx, topY, bx, bottomY);
        grad.addColorStop(0, '#67e8f9');
        grad.addColorStop(0.2, '#38bdf8');
        grad.addColorStop(0.75, '#2563eb');
        grad.addColorStop(1, '#1e40af');
        ctx.fillStyle = grad;
        ctx.shadowColor = 'rgba(56, 189, 248, 0.45)';
        ctx.shadowBlur = isWaitingTarget ? 16 + pulse * 8 : 8;
        drawRoundedRect(ctx, bx, topY, bw, blockH, radius);
        ctx.fill();

        ctx.shadowBlur = 0;
        ctx.lineWidth = isWaitingTarget ? 1.8 : 1.1;
        ctx.strokeStyle = isWaitingTarget ? '#ffffff' : 'rgba(224, 242, 254, 0.55)';
        ctx.stroke();
      }

      // Luminous flash wash during the 160ms hit-melt transition
      if (n.hit) {
        ctx.fillStyle = `rgba(255, 255, 255, ${(0.55 * (1 - hitEase)).toFixed(2)})`;
        drawRoundedRect(ctx, bx, topY, bw, blockH, radius);
        ctx.fill();
      }

      // Crisp specular glass sheen along top of tile
      if (blockH >= 32 && !n.hit) {
        const sheen = ctx.createLinearGradient(bx, topY + 1, bx, topY + 14);
        sheen.addColorStop(0, 'rgba(255, 255, 255, 0.28)');
        sheen.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.fillStyle = sheen;
        drawRoundedRect(ctx, bx + 1.5, topY + 1.5, bw - 3, 12, Math.max(3, radius - 1.5));
        ctx.fill();
      }

      // Delicate sustain spine on long notes (1.5+ beats) for instant rhythmic legibility
      if (blockH >= 74 && !n.hit) {
        const spineGrad = ctx.createLinearGradient(0, topY + 12, 0, bottomY - 34);
        spineGrad.addColorStop(0, 'rgba(255, 255, 255, 0.08)');
        spineGrad.addColorStop(1, 'rgba(255, 255, 255, 0.26)');
        ctx.strokeStyle = spineGrad;
        ctx.lineWidth = 1.6;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(bx + bw / 2, topY + 12);
        ctx.lineTo(bx + bw / 2, bottomY - 34);
        ctx.stroke();
      }

      // Glowing bottom threshold lip on waiting target tile (stays cleanly below the number)
      if (isWaitingTarget) {
        ctx.fillStyle = n.isSharp ? '#fde047' : '#ffffff';
        drawRoundedRect(ctx, bx + 4, bottomY - 4, bw - 8, 2.5, 2);
        ctx.fill();
      }

      // Razor-sharp centered note number inside a subtle dark frosted badge cushion
      if (!n.hit || hitEase < 0.65) {
        const labelY = blockH <= 40 ? topY + blockH / 2 : bottomY - 18;
        if (!n.isSharp && blockH >= 32) {
          ctx.fillStyle = 'rgba(9, 13, 22, 0.22)';
          const pillW = Math.min(bw - 6, 24);
          drawRoundedRect(ctx, bx + (bw - pillW) / 2, labelY - 9.5, pillW, 19, 6);
          ctx.fill();
        }

        const fontSize = bw < 26 ? 12.5 : 15;
        ctx.font = `800 ${fontSize}px -apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI", sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        ctx.fillStyle = 'rgba(9, 13, 22, 0.45)';
        ctx.fillText(n.label, bx + bw / 2, labelY + 0.8);

        ctx.fillStyle = n.isSharp ? '#fef08a' : '#ffffff';
        ctx.fillText(n.label, bx + bw / 2, labelY);
      }

      ctx.restore();
    }

    // 6. Celebratory Particle Sparks
    for (let i = 0; i < state.particles.length; i++) {
      const p = state.particles[i];
      ctx.save();
      ctx.globalAlpha = Math.max(0, Math.min(1, p.life));
      ctx.fillStyle = p.color;
      ctx.shadowColor = p.color;
      ctx.shadowBlur = 7;

      if (p.isSpark) {
        const r = p.radius * 1.4;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y - r);
        ctx.lineTo(p.x + r * 0.55, p.y);
        ctx.lineTo(p.x, p.y + r);
        ctx.lineTo(p.x - r * 0.55, p.y);
        ctx.closePath();
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }

  function loop(now) {
    if (!state.lastFrameTime) state.lastFrameTime = now;
    const dt = Math.min(0.05, Math.max(0, (now - state.lastFrameTime) / 1000));
    state.lastFrameTime = now;

    step(dt);
    render(now);
    requestAnimationFrame(loop);
  }

  // ---------------- Bottom Sheet & Controls Wiring ----------------
  function openSettingsSheet() {
    if (state.sheetCloseTimer) {
      clearTimeout(state.sheetCloseTimer);
      state.sheetCloseTimer = null;
    }
    el.sheetLayer.classList.remove('hidden');
    el.sheetLayer.setAttribute('aria-hidden', 'false');
    el.btnSettings.setAttribute('aria-expanded', 'true');
    requestAnimationFrame(() => {
      el.sheetLayer.classList.add('is-open');
    });
  }

  function closeSettingsSheet() {
    el.sheetLayer.classList.remove('is-open');
    el.sheetLayer.setAttribute('aria-hidden', 'true');
    el.btnSettings.setAttribute('aria-expanded', 'false');

    const delay = reducedMotionQuery.matches ? 0 : 280;
    state.sheetCloseTimer = setTimeout(() => {
      el.sheetLayer.classList.add('hidden');
      state.sheetCloseTimer = null;
    }, delay);
  }

  function wireControls() {
    // Unlock Web Audio guide playback cleanly on first real user gesture
    const markAudioUnlocked = (ev) => {
      if (!ev || ev.isTrusted) {
        state.audioUnlocked = true;
        ['pointerdown', 'touchstart', 'keydown', 'click'].forEach((eName) => {
          window.removeEventListener(eName, markAudioUnlocked, true);
        });
      }
    };
    ['pointerdown', 'touchstart', 'keydown', 'click'].forEach((evt) => {
      window.addEventListener(evt, markAudioUnlocked, { capture: true, passive: true });
    });

    // Row 2: Wait / Flow mode pill
    document.querySelectorAll('.seg-hit[data-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.seg-hit[data-mode]').forEach((b) => {
          const active = b === btn;
          b.classList.toggle('active', active);
          b.setAttribute('aria-pressed', String(active));
        });
        state.mode = btn.dataset.mode;
        if (state.mode === 'flow' && state.waiting) {
          state.waiting = false;
          state.waitingGroupBeat = null;
        }
        updateProgressAndWhisperUi();
      });
    });

    // Transport buttons
    el.btnPlayPause.addEventListener('click', () => {
      if (state.completed) {
        resetRun();
        return;
      }
      state.playing = !state.playing;
      updatePlayPauseUi();
    });

    el.btnRestart.addEventListener('click', resetRun);
    el.btnMic.addEventListener('click', toggleMic);
    el.btnDismissNotice.addEventListener('click', hideMicNotice);

    // Settings bottom sheet triggers
    el.btnSettings.addEventListener('click', () => {
      const isOpen = el.sheetLayer.classList.contains('is-open');
      if (isOpen) closeSettingsSheet();
      else openSettingsSheet();
    });
    el.btnCloseSettings.addEventListener('click', closeSettingsSheet);
    el.sheetBackdrop.addEventListener('click', closeSettingsSheet);

    // Bottom Sheet: Speed
    document.querySelectorAll('.sheet-pill-btn[data-speed]').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.sheet-pill-btn[data-speed]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        state.speed = parseFloat(btn.dataset.speed) || 0.8;
      });
    });

    // Bottom Sheet: Hands
    document.querySelectorAll('.sheet-pill-btn[data-hands]').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.sheet-pill-btn[data-hands]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        state.hands = btn.dataset.hands;
        resetRun();
      });
    });

    // Bottom Sheet: Section / Part
    document.querySelectorAll('.sheet-pill-btn[data-part]').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.sheet-pill-btn[data-part]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        state.part = btn.dataset.part;
        resetRun();
      });
    });

    // Bottom Sheet: Guide Sound toggle
    el.guideToggle.addEventListener('change', () => {
      state.soundGuide = el.guideToggle.checked;
    });

    // Bottom Sheet: Octave-Forgiving toggle
    el.octaveToggle.addEventListener('change', () => {
      state.octaveForgiving = el.octaveToggle.checked;
      if (state.micListener && typeof state.micListener.setOctaveForgiving === 'function') {
        state.micListener.setOctaveForgiving(state.octaveForgiving);
      }
    });

    // Bottom Sheet: Mic Sensitivity slider
    el.sensitivitySlider.addEventListener('input', () => {
      const val = parseFloat(el.sensitivitySlider.value);
      state.sensitivity = val;
      el.sensitivityValue.textContent = `${Math.round(val * 100)}%`;
      if (state.micListener && typeof state.micListener.setSensitivity === 'function') {
        state.micListener.setSensitivity(val);
      }
    });

    // Completion actions
    el.btnPlayAgain.addEventListener('click', resetRun);
    el.btnTryBothHands.addEventListener('click', () => {
      document.querySelectorAll('.sheet-pill-btn[data-hands]').forEach((b) => {
        b.classList.toggle('active', b.dataset.hands === 'both');
      });
      state.hands = 'both';
      resetRun();
    });

    // Keyboard shortcuts (Escape closes sheet, Space pauses/resumes, R restarts)
    window.addEventListener('keydown', (ev) => {
      if (ev.key === 'Escape' && el.sheetLayer.classList.contains('is-open')) {
        closeSettingsSheet();
        return;
      }
      if (ev.target && (ev.target.tagName === 'INPUT' || ev.target.tagName === 'BUTTON')) return;
      if (ev.code === 'Space') {
        ev.preventDefault();
        state.playing = !state.playing;
        updatePlayPauseUi();
      } else if (ev.key === 'r' || ev.key === 'R') {
        resetRun();
      }
    });

    window.addEventListener('resize', () => {
      requestAnimationFrame(syncCanvasAndLanes);
    });

    if (typeof ResizeObserver === 'function') {
      const ro = new ResizeObserver(() => {
        syncCanvasAndLanes();
      });
      ro.observe(el.highwayStage);
      ro.observe(el.pianoKeyboard);
    }
  }

  // ---------------- Boot ----------------
  function init() {
    buildPianoKeyboard();
    wireControls();
    resetRun();
    syncCanvasAndLanes();
    requestAnimationFrame(() => {
      syncCanvasAndLanes();
      requestAnimationFrame(loop);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
