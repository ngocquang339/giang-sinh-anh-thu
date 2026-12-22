/* ==========================================================================
   COZY CHRISTMAS SOUND FX & MUSIC BOX ENGINE (Zero-dependency Web Audio API)
   Works 100% offline & on file:// without broken external audio URLs.
   ========================================================================== */
(function (global) {
  'use strict';

  let audioCtx = null;
  let enabled = true;

  // Music Box loop state ("We Wish You A Merry Christmas" — gentle music-box waltz)
  let musicPlaying = false;
  let musicTimerId = null;
  let musicStepIdx = 0;

  // Note frequency helper (Hz)
  const N = {
    C3: 130.81, D3: 146.83, E3: 164.81, F3: 174.61, G3: 196.0, A3: 220.0, B3: 246.94,
    C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392.0, A4: 440.0, Bb4: 466.16, B4: 493.88,
    C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99, A5: 880.0, B5: 987.77, C6: 1046.5,
  };

  // Gentle Music Box + Soft Piano arrangement of "We Wish You A Merry Christmas" (Key of C major)
  // Format: [melodyFreq, chordFreqs[], beats]
  const MUSIC_BOX_SCORE = [
    // Phrase 1: We wish you a Merry Christmas
    [N.G4, [N.C4, N.E4], 1],
    [N.C5, [N.C3, N.G3, N.E4], 1],
    [N.C5, [], 0.5],
    [N.D5, [], 0.5],
    [N.C5, [], 0.5],
    [N.B4, [], 0.5],
    [N.A4, [N.F3, N.C4], 1],
    [N.A4, [], 1],

    // Phrase 2: We wish you a Merry Christmas
    [N.A4, [], 1],
    [N.D5, [N.D3, N.A3, N.F4], 1],
    [N.D5, [], 0.5],
    [N.E5, [], 0.5],
    [N.D5, [], 0.5],
    [N.C5, [], 0.5],
    [N.B4, [N.G3, N.D4], 1],
    [N.G4, [], 1],

    // Phrase 3: We wish you a Merry Christmas
    [N.G4, [], 1],
    [N.E5, [N.E3, N.B3, N.G4], 1],
    [N.E5, [], 0.5],
    [N.F5, [], 0.5],
    [N.E5, [], 0.5],
    [N.D5, [], 0.5],
    [N.C5, [N.A3, N.E4], 1],
    [N.A4, [], 1],

    // Phrase 4: And a Happy New Year!
    [N.G4, [], 0.5],
    [N.G4, [], 0.5],
    [N.A4, [N.F3, N.C4], 1],
    [N.D5, [N.G3, N.B3], 1],
    [N.B4, [N.G3, N.D4], 1],
    [N.C5, [N.C3, N.G3, N.E4], 2.5],
    [0, [], 1.5], // tender breathing rest before gentle loop
  ];

  function ensureContext() {
    if (!enabled) return null;
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return null;
      audioCtx = new Ctx();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playTone(freq, startOffset, duration, type, volume, slideToFreq) {
    const ctx = ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime + (startOffset || 0);
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, now);
    if (slideToFreq) {
      osc.frequency.exponentialRampToValueAtTime(slideToFreq, now + duration);
    }

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume || 0.08, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  // Delicate bell-like Music Box note (fundamental sine + warm 2x shimmer harmonic)
  function playMusicBoxPluck(freq, durationSec, volume) {
    const ctx = ensureContext();
    if (!ctx || !freq) return;

    const now = ctx.currentTime;
    const master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, now);
    master.gain.linearRampToValueAtTime(volume || 0.055, now + 0.012);
    master.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);
    master.connect(ctx.destination);

    // Main pure tine
    const osc1 = ctx.createOscillator();
    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(freq, now);
    osc1.connect(master);
    osc1.start(now);
    osc1.stop(now + durationSec + 0.04);

    // Soft crystalline overtone (octave shimmer)
    const osc2 = ctx.createOscillator();
    const overGain = ctx.createGain();
    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(freq * 2, now);
    overGain.gain.setValueAtTime(0.22, now);
    overGain.gain.exponentialRampToValueAtTime(0.001, now + Math.min(0.45, durationSec * 0.6));
    osc2.connect(overGain);
    overGain.connect(master);
    osc2.start(now);
    osc2.stop(now + durationSec + 0.04);
  }

  // Soft felt-piano warm chord pad
  function playSoftPianoChord(freqs, durationSec) {
    const ctx = ensureContext();
    if (!ctx || !freqs || !freqs.length) return;

    const now = ctx.currentTime;
    freqs.forEach((f) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(f, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.018, now + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + durationSec + 0.05);
    });
  }

  function scheduleNextMusicStep() {
    if (!musicPlaying) return;

    const beatMs = 540; // gentle cozy lullaby-waltz pace
    const [melody, chord, beats] = MUSIC_BOX_SCORE[musicStepIdx];

    if (enabled) {
      if (melody) {
        playMusicBoxPluck(melody, Math.max(0.85, (beats * beatMs) / 1000 + 0.55), 0.052);
      }
      if (chord && chord.length) {
        playSoftPianoChord(chord, Math.max(1.2, (beats * beatMs) / 1000 + 0.8));
      }
    }

    musicStepIdx = (musicStepIdx + 1) % MUSIC_BOX_SCORE.length;
    musicTimerId = setTimeout(scheduleNextMusicStep, beats * beatMs);
  }

  const SoundFX = {
    isEnabled() {
      return enabled;
    },

    isMusicPlaying() {
      return musicPlaying;
    },

    toggle() {
      enabled = !enabled;
      if (enabled) {
        this.playClick();
      }
      return enabled;
    },

    playClick() {
      playTone(620, 0, 0.07, 'sine', 0.055, 760);
    },

    // Magical music-box sparkle when opening the North Pole envelope
    playEnvelopeOpen() {
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((n, idx) => {
        playTone(n, idx * 0.075, 0.34, 'triangle', 0.07);
      });
    },

    // Playful "Bíp bíp!" cartoon lie-detector siren
    playAlarm() {
      for (let i = 0; i < 3; i++) {
        playTone(760, i * 0.2, 0.1, 'sawtooth', 0.045, 980);
        playTone(620, i * 0.2 + 0.09, 0.09, 'triangle', 0.04, 520);
      }
    },

    // Cute rubbery stamp thud + sparkly ding
    playStamp() {
      playTone(180, 0, 0.11, 'triangle', 0.11, 95);
      playTone(880, 0.09, 0.22, 'sine', 0.06);
      playTone(1174.66, 0.16, 0.28, 'sine', 0.055);
    },

    // Playful wrong drink "nuh-uh!" boop-boop
    playWrong() {
      playTone(340, 0, 0.11, 'triangle', 0.075, 290);
      playTone(260, 0.12, 0.18, 'triangle', 0.075, 210);
    },

    // Happy Trà Mãng Cầu chime
    playSuccess() {
      const notes = [587.33, 739.99, 880, 1174.66];
      notes.forEach((n, idx) => {
        playTone(n, idx * 0.07, 0.32, 'sine', 0.075);
      });
    },

    // Light twinkling sleigh bells while reindeer glides
    playSleighBell() {
      playTone(1567.98, 0, 0.12, 'sine', 0.028);
      playTone(2093.0, 0.04, 0.14, 'sine', 0.022);
    },

    // Comedic "RẦM!" crash into chimney
    playCrash() {
      playTone(150, 0, 0.26, 'sawtooth', 0.12, 48);
      playTone(95, 0.04, 0.32, 'triangle', 0.14, 38);
      playTone(420, 0.12, 0.14, 'sine', 0.04, 240);
    },

    // Escalating rubbery chimney tug (step 1..4 gets higher pitch!)
    playTug(step) {
      const base = 270 + step * 55;
      playTone(base, 0, 0.13, 'triangle', 0.085, base * 1.42);
      playTone(base * 1.5, 0.07, 0.09, 'sine', 0.045, base * 1.75);
    },

    // Joyous "BỤP!" cork-pop + festive Christmas fanfare!
    playPopCelebration() {
      playTone(240, 0, 0.09, 'sine', 0.13, 860);
      const melody = [523.25, 659.25, 783.99, 1046.5, 987.77, 1046.5];
      const times = [0.1, 0.18, 0.26, 0.35, 0.48, 0.58];
      melody.forEach((n, idx) => {
        playTone(n, times[idx], idx === melody.length - 1 ? 0.6 : 0.24, 'triangle', 0.085);
      });
    },

    // --- Stage 3 & Stage 4 Cozy Sounds ---

    // Cute soft puppy-eyes pout sound (Refusal 1)
    playPlead() {
      playTone(480, 0, 0.14, 'sine', 0.065, 390);
      playTone(390, 0.12, 0.22, 'sine', 0.055, 330);
    },

    // Cheeky fast hop/dodge sound when "Hông lấy" runs away!
    playDodge() {
      playTone(420, 0, 0.08, 'triangle', 0.07, 740);
      playTone(760, 0.06, 0.07, 'sine', 0.045, 920);
    },

    // Sparkling crystalline freeze sound (Refusal 3 — button turns icy!)
    playFreeze() {
      const iceNotes = [1318.5, 1567.98, 2093.0, 2637.0];
      iceNotes.forEach((f, i) => {
        playTone(f, i * 0.045, 0.36, 'sine', 0.05);
      });
    },

    // Tender pinky-promise confirmation chime
    playPinkyPromise() {
      const notes = [523.25, 659.25, 783.99, 987.77, 1046.5];
      notes.forEach((f, i) => {
        playTone(f, i * 0.075, 0.42, 'sine', 0.065);
      });
    },

    // Gift box pops open with warm sparkle
    playGiftOpen() {
      playTone(320, 0, 0.1, 'triangle', 0.09, 680);
      [659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => {
        playTone(f, 0.08 + i * 0.06, 0.35, 'sine', 0.06);
      });
    },

    // Ascending dreamy chime as each ornament hangs on the mini Christmas tree (0..3)
    playOrnamentHang(index) {
      const notes = [523.25, 659.25, 783.99, 1046.5];
      const base = notes[index % notes.length];
      playMusicBoxPluck(base, 0.85, 0.07);
      setTimeout(() => playMusicBoxPluck(base * 1.5, 0.65, 0.035), 90);
    },

    // Magical shimmering swell when lighting up the Christmas tree
    playTreeLightUp() {
      const shimmer = [523.25, 659.25, 783.99, 987.77, 1046.5, 1318.5, 1567.98];
      shimmer.forEach((f, i) => {
        playTone(f, i * 0.065, 0.55, 'sine', 0.055);
      });
    },

    // Soft wintry snow-gust whoosh when snow covers the screen (Step 5.2)
    playSnowWhoosh() {
      const ctx = ensureContext();
      if (!ctx) return;
      const dur = 0.75;
      const bufSize = Math.floor(ctx.sampleRate * dur);
      const buf = ctx.createBuffer(1, bufSize, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < bufSize; i++) {
        data[i] = (Math.random() * 2 - 1) * 0.4;
      }

      const src = ctx.createBufferSource();
      src.buffer = buf;

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(500, ctx.currentTime);
      filter.frequency.exponentialRampToValueAtTime(1650, ctx.currentTime + dur * 0.45);
      filter.frequency.exponentialRampToValueAtTime(420, ctx.currentTime + dur);
      filter.Q.value = 1.6;

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.001, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.11, ctx.currentTime + 0.16);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + dur);

      src.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      src.start();
      src.stop(ctx.currentTime + dur + 0.02);
    },

    // Dreamy crystalline shimmer when remaining snow auto-melts at ~56%
    playSnowMelt() {
      const notes = [783.99, 987.77, 1174.66, 1567.98, 2093.0];
      notes.forEach((f, i) => {
        playTone(f, i * 0.07, 0.65, 'sine', 0.055);
      });
    },

    // Sparkly Polaroid gift pop-out chime (Step 5.4)
    playPolaroidOpen() {
      playTone(440, 0, 0.12, 'triangle', 0.075, 660);
      [659.25, 880, 1174.66, 1318.5].forEach((f, i) => {
        playTone(f, 0.06 + i * 0.065, 0.42, 'sine', 0.058);
      });
    },

    // Start / Stop gentle Christmas Music Box background melody
    startMusicBox() {
      if (musicPlaying) return;
      ensureContext();
      musicPlaying = true;
      musicStepIdx = 0;
      scheduleNextMusicStep();
    },

    stopMusicBox() {
      musicPlaying = false;
      if (musicTimerId) {
        clearTimeout(musicTimerId);
        musicTimerId = null;
      }
    },
  };

  global.SoundFX = SoundFX;
})(window);
