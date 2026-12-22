/* ==========================================================================
   CHẶNG 2: SỰ CỐ "ÔNG GIÀ NOEL KẸT ỐNG KHÓI"
   - Phase 2A: Thanh tiến trình xe tuần lộc trượt tuyết (50% -> 88% -> 99% -> RẦM!)
   - Phase 2B: Nhấn liên tục 5 cái kéo Bé Mèo Noel ra khỏi ống khói + Pháo giấy BỤP!
   ========================================================================== */
(function (global) {
  'use strict';

  const CELEBRATE_STICKER = 'assets/stickers/cat-celebrate.png';

  const TUG_DIALOGUES = [
    '"Ối nhẹ quá, ăn thêm bánh quy lấy sức đi!"',
    '"Hơi nhột nha, kéo mạnh xíu nữa!"',
    '"Sắp ra rồi, 1... 2... 3..."',
    '"Chút xíu nữa thôi, cố lên Anh Thư ơi!"',
    '"BỤP! Thoát nạn rồi, cảm ơn cứu tinh!"',
  ];

  const TUG_COMIC_WORDS = ['Kéo! 💪', 'Hự! ❄️', '1... 2... 3!', 'Cố lên! ✨', 'BỤP!! 🎉'];

  function renderStage2(mountEl, ctx) {
    let timers = [];
    let rafId = null;

    function addTimer(fn, delay) {
      const id = setTimeout(fn, delay);
      timers.push(id);
      return id;
    }

    function cleanup() {
      timers.forEach((id) => clearTimeout(id));
      timers = [];
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    }

    /* ----------------------------------------------------------------------
       PHASE 2A: XE TUẦN LỘC TRƯỢT TUYẾT (0% -> 50% -> 88% -> 99% -> RẦM!)
       ---------------------------------------------------------------------- */
    function showSleighProgress() {
      cleanup();
      ctx.setProgress(2, 'Chặng 2/5 • Giao quà hỏa tốc');

      mountEl.innerHTML = `
        <section class="stage-container" id="sleigh-stage" aria-label="Xe tuần lộc đang giao quà">
          <div class="sleigh-card">
            <div class="card-header-meta">
              <span class="chapter-badge">🛷 Vận chuyển hỏa tốc từ Bắc Cực</span>
            </div>

            <!-- Night Winter Sky & Sliding Reindeer Sleigh -->
            <div class="sleigh-sky">
              <div class="sky-stars"></div>
              <div class="sky-moon"></div>

              <!-- Cozy Destination House with Chimney -->
              <svg class="destination-house" viewBox="0 0 64 68" aria-hidden="true">
                <!-- Chimney -->
                <rect x="42" y="8" width="12" height="22" rx="2" fill="#A9424A" stroke="#5A2A2D" stroke-width="1.6" />
                <rect x="40" y="6" width="16" height="5" rx="2.5" fill="#FFFDF9" />
                <!-- Roof -->
                <path d="M4,34 L32,14 L60,34 Z" fill="#C44D56" stroke="#5A2A2D" stroke-width="1.6" stroke-linejoin="round" />
                <path d="M3,34 Q18,29 32,14 Q46,29 61,34" fill="none" stroke="#FFFDF9" stroke-width="4.5" stroke-linecap="round" />
                <!-- House body -->
                <rect x="12" y="34" width="40" height="28" rx="3" fill="#FFF5E4" stroke="#7A5A48" stroke-width="1.6" />
                <!-- Glowing warm window -->
                <rect x="20" y="42" width="12" height="11" rx="2" fill="#FFE082" stroke="#8F6338" stroke-width="1.3" />
                <line x1="26" y1="42" x2="26" y2="53" stroke="#8F6338" stroke-width="1.1" />
                <line x1="20" y1="47.5" x2="32" y2="47.5" stroke="#8F6338" stroke-width="1.1" />
                <!-- Door -->
                <rect x="37" y="44" width="10" height="18" rx="2" fill="#7FA990" stroke="#466955" stroke-width="1.3" />
              </svg>

              <!-- Reindeer + Santa Cat Sleigh SVG -->
              <div class="sleigh-runner is-gliding" id="sleigh-runner" aria-hidden="true">
                <svg viewBox="0 0 156 84" width="112" height="62">
                  <!-- Reins -->
                  <path d="M74,44 Q95,48 112,38" fill="none" stroke="#FFE082" stroke-width="1.8" stroke-dasharray="3 2" />

                  <!-- Giant overflowing gift sack -->
                  <ellipse cx="32" cy="36" rx="18" ry="16" fill="#88B49B" stroke="#3E6650" stroke-width="2" />
                  <circle cx="25" cy="24" r="5" fill="#FFE082" />
                  <rect x="31" y="19" width="9" height="9" rx="2" fill="#D85760" transform="rotate(14 35 23)" />

                  <!-- Little Santa Cat peeking out of sleigh -->
                  <circle cx="56" cy="35" r="11" fill="#FFFDF9" stroke="#4A372E" stroke-width="2" />
                  <circle cx="59" cy="34" r="1.4" fill="#4A372E" />
                  <circle cx="53" cy="34" r="1.4" fill="#4A372E" />
                  <path d="M46,28 Q56,14 66,28 Z" fill="#C4454E" stroke="#4A372E" stroke-width="1.8" />
                  <circle cx="67" cy="24" r="3.4" fill="#FFFDF9" stroke="#4A372E" stroke-width="1.4" />

                  <!-- Red Sleigh Body -->
                  <path
                    d="M12,42 C14,58 26,62 46,62 L72,62 C78,62 82,54 80,46 L68,46 C66,51 60,52 54,52 L28,52 C20,52 17,47 16,42 Z"
                    fill="#B9424B"
                    stroke="#632026"
                    stroke-width="2"
                  />
                  <!-- Golden Runner Blades -->
                  <path
                    d="M8,68 L74,68 C83,68 88,63 86,57"
                    fill="none"
                    stroke="#FFE082"
                    stroke-width="3.4"
                    stroke-linecap="round"
                  />
                  <line x1="26" y1="62" x2="26" y2="68" stroke="#FFE082" stroke-width="2.6" />
                  <line x1="60" y1="62" x2="60" y2="68" stroke="#FFE082" stroke-width="2.6" />

                  <!-- Cute Reindeer pulling sleigh -->
                  <g transform="translate(98, 22)">
                    <!-- Legs -->
                    <line x1="12" y1="32" x2="6" y2="44" stroke="#7A4F34" stroke-width="3" stroke-linecap="round" />
                    <line x1="20" y1="32" x2="18" y2="44" stroke="#7A4F34" stroke-width="3" stroke-linecap="round" />
                    <line x1="30" y1="30" x2="38" y2="42" stroke="#7A4F34" stroke-width="3" stroke-linecap="round" />
                    <!-- Body -->
                    <ellipse cx="22" cy="26" rx="14" ry="9" fill="#B57B52" stroke="#5A3923" stroke-width="2" />
                    <!-- Neck & Head -->
                    <ellipse cx="36" cy="17" rx="8.5" ry="7" fill="#C78E64" stroke="#5A3923" stroke-width="2" />
                    <!-- Red Rudolph Nose -->
                    <circle cx="44" cy="17" r="3.4" fill="#E04852" />
                    <!-- Eye -->
                    <circle cx="37" cy="15" r="1.4" fill="#3B2418" />
                    <!-- Antlers -->
                    <path d="M33,10 L30,2 M30,6 L26,4 M37,10 L40,2 M40,6 L44,5" stroke="#5A3923" stroke-width="2" stroke-linecap="round" />
                    <!-- Cute red collar -->
                    <path d="M28,21 Q33,24 35,20" fill="none" stroke="#C4454E" stroke-width="3" stroke-linecap="round" />
                  </g>
                </svg>
              </div>

              <!-- Snowy ground curve -->
              <svg class="sky-ground" viewBox="0 0 460 44" preserveAspectRatio="none" aria-hidden="true">
                <path d="M0,22 Q115,6 230,22 T460,16 L460,44 L0,44 Z" fill="#EEF6F1" />
                <path d="M0,30 Q150,18 300,30 T460,26 L460,44 L0,44 Z" fill="#FFFDF9" />
              </svg>

              <!-- Comic RẦM! Crash Flash -->
              <div class="crash-burst" id="crash-burst" aria-hidden="true">
                <span class="crash-word">RẦM!! 💥</span>
              </div>
            </div>

            <div class="sleigh-status-text" id="sleigh-status">
              "Đang phóng xe tuần lộc tới chỗ Anh Thư..."
            </div>

            <div class="progress-track" id="sleigh-track" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
              <div class="progress-fill" id="sleigh-fill"></div>
            </div>

            <div class="progress-meta">
              <span id="sleigh-sub-status">❄️ Bắc Cực ➔ Nhà Anh Thư</span>
              <span class="progress-percent" id="sleigh-percent">0%</span>
            </div>
          </div>
        </section>
      `;

      const stageBox = mountEl.querySelector('#sleigh-stage');
      const runnerEl = mountEl.querySelector('#sleigh-runner');
      const statusEl = mountEl.querySelector('#sleigh-status');
      const subStatusEl = mountEl.querySelector('#sleigh-sub-status');
      const trackEl = mountEl.querySelector('#sleigh-track');
      const fillEl = mountEl.querySelector('#sleigh-fill');
      const percentEl = mountEl.querySelector('#sleigh-percent');
      const crashBurst = mountEl.querySelector('#crash-burst');

      // Animated staged timeline: 0% -> 50% -> 88% -> 99% -> pause -> RẦM!
      const startTime = performance.now();
      let lastBellMark = 0;

      function getTargetPercent(elapsed) {
        if (elapsed < 1200) {
          // 0 -> 50%
          return (elapsed / 1200) * 50;
        }
        if (elapsed < 2250) {
          // 50 -> 88%
          return 50 + ((elapsed - 1200) / 1050) * 38;
        }
        if (elapsed < 2900) {
          // 88 -> 99%
          return 88 + ((elapsed - 2250) / 650) * 11;
        }
        return 99;
      }

      function stepProgress(now) {
        const elapsed = now - startTime;
        const pct = Math.min(99, Math.floor(getTargetPercent(elapsed)));

        fillEl.style.width = pct + '%';
        trackEl.setAttribute('aria-valuenow', String(pct));
        percentEl.textContent = pct + '%';

        // Move sleigh horizontally across sky (from 4% to 68%)
        const sleighLeft = 4 + (pct / 99) * 63;
        runnerEl.style.left = sleighLeft + '%';

        // Twinkle sleigh bells softly along the ride
        if (pct >= lastBellMark + 24 && pct < 96) {
          lastBellMark = pct;
          SoundFX.playSleighBell();
        }

        // Exact milestone text progression from prompt
        if (pct >= 99) {
          statusEl.textContent = '"Đang phóng xe tuần lộc tới chỗ Anh Thư... 50%... 88%... 99%..."';
          subStatusEl.textContent = '💦 Khoan... hình như ống khói hơi chật?!';
          runnerEl.classList.remove('is-gliding');
          runnerEl.classList.add('is-stuttering');
        } else if (pct >= 88) {
          statusEl.textContent = '"Đang phóng xe tuần lộc tới chỗ Anh Thư... 50%... 88%..."';
          subStatusEl.textContent = '✨ Sắp tới nóc nhà Anh Thư rồi!';
        } else if (pct >= 50) {
          statusEl.textContent = '"Đang phóng xe tuần lộc tới chỗ Anh Thư... 50%..."';
          subStatusEl.textContent = '💨 Vượt bão tuyết siêu tốc độ!';
        } else {
          statusEl.textContent = '"Đang phóng xe tuần lộc tới chỗ Anh Thư..."';
        }

        if (elapsed < 3750) {
          rafId = requestAnimationFrame(stepProgress);
        } else {
          triggerCrash();
        }
      }

      function triggerCrash() {
        SoundFX.playCrash();

        stageBox.classList.remove('screen-crash-shake');
        void stageBox.offsetWidth;
        stageBox.classList.add('screen-crash-shake');

        trackEl.classList.add('is-crashed');
        crashBurst.classList.add('is-visible');
        statusEl.innerHTML = '<strong class="sleigh-crash-text">RẦM!! Ối dồi ôi, kẹt cứng ở 99% rồi!!</strong>';
        subStatusEl.textContent = '🚨 Sự cố khẩn cấp đêm Noel!';

        const rect = stageBox.getBoundingClientRect();
        SnowFX.snowPuff(rect.left + rect.width * 0.72, rect.top + 110, 26);

        addTimer(() => {
          showChimneyRescue();
        }, 1250);
      }

      rafId = requestAnimationFrame(stepProgress);
    }

    /* ----------------------------------------------------------------------
       PHASE 2B: SỰ CỐ KHẨN CẤP — 5 LẦN NHẤN KÉO BÉ MÈO NOEL RA KHỎI ỐNG KHÓI
       ---------------------------------------------------------------------- */
    function showChimneyRescue() {
      cleanup();
      ctx.setProgress(2, 'Chặng 2/5 • Giải cứu ống khói');

      mountEl.innerHTML = `
        <section class="stage-container" id="chimney-stage" aria-label="Sự cố kẹt ống khói">
          <div class="chimney-card is-emergency" id="chimney-card">
            <div class="emergency-banner" id="emergency-banner">
              <span>🚨</span>
              <span>SỰ CỐ KHẨN CẤP ĐÊM NOEL!</span>
            </div>

            <p class="emergency-desc" id="emergency-desc">
              Do nhét quá nhiều sự dễ thương và lời khen vào túi quà nên Ông Già Noel bị <strong>kẹt cứng trong ống khói</strong> rồi!<br />
              Anh Thư mau <strong>nhấn liên tục vào màn hình 5 cái</strong> để "kéo" Ông Già Noel ra ngoài nhé!
            </p>

            <!-- Interactive Chimney Arena -->
            <div class="chimney-arena" id="chimney-arena">
              <div class="chimney-svg-wrap" id="chimney-svg-wrap">
                <svg class="chimney-svg" viewBox="0 0 260 245" aria-label="Bé mèo Noel bị kẹt lòi 2 chân ngắn ngủn trong ống khói">
                  <defs>
                    <linearGradient id="brickGrad" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stop-color="#B94B50" />
                      <stop offset="50%" stop-color="#C9595E" />
                      <stop offset="100%" stop-color="#9E3A40" />
                    </linearGradient>
                    <linearGradient id="catFur" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stop-color="#FFFDF8" />
                      <stop offset="100%" stop-color="#F7EFE2" />
                    </linearGradient>
                  </defs>

                  <!-- Little Sparkles & Sweat Drops around stuck paws -->
                  <g id="struggle-marks" opacity="0.9">
                    <path d="M58,64 Q52,54 58,48 Q64,54 58,64 Z" fill="#9FD4E8" stroke="#5E9EB6" stroke-width="1.3" />
                    <path d="M202,58 Q197,49 202,43 Q207,49 202,58 Z" fill="#9FD4E8" stroke="#5E9EB6" stroke-width="1.3" />
                    <path d="M62,28 L52,20 M66,18 L60,9" stroke="#C9595E" stroke-width="2.2" stroke-linecap="round" />
                    <path d="M196,26 L206,18 M192,16 L198,8" stroke="#C9595E" stroke-width="2.2" stroke-linecap="round" />
                  </g>

                  <!-- STUCK SANTA CAT (Upside-down chubby bottom + 2 stubby wiggling paws!) -->
                  <g id="stuck-cat-group" transform="translate(0, 14)">
                    <!-- Swishing fluffy white cat tail -->
                    <g class="cat-tail-wag">
                      <path
                        d="M174,88 C196,82 208,64 198,52 C191,45 180,52 183,62 C185,68 178,74 168,76"
                        fill="url(#catFur)"
                        stroke="#4A372E"
                        stroke-width="3.2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                    </g>

                    <!-- Fluttering red knitted scarf tail peeking out -->
                    <g class="cat-scarf-flutter">
                      <path
                        d="M78,94 C64,104 60,122 66,132 L82,126 C79,116 82,106 91,98 Z"
                        fill="#C84851"
                        stroke="#4A372E"
                        stroke-width="2.8"
                        stroke-linejoin="round"
                      />
                      <line x1="68" y1="132" x2="65" y2="139" stroke="#C84851" stroke-width="2.6" stroke-linecap="round" />
                      <line x1="74" y1="130" x2="72" y2="138" stroke="#C84851" stroke-width="2.6" stroke-linecap="round" />
                      <line x1="80" y1="127" x2="79" y2="135" stroke="#C84851" stroke-width="2.6" stroke-linecap="round" />
                    </g>

                    <!-- LEFT STUBBY KICKING LEG with cute pink toe beans -->
                    <g class="cat-leg-left">
                      <path
                        d="M90,74 C82,56 76,34 86,24 C95,16 112,22 114,38 C116,52 114,66 112,76 Z"
                        fill="url(#catFur)"
                        stroke="#4A372E"
                        stroke-width="3.2"
                        stroke-linejoin="round"
                      />
                      <!-- Fluffy red Santa cuff -->
                      <rect x="85" y="54" width="30" height="11" rx="5.5" fill="#C84851" stroke="#4A372E" stroke-width="2.4" transform="rotate(-10 100 59)" />
                      <!-- Pink Paw Pads -->
                      <ellipse cx="97" cy="37" rx="6" ry="5" fill="#F4A5AE" />
                      <circle cx="91" cy="29" r="2.6" fill="#F4A5AE" />
                      <circle cx="97" cy="26.5" r="2.6" fill="#F4A5AE" />
                      <circle cx="103" cy="29" r="2.6" fill="#F4A5AE" />
                    </g>

                    <!-- RIGHT STUBBY KICKING LEG with cute pink toe beans -->
                    <g class="cat-leg-right">
                      <path
                        d="M170,74 C178,56 184,34 174,24 C165,16 148,22 146,38 C144,52 146,66 148,76 Z"
                        fill="url(#catFur)"
                        stroke="#4A372E"
                        stroke-width="3.2"
                        stroke-linejoin="round"
                      />
                      <!-- Fluffy red Santa cuff -->
                      <rect x="145" y="54" width="30" height="11" rx="5.5" fill="#C84851" stroke="#4A372E" stroke-width="2.4" transform="rotate(10 160 59)" />
                      <!-- Pink Paw Pads -->
                      <ellipse cx="163" cy="37" rx="6" ry="5" fill="#F4A5AE" />
                      <circle cx="157" cy="29" r="2.6" fill="#F4A5AE" />
                      <circle cx="163" cy="26.5" r="2.6" fill="#F4A5AE" />
                      <circle cx="169" cy="29" r="2.6" fill="#F4A5AE" />
                    </g>

                    <!-- Plump Chubby Cat Bottom + Santa Suit Belt/Trim -->
                    <ellipse cx="130" cy="94" rx="52" ry="38" fill="url(#catFur)" stroke="#4A372E" stroke-width="3.4" />
                    <!-- Santa red coat hem tucked around waist (extended cleanly into chimney opening) -->
                    <path
                      d="M81,96 Q130,114 179,96 L176,136 Q130,146 84,136 Z"
                      fill="#C84851"
                      stroke="#4A372E"
                      stroke-width="3"
                    />
                    <!-- Fluffy white trim of Santa coat -->
                    <path
                      d="M80,96 Q93,88 105,96 Q118,88 130,96 Q142,88 155,96 Q167,88 180,96"
                      fill="none"
                      stroke="#FFFFFF"
                      stroke-width="7.5"
                      stroke-linecap="round"
                    />
                  </g>

                  <!-- CHIMNEY INTERIOR DARK OPENING -->
                  <ellipse cx="130" cy="116" rx="68" ry="12" fill="#462A2C" />

                  <!-- BRICK CHIMNEY BODY -->
                  <g id="chimney-body">
                    <!-- Main brick column -->
                    <rect x="64" y="122" width="132" height="114" rx="8" fill="url(#brickGrad)" stroke="#5A282D" stroke-width="3" />

                    <!-- Mortar brick lines -->
                    <g stroke="#EED9CE" stroke-width="2" opacity="0.55">
                      <line x1="66" y1="146" x2="194" y2="146" />
                      <line x1="66" y1="170" x2="194" y2="170" />
                      <line x1="66" y1="194" x2="194" y2="194" />
                      <line x1="66" y1="218" x2="194" y2="218" />

                      <line x1="106" y1="122" x2="106" y2="146" />
                      <line x1="154" y1="122" x2="154" y2="146" />

                      <line x1="86" y1="146" x2="86" y2="170" />
                      <line x1="130" y1="146" x2="130" y2="170" />
                      <line x1="174" y1="146" x2="174" y2="170" />

                      <line x1="106" y1="170" x2="106" y2="194" />
                      <line x1="154" y1="170" x2="154" y2="194" />

                      <line x1="86" y1="194" x2="86" y2="218" />
                      <line x1="130" y1="194" x2="130" y2="218" />
                      <line x1="174" y1="194" x2="174" y2="218" />
                    </g>

                    <!-- Chimney Top Lip -->
                    <rect x="52" y="108" width="156" height="22" rx="7" fill="#A93C43" stroke="#5A282D" stroke-width="3" />

                    <!-- Fluffy Cream Snow Cap Draped Over Rim -->
                    <path
                      d="M48,112 C48,104 62,102 74,106 C86,102 104,106 116,108 C130,104 148,105 162,108 C178,103 196,104 208,109 C214,112 214,124 206,126 C198,128 194,120 186,124 C178,128 172,136 164,132 C156,128 152,120 142,123 C131,126 125,134 116,128 C108,123 102,120 92,125 C82,130 76,135 68,129 C60,124 48,124 48,112 Z"
                      fill="#FFFDF9"
                      stroke="#D8E5DD"
                      stroke-width="2.2"
                    />

                    <!-- Pastel Pine Garland + Glowing Fairy Lights Across Chimney -->
                    <path d="M64,154 Q130,174 196,154" fill="none" stroke="#4D7860" stroke-width="4" stroke-linecap="round" />
                    <g fill="#8BB79E">
                      <ellipse cx="86" cy="161" rx="9" ry="4" transform="rotate(-18 86 161)" />
                      <ellipse cx="130" cy="166" rx="10" ry="4.2" />
                      <ellipse cx="174" cy="161" rx="9" ry="4" transform="rotate(18 174 161)" />
                    </g>
                    <g>
                      <circle cx="96" cy="164" r="5" fill="#FFE082" opacity="0.95" />
                      <circle cx="130" cy="169" r="5.5" fill="#FFF2B2" opacity="0.98" />
                      <circle cx="164" cy="164" r="5" fill="#FFE082" opacity="0.95" />
                    </g>
                  </g>

                  <!-- Soft moonlit snow mound at base -->
                  <ellipse cx="130" cy="236" rx="98" ry="10" fill="#2A4A5E" opacity="0.75" />
                </svg>
              </div>

              <!-- Rescued Cat Pop-Out Slot (Populated on Tap 5!) -->
              <div class="rescued-cat-wrap" id="rescued-cat-slot" style="display:none;"></div>
            </div>

            <!-- Live Speech Bubble -->
            <div class="chimney-speech" id="chimney-speech">
              <p class="chimney-speech-text" id="chimney-speech-text">
                "Huhu mắc kẹt rồi! Nhấn nhanh để kéo tớ ra với Anh Thư ơiii! 🥺"
              </p>
            </div>

            <!-- 5-Step Pull Progress Meter -->
            <div class="tug-meter" id="tug-meter" aria-label="Số lần kéo">
              <span class="tug-pip" data-pip="1">❄️</span>
              <span class="tug-pip" data-pip="2">❄️</span>
              <span class="tug-pip" data-pip="3">❄️</span>
              <span class="tug-pip" data-pip="4">❄️</span>
              <span class="tug-pip" data-pip="5">🎁</span>
            </div>

            <div id="tap-hint-wrap">
              <span class="tap-cta-pill" id="tap-cta-pill">👆 Chạm vào màn hình để kéo! (0/5)</span>
            </div>

            <!-- Completion Footer (Appears after Tap 5) -->
            <div id="rescue-complete-slot"></div>
          </div>
        </section>
      `;

      const cardEl = mountEl.querySelector('#chimney-card');
      const arenaEl = mountEl.querySelector('#chimney-arena');
      const svgWrap = mountEl.querySelector('#chimney-svg-wrap');
      const stuckCatGroup = mountEl.querySelector('#stuck-cat-group');
      const struggleMarks = mountEl.querySelector('#struggle-marks');
      const rescuedSlot = mountEl.querySelector('#rescued-cat-slot');
      const speechEl = mountEl.querySelector('#chimney-speech');
      const speechTextEl = mountEl.querySelector('#chimney-speech-text');
      const bannerEl = mountEl.querySelector('#emergency-banner');
      const descEl = mountEl.querySelector('#emergency-desc');
      const tapHintWrap = mountEl.querySelector('#tap-hint-wrap');
      const tapCtaPill = mountEl.querySelector('#tap-cta-pill');
      const completeSlot = mountEl.querySelector('#rescue-complete-slot');
      const pips = mountEl.querySelectorAll('.tug-pip');

      let taps = 0;
      let lastTapTime = 0;
      let rescued = false;

      function detachPullListener() {
        document.removeEventListener('click', handlePull);
      }

      const origCleanup = cleanup;
      cleanup = function () {
        detachPullListener();
        origCleanup();
      };

      function spawnFloatingWord(text, x, y, isBup) {
        const el = document.createElement('div');
        el.className = 'tap-floater' + (isBup ? ' is-bup' : '');
        el.textContent = text;
        el.style.left = x + 'px';
        el.style.top = y + 'px';
        document.body.appendChild(el);
        setTimeout(() => el.remove(), 820);
      }

      function handlePull(e) {
        if (rescued) return;
        // Ignore clicks on top bar controls if bubbling
        if (e.target.closest && e.target.closest('button, .top-bar')) return;

        const now = Date.now();
        if (now - lastTapTime < 140) return; // gentle anti-double-bounce guard
        lastTapTime = now;

        taps += 1;
        const arenaRect = arenaEl.getBoundingClientRect();
        const clickX = e.clientX || arenaRect.left + arenaRect.width / 2;
        const clickY = e.clientY || arenaRect.top + arenaRect.height * 0.42;

        // Fill meter pip
        const pip = pips[taps - 1];
        if (pip) {
          pip.classList.add('is-filled');
          pip.textContent = taps === 5 ? '🎉' : '⭐';
        }

        // Shake chimney with squash & stretch
        svgWrap.classList.remove('is-tugging');
        void svgWrap.offsetWidth;
        svgWrap.classList.add('is-tugging');

        // Update speech bubble with exact scripted dialogue
        speechEl.classList.remove('is-popping');
        void speechEl.offsetWidth;
        speechEl.classList.add('is-popping');
        speechTextEl.textContent = TUG_DIALOGUES[taps - 1];

        if (taps < 5) {
          SoundFX.playTug(taps);

          // Visibly pull the stuck cat upward inch-by-inch & kick faster (staying seated in rim until Tap 5)
          const liftY = 14 - taps * 6;
          stuckCatGroup.setAttribute('transform', `translate(0, ${liftY})`);
          const kickSpeed = Math.max(0.22, 0.55 - taps * 0.08) + 's';
          svgWrap.style.setProperty('--kick-speed', kickSpeed);

          // Snow puff bursting from chimney rim + comic popup word
          SnowFX.snowPuff(arenaRect.left + arenaRect.width / 2, arenaRect.top + arenaRect.height * 0.48, 12 + taps * 2);
          spawnFloatingWord(TUG_COMIC_WORDS[taps - 1], clickX, clickY, false);

          tapCtaPill.textContent = `👆 Kéo mạnh thêm đi Anh Thư! (${taps}/5)`;
        } else {
          // TAP 5: BỤP!! RESCUE CELEBRATION!!
          rescued = true;
          detachPullListener();
          SoundFX.playPopCelebration();

          cardEl.classList.remove('is-emergency');
          cardEl.classList.add('is-rescued');

          // Hide stuck legs & struggle marks as cat pops free!
          stuckCatGroup.style.display = 'none';
          struggleMarks.style.display = 'none';

          // Pop our joyful celebrating Santa Cat right out of the chimney!
          rescuedSlot.style.display = 'flex';
          rescuedSlot.innerHTML = `<img src="${CELEBRATE_STICKER}" alt="Bé mèo Noel thoát khỏi ống khói vui mừng!" />`;

          bannerEl.innerHTML = '<span>🎉</span><span>GIẢI CỨU THÀNH CÔNG ĐÊM NOEL!</span>';
          descEl.innerHTML =
            '<strong>Cứu tinh Anh Thư đỉnh quá đi!</strong> Nhờ 5 cú kéo siêu có tâm mà Bé Mèo Noel đã thoát khỏi ống khói an toàn rồi nè ✨';

          speechEl.classList.add('is-celebrate');
          tapHintWrap.style.display = 'none';

          spawnFloatingWord(TUG_COMIC_WORDS[4], arenaRect.left + arenaRect.width / 2, arenaRect.top + 60, true);

          // Full-screen snowflake & Christmas confetti explosion!
          SnowFX.celebrate(arenaRect.left + arenaRect.width / 2, arenaRect.top + arenaRect.height * 0.42);

          addTimer(() => {
            completeSlot.innerHTML = `
              <div class="rescue-complete-box">
                <p class="rescue-summary">
                  Bé Mèo Noel đang phủi tuyết và ôm hộp quà thắt nơ đỏ lấp lánh chạy tới chỗ Anh Thư đây! 🎁🎀
                </p>
                <div class="action-row">
                  <button type="button" class="btn btn-primary" id="btn-next-stage3">
                    <span>Nhận hộp quà Chặng 3 ngay! 🎁✨</span>
                  </button>
                  <button type="button" class="btn btn-soft" id="btn-replay-journey">
                    <span>🔁 Chơi lại từ Chặng 1</span>
                  </button>
                </div>
              </div>
            `;

            completeSlot.querySelector('#btn-next-stage3').addEventListener('click', (ev) => {
              ev.stopPropagation();
              SoundFX.playClick();
              ctx.goToStage(3);
            });

            completeSlot.querySelector('#btn-replay-journey').addEventListener('click', (ev) => {
              ev.stopPropagation();
              SoundFX.playClick();
              ctx.goToStage(1);
            });
          }, 560);
        }
      }

      // Allow tapping literally anywhere on the screen ("nhấn liên tục vào màn hình 5 cái")
      addTimer(() => {
        document.addEventListener('click', handlePull);
      }, 60);
    }

    showSleighProgress();

    return {
      cleanup: () => cleanup(),
    };
  }

  global.Stage2 = {
    render: renderStage2,
  };
})(window);
