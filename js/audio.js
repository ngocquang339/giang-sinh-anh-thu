/* ==========================================================================
   COZY SOUND FX & PRIORITY MP3 BACKGROUND MUSIC ENGINE
   - Starts playing immediately on page load (and instantly unlocks on first
     tap/click if the browser blocks unmuted autoplay on a fresh visit)
   - Guaranteed auto-looping when the MP3 finishes (loop + ended fallback)
   - Fully synced with top sound button & Stage 5 music button
   ========================================================================== */
(function (global) {
  'use strict';

  const BGM_SRC = encodeURI('Chẳng Ai Hiểu Về Tình Yêu (mp3cut.net).mp3');

  let audioCtx = null;
  let enabled = true;
  let musicPlaying = false;

  // Reuse priority <audio id="bgm-player"> declared in index.html (already fetching at 0ms!)
  let bgm = document.getElementById('bgm-player');
  if (!bgm) {
    bgm = new Audio(BGM_SRC);
  }
  bgm.loop = true;
  bgm.preload = 'auto';
  bgm.volume = 0.55;

  // Belt-and-suspenders guaranteed auto-replay when the MP3 ends
  bgm.addEventListener('ended', () => {
    if (!enabled) return;
    bgm.currentTime = 0;
    bgm.play().catch(() => {});
  });

  bgm.addEventListener('playing', () => {
    musicPlaying = true;
    detachUnlockListeners();
  });

  function tryPlayBgm() {
    if (!enabled) return;
    const playPromise = bgm.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise
        .then(() => {
          musicPlaying = true;
          detachUnlockListeners();
        })
        .catch(() => {
          // Silently wait for first normal interaction (e.g. opening envelope) if browser blocks autoplay
        });
    } else if (!bgm.paused) {
      musicPlaying = true;
      detachUnlockListeners();
    }
  }

  function unlockOnFirstGesture() {
    if (!enabled) return;
    if (bgm.paused) {
      tryPlayBgm();
    } else {
      detachUnlockListeners();
    }
  }

  function detachUnlockListeners() {
    document.removeEventListener('pointerdown', unlockOnFirstGesture, true);
    document.removeEventListener('touchstart', unlockOnFirstGesture, true);
    document.removeEventListener('click', unlockOnFirstGesture, true);
    document.removeEventListener('keydown', unlockOnFirstGesture, true);
  }

  document.addEventListener('pointerdown', unlockOnFirstGesture, true);
  document.addEventListener('touchstart', unlockOnFirstGesture, true);
  document.addEventListener('click', unlockOnFirstGesture, true);
  document.addEventListener('keydown', unlockOnFirstGesture, true);

  // Start immediately right now!
  tryPlayBgm(false);

  // Also retry the moment the first audio frames are buffered if it was still loading
  bgm.addEventListener(
    'canplay',
    () => {
      if (enabled && bgm.paused) {
        tryPlayBgm(false);
      }
    },
    { once: true }
  );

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

  function playBellPluck(freq, durationSec, volume) {
    const ctx = ensureContext();
    if (!ctx || !freq) return;

    const now = ctx.currentTime;
    const master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, now);
    master.gain.linearRampToValueAtTime(volume || 0.055, now + 0.012);
    master.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);
    master.connect(ctx.destination);

    const osc1 = ctx.createOscillator();
    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(freq, now);
    osc1.connect(master);
    osc1.start(now);
    osc1.stop(now + durationSec + 0.04);
  }

  const SoundFX = {
    isEnabled() {
      return enabled;
    },

    isMusicPlaying() {
      return musicPlaying && !bgm.paused;
    },

    toggle() {
      enabled = !enabled;
      if (enabled) {
        tryPlayBgm();
        this.playClick();
      } else {
        bgm.pause();
        musicPlaying = false;
      }
      return enabled;
    },

    playClick() {
      playTone(620, 0, 0.07, 'sine', 0.055, 760);
    },

    playEnvelopeOpen() {
      tryPlayBgm(true);
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((n, idx) => {
        playTone(n, idx * 0.075, 0.34, 'triangle', 0.07);
      });
    },

    playAlarm() {
      for (let i = 0; i < 3; i++) {
        playTone(760, i * 0.2, 0.1, 'sawtooth', 0.045, 980);
        playTone(620, i * 0.2 + 0.09, 0.09, 'triangle', 0.04, 520);
      }
    },

    playStamp() {
      playTone(180, 0, 0.11, 'triangle', 0.11, 95);
      playTone(880, 0.09, 0.22, 'sine', 0.06);
      playTone(1174.66, 0.16, 0.28, 'sine', 0.055);
    },

    playWrong() {
      playTone(340, 0, 0.11, 'triangle', 0.075, 290);
      playTone(260, 0.12, 0.18, 'triangle', 0.075, 210);
    },

    playSuccess() {
      const notes = [587.33, 739.99, 880, 1174.66];
      notes.forEach((n, idx) => {
        playTone(n, idx * 0.07, 0.32, 'sine', 0.075);
      });
    },

    playSleighBell() {
      playTone(1567.98, 0, 0.12, 'sine', 0.028);
      playTone(2093.0, 0.04, 0.14, 'sine', 0.022);
    },

    playCrash() {
      playTone(150, 0, 0.26, 'sawtooth', 0.12, 48);
      playTone(95, 0.04, 0.32, 'triangle', 0.14, 38);
      playTone(420, 0.12, 0.14, 'sine', 0.04, 240);
    },

    playTug(step) {
      const base = 270 + step * 55;
      playTone(base, 0, 0.13, 'triangle', 0.085, base * 1.42);
      playTone(base * 1.5, 0.07, 0.09, 'sine', 0.045, base * 1.75);
    },

    playPopCelebration() {
      playTone(240, 0, 0.09, 'sine', 0.13, 860);
      const melody = [523.25, 659.25, 783.99, 1046.5, 987.77, 1046.5];
      const times = [0.1, 0.18, 0.26, 0.35, 0.48, 0.58];
      melody.forEach((n, idx) => {
        playTone(n, times[idx], idx === melody.length - 1 ? 0.6 : 0.24, 'triangle', 0.085);
      });
    },

    playPlead() {
      playTone(480, 0, 0.14, 'sine', 0.065, 390);
      playTone(390, 0.12, 0.22, 'sine', 0.055, 330);
    },

    playDodge() {
      playTone(420, 0, 0.08, 'triangle', 0.07, 740);
      playTone(760, 0.06, 0.07, 'sine', 0.045, 920);
    },

    playFreeze() {
      const iceNotes = [1318.5, 1567.98, 2093.0, 2637.0];
      iceNotes.forEach((f, i) => {
        playTone(f, i * 0.045, 0.36, 'sine', 0.05);
      });
    },

    playPinkyPromise() {
      const notes = [523.25, 659.25, 783.99, 987.77, 1046.5];
      notes.forEach((f, i) => {
        playTone(f, i * 0.075, 0.42, 'sine', 0.065);
      });
    },

    playGiftOpen() {
      playTone(320, 0, 0.1, 'triangle', 0.09, 680);
      [659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => {
        playTone(f, 0.08 + i * 0.06, 0.35, 'sine', 0.06);
      });
    },

    playOrnamentHang(index) {
      const notes = [523.25, 659.25, 783.99, 1046.5];
      const base = notes[index % notes.length];
      playBellPluck(base, 0.85, 0.065);
      setTimeout(() => playBellPluck(base * 1.5, 0.65, 0.032), 90);
    },

    playTreeLightUp() {
      const shimmer = [523.25, 659.25, 783.99, 987.77, 1046.5, 1318.5, 1567.98];
      shimmer.forEach((f, i) => {
        playTone(f, i * 0.065, 0.55, 'sine', 0.05);
      });
    },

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

    playSnowMelt() {
      const notes = [783.99, 987.77, 1174.66, 1567.98, 2093.0];
      notes.forEach((f, i) => {
        playTone(f, i * 0.07, 0.65, 'sine', 0.055);
      });
    },

    playPolaroidOpen() {
      playTone(440, 0, 0.12, 'triangle', 0.07, 660);
      [659.25, 880, 1174.66, 1318.5].forEach((f, i) => {
        playTone(f, 0.06 + i * 0.065, 0.42, 'sine', 0.052);
      });
    },

    startMusicBox() {
      tryPlayBgm(true);
    },

    stopMusicBox() {
      bgm.pause();
      musicPlaying = false;
    },
  };

  global.SoundFX = SoundFX;
})(window);
