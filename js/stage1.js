/* ==========================================================================
   CHẶNG 1: THƯ HỎA TỐC TỪ BẮC CỰC & "KIỂM DUYỆT BÉ NGOAN"
   ========================================================================== */
(function (global) {
  'use strict';

  const STICKERS = {
    inspector: 'assets/stickers/cat-inspector.png',
    alarm: 'assets/stickers/cat-alarm.png',
    shake: 'assets/stickers/cat-shake.png',
    tramangcau: 'assets/stickers/cat-tramangcau.png',
    celebrate: 'assets/stickers/cat-celebrate.png',
  };

  // Preload sticker images gently so transitions feel instantaneous
  Object.values(STICKERS).forEach((src) => {
    const img = new Image();
    img.src = src;
  });

  function renderStage1(mountEl, ctx) {
    let dispatchTimer = null;

    function clearTimers() {
      if (dispatchTimer) {
        clearTimeout(dispatchTimer);
        dispatchTimer = null;
      }
    }

    /* ----------------------------------------------------------------------
       SCREEN 1A: PHONG BÌ GIÁNG SINH ĐÓNG DẤU SÁP ĐỎ
       ---------------------------------------------------------------------- */
    function showEnvelope() {
      clearTimers();
      ctx.setProgress(1, 'Chặng 1/5 • Thư Bắc Cực');

      mountEl.innerHTML = `
        <section class="stage-container envelope-scene" aria-label="Bưu kiện hỏa tốc từ Bắc Cực">
          <div class="envelope-sparkle-note">
            <span>✨</span>
            <span>Có một bưu kiện đặc biệt đang rung rinh nè...</span>
          </div>

          <div class="envelope-wrapper" id="envelope-trigger" role="button" tabindex="0" aria-label="Mở phong bì Giáng sinh">
            <div class="envelope-card">
              <div class="envelope-inner">
                <!-- Vintage North Pole postmark & stamp -->
                <div class="postmark-lines" aria-hidden="true">
                  <span class="postmark-circle">EXPRESS • BẮC CỰC</span>
                </div>

                <div class="postage-stamp" aria-hidden="true">
                  <span class="stamp-icon">❄️</span>
                  <span class="stamp-meta">25 DEC</span>
                </div>

                <!-- 3D Envelope Flap -->
                <div class="envelope-flap-zone" aria-hidden="true">
                  <svg class="envelope-flap-svg" viewBox="0 0 420 126" preserveAspectRatio="none">
                    <defs>
                      <linearGradient id="flapGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stop-color="#223A4F" />
                        <stop offset="100%" stop-color="#152636" />
                      </linearGradient>
                    </defs>
                    <path d="M 0,0 L 420,0 L 210,118 Z" fill="url(#flapGrad)" stroke="rgba(158, 197, 174, 0.35)" stroke-width="2" />
                    <path d="M 14,6 L 210,110 L 406,6" fill="none" stroke="#FFE082" stroke-width="1.4" stroke-dasharray="5 5" opacity="0.52" />
                  </svg>
                </div>

                <!-- Embossed Red Wax Seal -->
                <button type="button" class="wax-seal-btn" id="wax-seal-btn" aria-label="Bóc dấu sáp đỏ">
                  <span class="wax-seal-emblem">🐾</span>
                </button>

                <!-- Envelope Copy -->
                <div class="envelope-badge">
                  <span>❄️</span>
                  <span>BƯU KIỆN HỎA TỐC TỪ BẮC CỰC</span>
                </div>

                <div class="envelope-recipient-box">
                  <div class="recipient-prefix">Người nhận:</div>
                  <h1 class="recipient-name">Anh Thư</h1>
                  <div class="recipient-title">(Chức danh: Bạn thân siêu đáng yêu)</div>
                </div>

                <button type="button" class="btn btn-primary" id="btn-open-envelope">
                  <span>Mở phong bì ngay! ✉️</span>
                </button>
                <p class="envelope-hint">Nhấn vào dấu sáp đỏ hoặc nút bên trên để bóc thư</p>
              </div>
            </div>
          </div>
        </section>
      `;

      const wrapper = mountEl.querySelector('#envelope-trigger');
      const openBtn = mountEl.querySelector('#btn-open-envelope');
      const sealBtn = mountEl.querySelector('#wax-seal-btn');
      let opened = false;

      function triggerOpen(e) {
        if (opened) return;
        opened = true;
        if (e) e.stopPropagation();

        SoundFX.playEnvelopeOpen();

        // Sparkle burst centered on the wax seal
        const sealRect = sealBtn.getBoundingClientRect();
        SnowFX.sparkle(
          sealRect.left + sealRect.width / 2,
          sealRect.top + sealRect.height / 2,
          26,
          ['#FFE082', '#F2B84B', '#C94A53', '#A8CBB7', '#FFFFFF']
        );

        wrapper.classList.add('is-opening');

        dispatchTimer = setTimeout(() => {
          showQuestion1();
        }, 640);
      }

      openBtn.addEventListener('click', triggerOpen);
      sealBtn.addEventListener('click', triggerOpen);
      wrapper.addEventListener('click', triggerOpen);
      wrapper.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          triggerOpen(e);
        }
      });
    }

    /* ----------------------------------------------------------------------
       SCREEN 1B: CÂU HỎI 1 — KIỂM DUYỆT BÉ NGOAN
       ---------------------------------------------------------------------- */
    function showQuestion1() {
      clearTimers();
      ctx.setProgress(1, 'Chặng 1/5 • Kiểm duyệt Bé Ngoan');

      mountEl.innerHTML = `
        <section class="stage-container" id="q1-stage" aria-label="Câu hỏi 1 kiểm duyệt Bé Ngoan">
          <div class="clipboard-card">
            <div class="clipboard-clamp" aria-hidden="true"></div>

            <div class="card-header-meta">
              <div class="card-sirens" id="q1-sirens" role="alert">
                <span>🚨</span>
                <span>CẢNH BÁO NÓI XẠO • BÍP BÍP!</span>
                <span>🚨</span>
              </div>
              <span class="chapter-badge" id="q1-badge">📋 Kiểm duyệt Bé Ngoan • Câu 1/2</span>
            </div>

            <div class="mascot-stage">
              <div class="mascot-halo" id="q1-halo"></div>
              <img
                src="${STICKERS.inspector}"
                alt="Bé mèo Noel cầm bảng kiểm tra"
                class="mascot-img sticker-bob"
                id="q1-mascot"
              />
            </div>

            <div class="speech-box" id="q1-speech">
              <p class="speech-text" id="q1-speech-text">
                "Khoan đã! Ông già Noel chỉ phát quà cho <strong>'Bé Ngoan'</strong> thôi. Khai thật đi, năm nay <strong>Anh Thư</strong> có hay nhõng nhẽo không?"
              </p>
            </div>

            <div id="q1-stamp-slot"></div>

            <div class="choice-stack" id="q1-choices">
              <button type="button" class="btn btn-choice" id="btn-q1-angel">
                <span class="choice-emoji">😇</span>
                <span class="choice-text">Không hề, tớ ngoan lắm luôn</span>
              </button>
              <button type="button" class="btn btn-choice" id="btn-q1-shy">
                <span class="choice-emoji">🥺</span>
                <span class="choice-text">Có xíu xiu à...</span>
              </button>
            </div>

            <div class="feedback-footer" id="q1-footer"></div>
          </div>
        </section>
      `;

      const stageBox = mountEl.querySelector('#q1-stage');
      const sirensEl = mountEl.querySelector('#q1-sirens');
      const badgeEl = mountEl.querySelector('#q1-badge');
      const haloEl = mountEl.querySelector('#q1-halo');
      const mascotEl = mountEl.querySelector('#q1-mascot');
      const speechEl = mountEl.querySelector('#q1-speech');
      const speechTextEl = mountEl.querySelector('#q1-speech-text');
      const stampSlot = mountEl.querySelector('#q1-stamp-slot');
      const choicesEl = mountEl.querySelector('#q1-choices');
      const footerEl = mountEl.querySelector('#q1-footer');
      const sirenOverlay = document.getElementById('siren-overlay');

      let answered = false;

      // Option 1: "Không hề, tớ ngoan lắm luôn" -> Lie detector alarm gag!
      mountEl.querySelector('#btn-q1-angel').addEventListener('click', () => {
        if (answered) return;
        answered = true;

        SoundFX.playAlarm();
        choicesEl.style.display = 'none';

        // Screen shake + flashing red siren overlay
        stageBox.classList.remove('screen-shake');
        void stageBox.offsetWidth;
        stageBox.classList.add('screen-shake');

        if (sirenOverlay) {
          sirenOverlay.classList.remove('is-flashing');
          void sirenOverlay.offsetWidth;
          sirenOverlay.classList.add('is-flashing');
        }

        badgeEl.style.display = 'none';
        sirensEl.classList.add('is-active');
        haloEl.classList.add('is-alarm');

        mascotEl.src = STICKERS.alarm;
        mascotEl.alt = 'Bé mèo Noel bấm còi báo động đỏ';
        mascotEl.className = 'mascot-img sticker-alarm';

        speechEl.classList.add('is-alarm');
        speechTextEl.innerHTML =
          '"<strong>Bíp bíp! Máy phát hiện nói xạo báo động đỏ!</strong> Nhưng mà thôi, hội đồng Bắc Cực quyết định: Nhõng nhẽo dễ thương như cậu vẫn được đặc cách vào danh sách <span class="highlight-pine">Bé Ngoan VIP</span> nhé!"';

        setTimeout(() => {
          SoundFX.playStamp();
          stampSlot.innerHTML = `
            <div class="vip-stamp-wrap">
              <span class="vip-stamp">★ ĐẶC CÁCH BÉ NGOAN VIP ★</span>
            </div>
          `;
          footerEl.innerHTML = `
            <button type="button" class="btn btn-pine" id="btn-to-q2">
              <span>Hihi nhận danh hiệu VIP, đi tiếp thôi! ➜</span>
            </button>
          `;
          footerEl.querySelector('#btn-to-q2').addEventListener('click', () => {
            if (sirenOverlay) sirenOverlay.classList.remove('is-flashing');
            SoundFX.playClick();
            showQuestion2();
          });
        }, 520);
      });

      // Option 2: "Có xíu xiu à..." -> Sweet instant approval!
      mountEl.querySelector('#btn-q1-shy').addEventListener('click', (e) => {
        if (answered) return;
        answered = true;

        SoundFX.playSuccess();
        choicesEl.style.display = 'none';

        const rect = e.currentTarget.getBoundingClientRect();
        SnowFX.sparkle(rect.left + rect.width / 2, rect.top, 22);

        mascotEl.src = STICKERS.celebrate;
        mascotEl.alt = 'Bé mèo Noel vui vẻ khen ngợi';
        mascotEl.className = 'mascot-img sticker-happy';

        speechEl.classList.add('is-success');
        speechTextEl.innerHTML =
          '"Òa, khai báo trung thực 100 điểm luôn! Hội đồng Bắc Cực thấy nhõng nhẽo xíu xiu vậy siêu dễ thương — chính thức duyệt Anh Thư vào danh sách <span class="highlight-pine">Bé Ngoan VIP</span> nhé! 🌟"';

        setTimeout(() => {
          SoundFX.playStamp();
          stampSlot.innerHTML = `
            <div class="vip-stamp-wrap">
              <span class="vip-stamp">✓ BÉ NGOAN VIP CHÍNH HIỆU</span>
            </div>
          `;
          footerEl.innerHTML = `
            <button type="button" class="btn btn-pine" id="btn-to-q2">
              <span>Tiếp tục nhập mật mã mở quà! ➜</span>
            </button>
          `;
          footerEl.querySelector('#btn-to-q2').addEventListener('click', () => {
            SoundFX.playClick();
            showQuestion2();
          });
        }, 360);
      });
    }

    /* ----------------------------------------------------------------------
       SCREEN 1C: CÂU HỎI 2 — MẬT MÃ MỞ KHOANG CHỨA QUÀ (TRÀ MÃNG CẦU)
       ---------------------------------------------------------------------- */
    function showQuestion2() {
      clearTimers();
      ctx.setProgress(1, 'Chặng 1/5 • Mật mã Bắc Cực');

      mountEl.innerHTML = `
        <section class="stage-container" id="q2-stage" aria-label="Câu hỏi 2 mật mã Bắc Cực">
          <div class="clipboard-card">
            <div class="clipboard-clamp" aria-hidden="true"></div>

            <div class="card-header-meta">
              <span class="chapter-badge" id="q2-badge">🔐 Mật mã khoang quà • Câu 2/2</span>
            </div>

            <div class="mascot-stage">
              <div class="mascot-halo" id="q2-halo"></div>
              <img
                src="${STICKERS.inspector}"
                alt="Bé mèo Noel kiểm tra mật mã"
                class="mascot-img sticker-bob"
                id="q2-mascot"
              />
            </div>

            <div class="speech-box" id="q2-speech">
              <p class="speech-text" id="q2-speech-text">
                "Mật mã cuối cùng để mở khoang chứa quà: Trời Giáng sinh lạnh thế này, món nước <strong>'chân ái'</strong> của Anh Thư là gì?"
              </p>
            </div>

            <div class="choice-stack" id="q2-choices">
              <button type="button" class="btn btn-choice" data-drink="cacao">
                <span class="choice-emoji">☕</span>
                <span class="choice-text">Cacao nóng</span>
              </button>
              <button type="button" class="btn btn-choice" data-drink="ginger">
                <span class="choice-emoji">🍵</span>
                <span class="choice-text">Trà gừng ấm</span>
              </button>
              <button type="button" class="btn btn-choice" data-drink="soursop">
                <span class="choice-emoji">🧋</span>
                <span class="choice-text">Trà Mãng Cầu (bất chấp trời lạnh!)</span>
              </button>
            </div>

            <div class="feedback-footer" id="q2-footer"></div>
          </div>
        </section>
      `;

      const mascotEl = mountEl.querySelector('#q2-mascot');
      const speechEl = mountEl.querySelector('#q2-speech');
      const speechTextEl = mountEl.querySelector('#q2-speech-text');
      const choicesEl = mountEl.querySelector('#q2-choices');
      const footerEl = mountEl.querySelector('#q2-footer');
      const soursopBtn = mountEl.querySelector('[data-drink="soursop"]');
      let unlocked = false;

      choicesEl.querySelectorAll('.btn-choice').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          if (unlocked) return;
          const drink = btn.getAttribute('data-drink');

          if (drink === 'cacao' || drink === 'ginger') {
            SoundFX.playWrong();

            // Re-trigger button shake + mark playfully crossed out
            btn.classList.remove('is-wrong');
            void btn.offsetWidth;
            btn.classList.add('is-wrong');

            // Santa Cat shakes head playfully
            mascotEl.src = STICKERS.shake;
            mascotEl.alt = 'Bé mèo Noel lắc đầu phản đối';
            mascotEl.className = 'mascot-img';
            void mascotEl.offsetWidth;
            mascotEl.className = 'mascot-img sticker-headshake';

            speechEl.classList.remove('is-success');
            speechEl.classList.add('is-tease');
            speechTextEl.innerHTML =
              '"<strong>Sai bét!</strong> Đừng có giả bộ sống healthy nha, Anh Thư hàng real thì trời 10 độ vẫn phải là <span class="highlight-pine">Trà Mãng Cầu</span> mới chịu cơ! Chọn lại đi!"';

            // Gently spotlight the true soursop tea choice
            soursopBtn.classList.add('is-hinted');
          } else if (drink === 'soursop') {
            unlocked = true;
            SoundFX.playSuccess();

            const rect = e.currentTarget.getBoundingClientRect();
            SnowFX.sparkle(
              rect.left + rect.width / 2,
              rect.top + rect.height / 2,
              32,
              ['#88B49B', '#A8CBB7', '#FFE082', '#FFFFFF', '#D85760']
            );

            // Disable other choices and highlight Trà Mãng Cầu
            choicesEl.querySelectorAll('.btn-choice').forEach((b) => {
              b.disabled = true;
              if (b !== soursopBtn) b.style.opacity = '0.45';
            });
            soursopBtn.classList.remove('is-hinted');
            soursopBtn.classList.add('is-correct');

            mascotEl.src = STICKERS.tramangcau;
            mascotEl.alt = 'Bé mèo Noel ôm ly Trà Mãng Cầu vui sướng';
            mascotEl.className = 'mascot-img sticker-happy';

            speechEl.classList.remove('is-tease');
            speechEl.classList.add('is-success');
            speechTextEl.innerHTML =
              '"<strong>Đúng chuẩn Anh Thư hàng real 100%!</strong> 🧋✨ Mật mã hợp lệ — mở khoang chứa quà và phóng xe tuần lộc giao hỏa tốc ngay đây!"';

            footerEl.innerHTML = `
              <p class="auto-dispatch-note">🛷 Đang gọi xe tuần lộc Bắc Cực...</p>
              <button type="button" class="btn btn-primary" id="btn-launch-sleigh">
                <span>Phóng xe tuần lộc ngay! 🛷✨</span>
              </button>
            `;

            const goStage2 = () => {
              clearTimers();
              SoundFX.playClick();
              ctx.goToStage(2);
            };

            footerEl.querySelector('#btn-launch-sleigh').addEventListener('click', goStage2);

            // Smooth automatic handoff into Stage 2 sleigh progress bar after celebrating
            dispatchTimer = setTimeout(goStage2, 2300);
          }
        });
      });
    }

    // Start at Envelope
    showEnvelope();

    return {
      cleanup: clearTimers,
    };
  }

  global.Stage1 = {
    render: renderStage1,
  };
})(window);
