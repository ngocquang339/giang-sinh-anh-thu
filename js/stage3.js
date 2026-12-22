/* ==========================================================================
   CHẶNG 3: MÀN "GIẰNG CO" NHẬN QUÀ NOEL (Ép nhận quà siêu cưng)
   - Hộp quà Giáng sinh thắt nơ đỏ lấp lánh
   - 3 nấc từ chối: phình nút Có -> teo nhỏ & chạy trốn -> đóng băng ép nhận
   - Bảng cam kết siêu dịu dàng -> [ 🤙 Đồng ý luôn, ngoéo tay! ] -> Bật mở quà sang Chặng 4
   ========================================================================== */
(function (global) {
  'use strict';

  const STICKERS = {
    tramangcau: 'assets/stickers/cat-tramangcau.png',
    celebrate: 'assets/stickers/cat-celebrate.png',
    inspector: 'assets/stickers/cat-inspector.png',
  };

  function getGiftBoxSvg(idSuffix) {
    return `
      <svg class="gift-box-svg" id="gift-box-svg-${idSuffix}" viewBox="0 0 180 180" aria-label="Hộp quà Giáng sinh thắt nơ đỏ lấp lánh">
        <defs>
          <linearGradient id="boxBody${idSuffix}" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#FFFDF8" />
            <stop offset="100%" stop-color="#F2E7D3" />
          </linearGradient>
          <linearGradient id="ribbonRed${idSuffix}" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#D4535C" />
            <stop offset="100%" stop-color="#A12E37" />
          </linearGradient>
          <linearGradient id="pineRibbon${idSuffix}" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#87B39B" />
            <stop offset="100%" stop-color="#A8CBB7" />
          </linearGradient>
        </defs>

        <!-- Twinkling golden fairy sparkles around the gift -->
        <g class="gift-sparkle-star" fill="#FFE082">
          <path d="M26,42 L29,34 L32,42 L40,45 L32,48 L29,56 L26,48 L18,45 Z" />
        </g>
        <g class="gift-sparkle-star delay-1" fill="#F4B942">
          <path d="M150,36 L152.5,29 L155,36 L162,38.5 L155,41 L152.5,48 L150,41 L143,38.5 Z" />
        </g>
        <g class="gift-sparkle-star delay-2" fill="#A8CBB7">
          <path d="M154,116 L156,110 L158,116 L164,118 L158,120 L156,126 L154,120 L148,118 Z" />
        </g>
        <circle cx="34" cy="122" r="3.2" fill="#FFE082" class="gift-sparkle-star delay-1" />

        <!-- Soft floor shadow -->
        <ellipse cx="90" cy="158" rx="58" ry="10" fill="#060D16" opacity="0.45" />

        <!-- Gift Box Base -->
        <g class="gift-base">
          <rect x="34" y="74" width="112" height="82" rx="12" fill="url(#boxBody${idSuffix})" stroke="#6B4D3E" stroke-width="3" />
          <!-- Subtle pastel pine polka dots on box paper -->
          <circle cx="52" cy="96" r="4" fill="#DCECE2" />
          <circle cx="62" cy="134" r="3.5" fill="#DCECE2" />
          <circle cx="126" cy="98" r="4" fill="#DCECE2" />
          <circle cx="122" cy="136" r="3.5" fill="#DCECE2" />
          <!-- Vertical crimson ribbon -->
          <rect x="78" y="74" width="24" height="82" fill="url(#ribbonRed${idSuffix})" stroke="#6B2229" stroke-width="2.4" />
          <!-- Delicate gold stitch along ribbon -->
          <line x1="83" y1="78" x2="83" y2="152" stroke="#FFE69E" stroke-width="1.2" stroke-dasharray="4 4" opacity="0.8" />
          <line x1="97" y1="78" x2="97" y2="152" stroke="#FFE69E" stroke-width="1.2" stroke-dasharray="4 4" opacity="0.8" />
        </g>

        <!-- Gift Box Lid + Big Red Ribbon Bow -->
        <g class="gift-lid">
          <!-- Lid body -->
          <rect x="26" y="54" width="128" height="27" rx="9" fill="#FFFDF9" stroke="#6B4D3E" stroke-width="3" />
          <!-- Pastel pine accent band along lid rim -->
          <rect x="28" y="72" width="124" height="7" rx="3" fill="url(#pineRibbon${idSuffix})" opacity="0.65" />
          <!-- Lid center ribbon -->
          <rect x="78" y="54" width="24" height="27" fill="url(#ribbonRed${idSuffix})" stroke="#6B2229" stroke-width="2.4" />

          <!-- Big Plush Red Bow Loops -->
          <path
            d="M88,54 C74,26 42,24 44,44 C46,56 70,56 88,54 Z"
            fill="#C94851"
            stroke="#6B2229"
            stroke-width="2.8"
            stroke-linejoin="round"
          />
          <path
            d="M92,54 C106,26 138,24 136,44 C134,56 110,56 92,54 Z"
            fill="#C94851"
            stroke="#6B2229"
            stroke-width="2.8"
            stroke-linejoin="round"
          />
          <!-- Inner bow highlights -->
          <path d="M78,48 C68,36 56,36 56,43" fill="none" stroke="#F49AA0" stroke-width="2.5" stroke-linecap="round" />
          <path d="M102,48 C112,36 124,36 124,43" fill="none" stroke="#F49AA0" stroke-width="2.5" stroke-linecap="round" />
          <!-- Trailing bow ribbons -->
          <path d="M84,56 L66,76 L76,76 L88,61 Z" fill="#B53841" stroke="#6B2229" stroke-width="2" />
          <path d="M96,56 L114,76 L104,76 L92,61 Z" fill="#B53841" stroke="#6B2229" stroke-width="2" />
          <!-- Bow Center Knot -->
          <rect x="81" y="45" width="18" height="15" rx="6" fill="#D85861" stroke="#6B2229" stroke-width="2.6" />
          <circle cx="87" cy="50" r="2.2" fill="#FFE8A3" opacity="0.85" />
        </g>
      </svg>
    `;
  }

  function renderStage3(mountEl, ctx) {
    let timers = [];

    function addTimer(fn, delay) {
      const id = setTimeout(fn, delay);
      timers.push(id);
      return id;
    }

    function cleanup() {
      timers.forEach((id) => clearTimeout(id));
      timers = [];
    }

    /* ----------------------------------------------------------------------
       PHASE 3A: MÀN "GIẰNG CO" NHẬN QUÀ NOEL
       ---------------------------------------------------------------------- */
    function showGiftOffer() {
      cleanup();
      ctx.setProgress(3, 'Chặng 3/5 • Giằng co nhận quà');

      mountEl.innerHTML = `
        <section class="stage-container" id="stage3-offer" aria-label="Hộp quà Giáng sinh gửi Anh Thư">
          <div class="gift-card">
            <div class="card-header-meta">
              <span class="chapter-badge" id="s3-badge">🎁 Quà Giáng sinh đã tới tận cửa</span>
            </div>

            <div class="gift-hero-stage" id="s3-visual-slot">
              <div class="gift-aura"></div>
              ${getGiftBoxSvg('offer')}
            </div>

            <div class="speech-box" id="s3-speech">
              <p class="speech-text" id="s3-speech-text">
                "Vượt qua trời lạnh và sự cố ống khói, hộp quà từ người bạn cực kỳ tâm lý của cậu đã tới nơi! <strong>Anh Thư</strong> có đồng ý nhận món quà Noel này không?"
              </p>
            </div>

            <div class="tug-arena" id="tug-arena">
              <button type="button" class="btn btn-primary btn-accept-gift" id="btn-accept-gift">
                <span>Có chứ, nhận liền! 🎁</span>
              </button>

              <button type="button" class="btn btn-refuse-gift" id="btn-refuse-gift">
                <span>Thôi ngại lắm, hông lấy đâu 🙈</span>
              </button>
            </div>

            <p class="refuse-counter-hint" id="s3-hint" aria-live="polite"></p>
          </div>
        </section>
      `;

      const visualSlot = mountEl.querySelector('#s3-visual-slot');
      const speechEl = mountEl.querySelector('#s3-speech');
      const speechTextEl = mountEl.querySelector('#s3-speech-text');
      const arenaEl = mountEl.querySelector('#tug-arena');
      const acceptBtn = mountEl.querySelector('#btn-accept-gift');
      const refuseBtn = mountEl.querySelector('#btn-refuse-gift');
      const hintEl = mountEl.querySelector('#s3-hint');

      let refuseStage = 0; // 0 = initial, 1 = Lần 1 (plead + big Yes), 2 = Lần 2 (tiny runaway), 3 = Lần 3 (frozen!)
      let chaseDodges = 0;
      let lastDodgeTime = 0;

      function spawnMiniFloater(text, x, y, icy) {
        const el = document.createElement('div');
        el.className = 'tap-floater';
        if (icy) {
          el.style.background = 'linear-gradient(135deg, #6EB4CF, #4C8FA8)';
          el.style.borderColor = '#DFF5FF';
        }
        el.textContent = text;
        el.style.left = x + 'px';
        el.style.top = y + 'px';
        document.body.appendChild(el);
        setTimeout(() => el.remove(), 800);
      }

      // Safely move the tiny runaway button inside the bottom half of the playground (never overlapping big Yes button on any phone width)
      function hopRefuseButton() {
        const arenaRect = arenaEl.getBoundingClientRect();
        const btnW = Math.max(132, refuseBtn.offsetWidth || 144);
        const btnH = Math.max(36, refuseBtn.offsetHeight || 38);

        const minX = 6;
        const maxX = Math.max(minX + 10, arenaRect.width - btnW - 6);
        const minY = Math.max(88, acceptBtn.offsetTop + acceptBtn.offsetHeight + 16);
        const maxY = Math.max(minY + 14, arenaRect.height - btnH - 6);

        const curLeft = parseFloat(refuseBtn.style.left) || 0;
        let nextX = minX + Math.random() * (maxX - minX);
        // Make sure it visibly jumps away from its previous X position
        if (Math.abs(nextX - curLeft) < (maxX - minX) * 0.38) {
          nextX = curLeft < (minX + maxX) / 2 ? maxX - Math.random() * 24 : minX + Math.random() * 24;
        }
        const nextY = minY + Math.random() * (maxY - minY);

        refuseBtn.style.left = Math.round(nextX) + 'px';
        refuseBtn.style.top = Math.round(nextY) + 'px';
      }

      function freezeRefuseButton() {
        refuseStage = 3;
        SoundFX.playFreeze();

        const rect = refuseBtn.getBoundingClientRect();
        SnowFX.sparkle(
          rect.left + rect.width / 2,
          rect.top + rect.height / 2,
          26,
          ['#CBEFFF', '#8FD0EA', '#FFFFFF', '#FFE082']
        );
        spawnMiniFloater('❄️ ĐÓNG BĂNG!', rect.left + rect.width / 2, rect.top, true);

        arenaEl.classList.remove('is-chasing');
        refuseBtn.classList.remove('is-tiny-runner');
        refuseBtn.classList.add('is-frozen');
        refuseBtn.style.left = '';
        refuseBtn.style.top = '';
        refuseBtn.innerHTML = '<span>❄️ Có (nhưng bấm bằng giọng hơi ngại)</span>';

        speechEl.classList.remove('is-tease');
        speechEl.classList.add('is-success');
        speechTextEl.innerHTML =
          '"Hết đường chạy rồi nha! Tuyết Bắc Cực vừa <strong>đóng băng</strong> nút từ chối luôn — giờ Anh Thư đành phải nhận quà thôi đó ❄️🤭"';
        hintEl.textContent = '❄️ Nút từ chối đã hóa băng 100% — chọn nút nào cũng là nhận quà nha!';
      }

      function handleDodgeAttempt(ev) {
        if (refuseStage !== 2) return;
        const now = Date.now();
        if (now - lastDodgeTime < 220) return;
        lastDodgeTime = now;

        chaseDodges += 1;

        // After 2 playful dodges, the 3rd attempt freezes the button (Lần 3)!
        if (chaseDodges >= 3) {
          freezeRefuseButton();
          return;
        }

        SoundFX.playDodge();
        const rect = refuseBtn.getBoundingClientRect();
        spawnMiniFloater(
          chaseDodges === 1 ? 'Hụt rùi! 😜' : 'Lêu lêu chạy tiếp! 💨',
          ev.clientX || rect.left + rect.width / 2,
          ev.clientY || rect.top,
          false
        );
        hopRefuseButton();
        hintEl.textContent =
          chaseDodges === 1
            ? '🤭 Nút "Hông lấy" chạy trốn mất tiêu rồi, đuổi thử xem!'
            : '❄️ Trời lạnh quá, nút đó sắp bị đóng băng tới nơi rồi kìa...';
      }

      // Desktop hover makes the tiny button run away playfully!
      refuseBtn.addEventListener('mouseenter', (ev) => {
        if (refuseStage === 2) {
          handleDodgeAttempt(ev);
        }
      });

      // Click / Tap on Refuse Button
      refuseBtn.addEventListener('click', (ev) => {
        ev.stopPropagation();

        // Lần 3 already frozen -> clicking it accepts the gift!
        if (refuseStage === 3) {
          SoundFX.playSuccess();
          const rect = refuseBtn.getBoundingClientRect();
          SnowFX.sparkle(rect.left + rect.width / 2, rect.top + rect.height / 2, 24);
          showPromiseContract(true);
          return;
        }

        // Lần 1: Nút "Có" phình to ra + dòng chữ năn nỉ
        if (refuseStage === 0) {
          refuseStage = 1;
          SoundFX.playPlead();

          acceptBtn.classList.add('is-grown-1');
          speechEl.classList.add('is-tease');
          speechTextEl.innerHTML =
            '"Thui mòo, tuyết rơi ngoài cửa lạnh run hết cả tay rồi nè, nhận đi cho ấm lòng 🥺"';

          // Gentle shiver on gift box
          const giftSvg = visualSlot.querySelector('.gift-box-svg');
          if (giftSvg) {
            giftSvg.classList.remove('screen-shake');
            void giftSvg.offsetWidth;
            giftSvg.classList.add('screen-shake');
          }

          const rect = refuseBtn.getBoundingClientRect();
          SnowFX.snowPuff(rect.left + rect.width / 2, rect.top, 12);
          hintEl.textContent = '🥺 Hộp quà run lẩy bẩy ngoài trời tuyết luôn rồi nè...';
          return;
        }

        // Lần 2: Nút "Hông lấy" teo nhỏ xíu & nhảy chạy trốn + Bé mèo ôm Trà Mãng Cầu dỗi yêu!
        if (refuseStage === 1) {
          refuseStage = 2;
          SoundFX.playDodge();

          acceptBtn.classList.remove('is-grown-1');
          acceptBtn.classList.add('is-grown-2');

          // Swap hero briefly to cheeky Trà Mãng Cầu cat threatening to drink soursop tea alone!
          visualSlot.innerHTML = `
            <div class="gift-aura"></div>
            <img
              src="${STICKERS.tramangcau}"
              alt="Bé mèo Noel dỗi ôm ly Trà Mãng Cầu"
              class="gift-cat-img sticker-pop"
            />
          `;

          speechEl.classList.add('is-tease');
          speechTextEl.innerHTML =
            '"Ơ kìa, không nhận là tớ dỗi, ôm quà đi uống <span class="highlight-pine">trà mãng cầu</span> một mình đó nha!"';

          arenaEl.classList.add('is-chasing');
          refuseBtn.classList.add('is-tiny-runner');
          refuseBtn.innerHTML = '<span>Hông lấy 🙈</span>';

          requestAnimationFrame(() => {
            hopRefuseButton();
          });

          hintEl.textContent = '💨 Ơ kìa, nút "Hông lấy" teo nhỏ xíu rồi bỏ chạy luôn!';
          return;
        }

        // Lần 2 active (mobile tap / fast click catching the tiny runner)
        if (refuseStage === 2) {
          handleDodgeAttempt(ev);
        }
      });

      // Clicking main "Có chứ, nhận liền! 🎁"
      acceptBtn.addEventListener('click', (ev) => {
        SoundFX.playSuccess();
        const rect = ev.currentTarget.getBoundingClientRect();
        SnowFX.sparkle(rect.left + rect.width / 2, rect.top + rect.height / 2, 26);
        showPromiseContract(false);
      });
    }

    /* ----------------------------------------------------------------------
       PHASE 3B: BẢNG CAM KẾT SIÊU DỊU DÀNG ("ĐỒNG Ý LUÔN, NGOÉO TAY!")
       ---------------------------------------------------------------------- */
    function showPromiseContract(wasShyFrozen) {
      cleanup();
      ctx.setProgress(3, 'Chặng 3/5 • Ngoéo tay cam kết');

      mountEl.innerHTML = `
        <section class="stage-container" id="stage3-contract" aria-label="Bảng cam kết mùa Noel">
          <div class="contract-card">
            <div class="card-header-meta">
              <span class="chapter-badge is-alert">🤙 Điều khoản mở khóa hộp quà</span>
            </div>

            <div class="gift-hero-stage" id="contract-visual">
              <div class="gift-aura"></div>
              <img
                src="${wasShyFrozen ? STICKERS.celebrate : STICKERS.inspector}"
                alt="Bé mèo Noel đưa tay ngoéo tay cam kết"
                class="gift-cat-img sticker-bob"
              />
            </div>

            <div class="contract-clause-box">
              <p class="contract-clause-text">
                "Khoan đã! Để mở khóa hộp quà, <strong>Anh Thư</strong> phải đồng ý một điều khoản nhỏ cho mùa Noel này nhé: Dù trời có lạnh hay có ngày nào mệt mỏi, ấm ức thì cũng không được chịu đựng một mình, phải <strong>nhắn tin mè nheo</strong> để tớ dỗ dành đấy!"
              </p>
              <div class="contract-signature-row">
                <span>🎄 Hiệu lực: Suốt mùa đông này &amp; cả những mùa sau</span>
              </div>
            </div>

            <button type="button" class="btn btn-primary" id="btn-pinky-promise">
              <span>🤙 Đồng ý luôn, ngoéo tay!</span>
            </button>
          </div>
        </section>
      `;

      const promiseBtn = mountEl.querySelector('#btn-pinky-promise');
      let agreed = false;

      promiseBtn.addEventListener('click', (ev) => {
        if (agreed) return;
        agreed = true;

        SoundFX.playPinkyPromise();
        const rect = ev.currentTarget.getBoundingClientRect();
        SnowFX.sparkle(
          rect.left + rect.width / 2,
          rect.top + rect.height / 2,
          34,
          ['#FFE082', '#F4B942', '#D4535C', '#A8CBB7', '#FFFFFF']
        );

        promiseBtn.disabled = true;
        promiseBtn.innerHTML = '<span>✨ Đã ngoéo tay thành công! Đang mở hộp quà...</span>';

        addTimer(() => {
          showGiftUnboxingBeat();
        }, 780);
      });
    }

    /* ----------------------------------------------------------------------
       PHASE 3C: HỘP QUÀ BẬT MỞ CHUYỂN MƯỢT SANG CHẶNG 4
       ---------------------------------------------------------------------- */
    function showGiftUnboxingBeat() {
      cleanup();
      mountEl.innerHTML = `
        <section class="stage-container" aria-label="Hộp quà đang bật mở">
          <div class="gift-card">
            <div class="card-header-meta">
              <span class="chapter-badge">✨ Hộp quà đang bật mở...</span>
            </div>

            <div class="gift-hero-stage">
              <div class="gift-aura"></div>
              ${getGiftBoxSvg('unbox')}
            </div>

            <div class="speech-box is-success">
              <p class="speech-text">
                "Ngoéo tay xong rồi! Bây giờ cùng mở hộp quà xem điều bất ngờ nhỏ xinh bên trong nhé 🎄✨"
              </p>
            </div>
          </div>
        </section>
      `;

      const boxSvg = mountEl.querySelector('#gift-box-svg-unbox');

      addTimer(() => {
        SoundFX.playGiftOpen();
        if (boxSvg) boxSvg.classList.add('is-opening');

        const rect = boxSvg ? boxSvg.getBoundingClientRect() : { left: window.innerWidth / 2, top: window.innerHeight / 2, width: 0, height: 0 };
        SnowFX.sparkle(
          rect.left + rect.width / 2,
          rect.top + rect.height * 0.4,
          36,
          ['#FFE082', '#A8CBB7', '#87B39B', '#D85861', '#FFFFFF']
        );
      }, 260);

      addTimer(() => {
        ctx.goToStage(4);
      }, 1150);
    }

    showGiftOffer();

    return {
      cleanup,
    };
  }

  global.Stage3 = {
    render: renderStage3,
  };
})(window);
