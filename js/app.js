/* ==========================================================================
   APP ORCHESTRATOR — STAGE ROUTER & SHARED CONTROLS
   Cleanly extensible for Stage 3, Stage 4, and Stage 5!
   ========================================================================== */
(function (global) {
  'use strict';

  const mountEl = document.getElementById('app-stage');
  const stageLabelEl = document.getElementById('stage-label');
  const progressDots = document.querySelectorAll('#progress-dots .p-dot');
  const soundToggleBtn = document.getElementById('btn-sound-toggle');
  const soundIconEl = document.getElementById('sound-icon');
  const replayTopBtn = document.getElementById('btn-replay-top');
  const toastContainer = document.getElementById('toast-container');

  // Registry of all 5 stages!
  const STAGES = {
    1: () => global.Stage1,
    2: () => global.Stage2,
    3: () => global.Stage3,
    4: () => global.Stage4,
    5: () => global.Stage5,
  };

  let currentCleanup = null;

  function setProgress(activeStage, labelText) {
    if (stageLabelEl && labelText) {
      stageLabelEl.textContent = labelText;
    }

    progressDots.forEach((dot) => {
      const step = Number(dot.getAttribute('data-step'));
      dot.classList.remove('active', 'done');
      if (step < activeStage) {
        dot.classList.add('done');
      } else if (step === activeStage) {
        dot.classList.add('active');
      }
    });
  }

  function showToast(message) {
    if (!toastContainer) return;
    toastContainer.innerHTML = '';
    const pill = document.createElement('div');
    pill.className = 'toast-pill';
    pill.textContent = message;
    toastContainer.appendChild(pill);

    setTimeout(() => {
      pill.style.opacity = '0';
      pill.style.transform = 'translateY(8px)';
      pill.style.transition = 'all 0.28s ease';
      setTimeout(() => pill.remove(), 300);
    }, 3400);
  }

  function goToStage(stageNum) {
    if (typeof currentCleanup === 'function') {
      currentCleanup();
      currentCleanup = null;
    }

    const sirenOverlay = document.getElementById('siren-overlay');
    if (sirenOverlay) sirenOverlay.classList.remove('is-flashing');

    // Stop Stage 4's Music Box if jumping back to earlier stages (1..3)
    if (stageNum < 4 && global.SoundFX && typeof global.SoundFX.stopMusicBox === 'function') {
      global.SoundFX.stopMusicBox();
    }

    const loader = STAGES[stageNum];
    const mod = loader ? loader() : null;

    if (!mod || typeof mod.render !== 'function') {
      showToast(`🎄 Chặng ${stageNum} chưa được mở khóa — chuẩn bị cập nhật sớm nhé!`);
      return;
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });

    const instance = mod.render(mountEl, {
      goToStage,
      setProgress,
      showToast,
    });

    if (instance && typeof instance.cleanup === 'function') {
      currentCleanup = instance.cleanup;
    }
  }

  // Bind top utility controls
  if (soundToggleBtn) {
    soundToggleBtn.addEventListener('click', () => {
      const on = global.SoundFX.toggle();
      if (soundIconEl) soundIconEl.textContent = on ? '🔊' : '🔇';
      showToast(on ? '🔊 Đã bật hiệu ứng âm thanh Giáng sinh' : '🔇 Đã tắt âm thanh');
    });
  }

  if (replayTopBtn) {
    replayTopBtn.addEventListener('click', () => {
      global.SoundFX.playClick();
      goToStage(1);
    });
  }

  // Allow clicking unlocked stage dots (1 or 2) to jump smoothly when testing
  progressDots.forEach((dot) => {
    const step = Number(dot.getAttribute('data-step'));
    if (STAGES[step]) {
      dot.style.cursor = 'pointer';
      dot.addEventListener('click', () => {
        global.SoundFX.playClick();
        goToStage(step);
      });
    }
  });

  // Boot Stage 1
  goToStage(1);

  global.GiangSinhApp = {
    goToStage,
    showToast,
  };
})(window);
