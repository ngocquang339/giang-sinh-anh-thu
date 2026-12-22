/* ==========================================================================
   CHẶNG 4: MINI-GAME "TỰ TAY TRANG TRÍ CÂY THÔNG DỊU DÀNG"
   - Hộp quà bật mở, bên trong mọc lên cây thông Noel mini chưa có đồ trang trí
   - 4 món đồ bay lên treo vào cây thông kèm lời nhắn dịu dàng:
     🧣 Chiếc khăn choàng ấm
     ⭐ Ngôi sao lấp lánh
     🧋 Ly Trà Mãng Cầu Mini
     🔔 Chiếc chuông nhỏ
   - Đủ 4/4 món -> [ ✨ Thắp sáng cây thông! ] -> Đèn dây bừng sáng ấm áp +
     Nhạc nền Giáng sinh Music Box/Piano êm dịu + Thiệp Noel từ từ mở ra!
   ========================================================================== */
(function (global) {
  'use strict';

  const ORNAMENTS = [
    {
      id: 'scarf',
      icon: '🧣',
      name: 'Chiếc khăn choàng ấm',
      targetSlotId: 'slot-scarf',
      treeElId: 'tree-orn-scarf',
      message:
        'Treo lên để chúc cậu mùa đông này luôn ấm áp, không bao giờ bị cảm lạnh hay tủi thân nha.',
    },
    {
      id: 'star',
      icon: '⭐',
      name: 'Ngôi sao lấp lánh',
      targetSlotId: 'slot-star',
      treeElId: 'tree-orn-star',
      message:
        'Nhắc cho cậu nhớ là cậu đã cố gắng rất nhiều rồi, cứ thong thả thôi, cậu vốn dĩ đã rất đáng yêu rồi mà.',
    },
    {
      id: 'tea',
      icon: '🧋',
      name: 'Ly Trà Mãng Cầu Mini',
      targetSlotId: 'slot-tea',
      treeElId: 'tree-orn-tea',
      message:
        'Cây thông nhà người ta treo kẹo gậy, cây thông của Anh Thư là phải có trà mãng cầu mới đúng bài!',
    },
    {
      id: 'bell',
      icon: '🔔',
      name: 'Chiếc chuông nhỏ',
      targetSlotId: 'slot-bell',
      treeElId: 'tree-orn-bell',
      message:
        'Bất cứ khi nào cần người nghe cậu nhõng nhẽo, cứ rung chuông là bạn thân có mặt liền, trực chiến 24/7.',
    },
  ];

  function renderStage4(mountEl, ctx) {
    let timers = [];
    const placedIds = new Set();
    let isLit = false;

    function addTimer(fn, delay) {
      const id = setTimeout(fn, delay);
      timers.push(id);
      return id;
    }

    function cleanup() {
      timers.forEach((id) => clearTimeout(id));
      timers = [];
      // Stop music box only if leaving to an earlier stage (1..3);
      // if moving forward into Stage 5 later, Stage 5 will keep the music flowing!
    }

    ctx.setProgress(4, 'Chặng 4/5 • Trang trí cây thông');

    mountEl.innerHTML = `
      <section class="stage-container" id="stage4-tree" aria-label="Tự tay trang trí cây thông Giáng sinh">
        <div class="tree-card" id="tree-card">
          <div class="card-header-meta">
            <span class="chapter-badge" id="s4-badge">🎄 Cây thông Giáng sinh của Anh Thư (0/4)</span>
          </div>

          <p class="tree-intro-text" id="s4-intro">
            Trước khi mở thiệp, Anh Thư hãy bấm vào <strong>4 món đồ bên dưới</strong> để tự tay trang trí cho cây thông Giáng sinh của riêng cậu nha:
          </p>

          <!-- Mini Christmas Tree Sprouting From Opened Gift Box -->
          <div class="tree-stage-box" id="tree-stage-box">
            <div class="tree-twilight-glow" aria-hidden="true"></div>
            <div id="music-badge-slot"></div>

            <svg class="mini-tree-svg" id="mini-tree-svg" viewBox="0 0 260 280" aria-label="Cây thông Noel mini mọc lên từ hộp quà">
              <defs>
                <radialGradient id="treeLightHalo" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stop-color="#FFFDF0" stop-opacity="1" />
                  <stop offset="45%" stop-color="#FFE082" stop-opacity="0.9" />
                  <stop offset="100%" stop-color="#F2B84B" stop-opacity="0" />
                </radialGradient>
                <radialGradient id="topStarGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stop-color="#FFFBE0" stop-opacity="1" />
                  <stop offset="50%" stop-color="#FFD966" stop-opacity="0.72" />
                  <stop offset="100%" stop-color="#F2B84B" stop-opacity="0" />
                </radialGradient>
                <linearGradient id="pineTier1" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#96C2A8" />
                  <stop offset="100%" stop-color="#6B9C80" />
                </linearGradient>
                <linearGradient id="pineTier2" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#84B398" />
                  <stop offset="100%" stop-color="#588B6E" />
                </linearGradient>
                <linearGradient id="pineTier3" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#76A78B" />
                  <stop offset="100%" stop-color="#4A7A5F" />
                </linearGradient>
              </defs>

              <!-- Tiny starry dots visible softly when lit -->
              <g class="tree-star-rays" fill="#FFF4C2">
                <circle cx="34" cy="48" r="2.2" />
                <circle cx="222" cy="58" r="2.5" />
                <circle cx="46" cy="128" r="1.8" />
                <circle cx="226" cy="142" r="2" />
                <circle cx="196" cy="30" r="1.8" />
                <circle cx="64" cy="28" r="2" />
              </g>

              <!-- OPENED GIFT BOX BASE (from which the tree sprouted!) -->
              <g id="opened-gift-pot">
                <ellipse cx="130" cy="264" rx="56" ry="8" fill="#060E16" opacity="0.48" />
                <!-- Open side lid flaps peeking left & right -->
                <path d="M84,218 L66,204 L76,226 Z" fill="#F2E7D3" stroke="#6B4D3E" stroke-width="2.2" stroke-linejoin="round" />
                <path d="M176,218 L194,204 L184,226 Z" fill="#F2E7D3" stroke="#6B4D3E" stroke-width="2.2" stroke-linejoin="round" />
                <!-- Cream gift box planter -->
                <rect x="86" y="216" width="88" height="46" rx="8" fill="#FFFDF8" stroke="#6B4D3E" stroke-width="2.6" />
                <!-- Berry red center ribbon -->
                <rect x="120" y="216" width="20" height="46" fill="#C2464E" stroke="#6B2229" stroke-width="2" />
                <!-- Cute mini bow on gift box -->
                <circle cx="130" cy="238" r="5.5" fill="#D85861" stroke="#6B2229" stroke-width="1.8" />
                <!-- Soft snow cushion inside box -->
                <ellipse cx="130" cy="216" rx="42" ry="7" fill="#EEF6F1" stroke="#6B4D3E" stroke-width="2" />
              </g>

              <!-- TREE TRUNK -->
              <rect x="120" y="198" width="20" height="22" rx="4" fill="#8C5D43" stroke="#543626" stroke-width="2.2" />

              <!-- 3 LUSH PASTEL PINE TIERS WITH SNOW FROSTING -->
              <g id="pine-foliage">
                <!-- Bottom Tier -->
                <path
                  d="M130,118 L52,202 Q84,212 106,200 Q130,214 154,200 Q176,212 208,202 Z"
                  fill="url(#pineTier3)"
                  stroke="#3B614C"
                  stroke-width="2.8"
                  stroke-linejoin="round"
                />
                <!-- Middle Tier -->
                <path
                  d="M130,78 L68,154 Q94,163 112,153 Q130,164 148,153 Q166,163 192,154 Z"
                  fill="url(#pineTier2)"
                  stroke="#3B614C"
                  stroke-width="2.8"
                  stroke-linejoin="round"
                />
                <!-- Top Tier -->
                <path
                  d="M130,42 L86,108 Q106,115 118,108 Q130,116 142,108 Q154,115 174,108 Z"
                  fill="url(#pineTier1)"
                  stroke="#3B614C"
                  stroke-width="2.8"
                  stroke-linejoin="round"
                />

                <!-- Delicate snowy branch highlights -->
                <path d="M90,104 Q102,109 112,105" fill="none" stroke="#FFFDF9" stroke-width="3.2" stroke-linecap="round" opacity="0.88" />
                <path d="M148,105 Q158,109 170,104" fill="none" stroke="#FFFDF9" stroke-width="3.2" stroke-linecap="round" opacity="0.88" />
                <path d="M74,150 Q88,156 102,151" fill="none" stroke="#FFFDF9" stroke-width="3.4" stroke-linecap="round" opacity="0.86" />
                <path d="M158,151 Q172,156 186,150" fill="none" stroke="#FFFDF9" stroke-width="3.4" stroke-linecap="round" opacity="0.86" />
                <path d="M60,198 Q78,205 94,198" fill="none" stroke="#FFFDF9" stroke-width="3.5" stroke-linecap="round" opacity="0.85" />
                <path d="M166,198 Q182,205 200,198" fill="none" stroke="#FFFDF9" stroke-width="3.5" stroke-linecap="round" opacity="0.85" />
              </g>

              <!-- COILED FAIRY LIGHT STRING ON TREE (Ignites when lit!) -->
              <g id="tree-string-lights">
                <path d="M96,96 Q130,112 164,96" fill="none" stroke="#4D735D" stroke-width="2" stroke-linecap="round" opacity="0.7" />
                <path d="M78,144 Q130,166 182,144" fill="none" stroke="#4D735D" stroke-width="2" stroke-linecap="round" opacity="0.7" />
                <path d="M64,190 Q130,214 196,190" fill="none" stroke="#4D735D" stroke-width="2" stroke-linecap="round" opacity="0.7" />

                <!-- Fairy Bulbs + Glow Halos -->
                <g transform="translate(106, 102)">
                  <circle r="15" fill="url(#treeLightHalo)" class="tree-bulb-halo" />
                  <circle r="3.6" fill="#E6DCB8" class="tree-fairy-bulb" />
                </g>
                <g transform="translate(130, 107)">
                  <circle r="16" fill="url(#treeLightHalo)" class="tree-bulb-halo tw-2" />
                  <circle r="3.8" fill="#E6DCB8" class="tree-fairy-bulb" />
                </g>
                <g transform="translate(154, 102)">
                  <circle r="15" fill="url(#treeLightHalo)" class="tree-bulb-halo tw-3" />
                  <circle r="3.6" fill="#E6DCB8" class="tree-fairy-bulb" />
                </g>

                <g transform="translate(92, 152)">
                  <circle r="16" fill="url(#treeLightHalo)" class="tree-bulb-halo tw-2" />
                  <circle r="3.8" fill="#E6DCB8" class="tree-fairy-bulb" />
                </g>
                <g transform="translate(130, 160)">
                  <circle r="17" fill="url(#treeLightHalo)" class="tree-bulb-halo tw-3" />
                  <circle r="4" fill="#E6DCB8" class="tree-fairy-bulb" />
                </g>
                <g transform="translate(168, 152)">
                  <circle r="16" fill="url(#treeLightHalo)" class="tree-bulb-halo" />
                  <circle r="3.8" fill="#E6DCB8" class="tree-fairy-bulb" />
                </g>

                <g transform="translate(80, 195)">
                  <circle r="16" fill="url(#treeLightHalo)" class="tree-bulb-halo tw-3" />
                  <circle r="3.8" fill="#E6DCB8" class="tree-fairy-bulb" />
                </g>
                <g transform="translate(114, 203)">
                  <circle r="16" fill="url(#treeLightHalo)" class="tree-bulb-halo" />
                  <circle r="3.8" fill="#E6DCB8" class="tree-fairy-bulb" />
                </g>
                <g transform="translate(148, 203)">
                  <circle r="16" fill="url(#treeLightHalo)" class="tree-bulb-halo tw-2" />
                  <circle r="3.8" fill="#E6DCB8" class="tree-fairy-bulb" />
                </g>
                <g transform="translate(182, 195)">
                  <circle r="16" fill="url(#treeLightHalo)" class="tree-bulb-halo tw-3" />
                  <circle r="3.8" fill="#E6DCB8" class="tree-fairy-bulb" />
                </g>
              </g>

              <!-- SUBTLE DOTTED TARGET GUIDES FOR THE 4 ORNAMENTS -->
              <circle id="slot-star" class="ornament-slot-hint" cx="130" cy="36" r="14" fill="rgba(255,244,200,0.35)" stroke="#E8AA3B" stroke-width="1.8" stroke-dasharray="4 3" />
              <circle id="slot-bell" class="ornament-slot-hint" cx="96" cy="134" r="12" fill="rgba(255,244,200,0.3)" stroke="#E8AA3B" stroke-width="1.6" stroke-dasharray="3 3" />
              <circle id="slot-tea" class="ornament-slot-hint" cx="164" cy="136" r="13" fill="rgba(255,244,200,0.3)" stroke="#E8AA3B" stroke-width="1.6" stroke-dasharray="3 3" />
              <ellipse id="slot-scarf" class="ornament-slot-hint" cx="130" cy="176" rx="34" ry="11" fill="rgba(255,226,228,0.28)" stroke="#D4535C" stroke-width="1.6" stroke-dasharray="4 3" />

              <!-- ============================================================
                   4 BESPOKE TREE ORNAMENTS (Hidden until hung by Anh Thư!)
                   ============================================================ -->

              <!-- 1. 🧣 CHIẾC KHĂN CHOÀNG ẤM (Cozy knitted crimson scarf wrapped warmly on tree) -->
              <g id="tree-orn-scarf" class="tree-ornament">
                <!-- Wrapped cozy scarf band -->
                <path
                  d="M84,168 Q130,188 176,168 Q179,179 174,184 Q130,202 86,184 Q81,179 84,168 Z"
                  fill="#C8464F"
                  stroke="#5E2026"
                  stroke-width="2.4"
                />
                <!-- Knitted chevron texture on scarf -->
                <path d="M98,178 L106,184 L114,179 M122,183 L130,189 L138,183 M146,179 L154,184 L162,178" fill="none" stroke="#F4A0A6" stroke-width="1.8" stroke-linecap="round" />
                <!-- Dangling cozy scarf tail on left -->
                <path
                  d="M96,182 L90,210 L108,212 L112,186 Z"
                  fill="#BA3B44"
                  stroke="#5E2026"
                  stroke-width="2.2"
                  stroke-linejoin="round"
                />
                <line x1="92" y1="211" x2="90" y2="218" stroke="#C8464F" stroke-width="2.4" stroke-linecap="round" />
                <line x1="99" y1="212" x2="98" y2="219" stroke="#C8464F" stroke-width="2.4" stroke-linecap="round" />
                <line x1="106" y1="212" x2="106" y2="219" stroke="#C8464F" stroke-width="2.4" stroke-linecap="round" />
              </g>

              <!-- 2. ⭐ NGÔI SAO LẤP LÁNH (Radiant golden star on tree top!) -->
              <g id="tree-orn-star" class="tree-ornament">
                <circle cx="130" cy="36" r="28" fill="url(#topStarGlow)" class="tree-star-rays" />
                <path
                  d="M130,16 L135.8,28.5 L149.5,30.2 L139.2,39.4 L142,52.8 L130,46.2 L118,52.8 L120.8,39.4 L110.5,30.2 L124.2,28.5 Z"
                  fill="#FFD966"
                  stroke="#B67614"
                  stroke-width="2.4"
                  stroke-linejoin="round"
                />
                <circle cx="127" cy="33" r="3" fill="#FFFDF2" opacity="0.88" />
              </g>

              <!-- 3. 🧋 LY TRÀ MÃNG CẦU MINI (Cute hanging iced soursop tea ornament!) -->
              <g id="tree-orn-tea" class="tree-ornament has-sway">
                <!-- Golden hanging ribbon loop -->
                <path d="M164,116 Q164,108 164,121" fill="none" stroke="#E8AA3B" stroke-width="2" />
                <!-- Green straw -->
                <rect x="162" y="114" width="4" height="16" rx="1.5" fill="#6E9E83" stroke="#3B614C" stroke-width="1.2" transform="rotate(-10 164 122)" />
                <!-- Dome lid -->
                <path d="M153,129 C153,120 175,120 175,129 Z" fill="rgba(255,253,249,0.85)" stroke="#5A463B" stroke-width="1.8" />
                <!-- Clear cup body with creamy soursop green tea -->
                <path d="M153,129 L175,129 L171.5,152 Q164,155 156.5,152 Z" fill="#BCE0C8" stroke="#5A463B" stroke-width="1.8" stroke-linejoin="round" />
                <!-- Tiny white soursop chunks & ice cubes inside -->
                <rect x="158" y="133" width="5" height="5" rx="1" fill="#FFFFFF" opacity="0.82" transform="rotate(12 160 135)" />
                <rect x="165" y="135" width="4.5" height="4.5" rx="1" fill="#FFFFFF" opacity="0.82" transform="rotate(-10 167 137)" />
                <ellipse cx="164" cy="146" rx="4.5" ry="2.6" fill="#FFFDF5" />
                <!-- Rim line -->
                <line x1="151" y1="129" x2="177" y2="129" stroke="#5A463B" stroke-width="2" stroke-linecap="round" />
              </g>

              <!-- 4. 🔔 CHIẾC CHUÔNG NHỎ (Cute golden jingle bell with crimson bow!) -->
              <g id="tree-orn-bell" class="tree-ornament has-sway">
                <!-- Bell body -->
                <path
                  d="M96,122 C88,122 85,130 84,140 L80,145 L112,145 L108,140 C107,130 104,122 96,122 Z"
                  fill="#F7CB5C"
                  stroke="#8C5912"
                  stroke-width="2.2"
                  stroke-linejoin="round"
                />
                <!-- Clapper -->
                <circle cx="96" cy="147" r="3.6" fill="#C98A24" stroke="#8C5912" stroke-width="1.6" />
                <!-- Shine -->
                <path d="M90,129 Q89,134 88,139" fill="none" stroke="#FFF8DC" stroke-width="2.2" stroke-linecap="round" />
                <!-- Tiny red bow on bell top -->
                <circle cx="92" cy="121" r="4" fill="#C8464F" stroke="#6B2229" stroke-width="1.4" />
                <circle cx="100" cy="121" r="4" fill="#C8464F" stroke="#6B2229" stroke-width="1.4" />
                <circle cx="96" cy="121" r="2.6" fill="#E3666F" />
              </g>
            </svg>
          </div>

          <!-- Tender Message Box (Updates gently with each ornament!) -->
          <div class="ornament-message-box" id="orn-msg-box">
            <span class="ornament-msg-title" id="orn-msg-title">✨ Chạm 1 món đồ bên dưới để treo lên cây nhé</span>
            <p class="ornament-msg-body" id="orn-msg-body">
              Mỗi món đồ đều giấu sẵn một lời nhắn nhỏ xinh dành riêng cho Anh Thư đó!
            </p>
          </div>

          <!-- 4-Ornament Tray -->
          <div class="ornament-tray" id="ornament-tray">
            ${ORNAMENTS.map(
              (o) => `
                <button type="button" class="ornament-btn" data-orn="${o.id}">
                  <span class="orn-icon">${o.icon}</span>
                  <span class="orn-name">${o.name}</span>
                  <span class="orn-state">Bấm để treo ✨</span>
                </button>
              `
            ).join('')}
          </div>

          <!-- Action Slot: Light Up Tree CTA -> Unfolding Noel Card -->
          <div id="tree-action-slot"></div>
        </div>
      </section>
    `;

    const treeCard = mountEl.querySelector('#tree-card');
    const badgeEl = mountEl.querySelector('#s4-badge');
    const introEl = mountEl.querySelector('#s4-intro');
    const msgBox = mountEl.querySelector('#orn-msg-box');
    const msgTitle = mountEl.querySelector('#orn-msg-title');
    const msgBody = mountEl.querySelector('#orn-msg-body');
    const trayEl = mountEl.querySelector('#ornament-tray');
    const actionSlot = mountEl.querySelector('#tree-action-slot');
    const musicBadgeSlot = mountEl.querySelector('#music-badge-slot');

    function showOrnamentMessage(orn) {
      msgBox.classList.remove('is-pop');
      void msgBox.offsetWidth;
      msgBox.classList.add('is-pop');

      msgTitle.textContent = `${orn.icon} ${orn.name}`;
      msgBody.textContent = `"${orn.message}"`;

      trayEl.querySelectorAll('.ornament-btn').forEach((b) => {
        b.classList.toggle('is-selected', b.getAttribute('data-orn') === orn.id);
      });
    }

    function flyOrnamentToTree(btnEl, orn, onLand) {
      const startRect = btnEl.getBoundingClientRect();
      const targetSvgEl = mountEl.querySelector('#' + orn.targetSlotId);
      const endRect = targetSvgEl
        ? targetSvgEl.getBoundingClientRect()
        : mountEl.querySelector('#mini-tree-svg').getBoundingClientRect();

      const flyer = document.createElement('div');
      flyer.className = 'flying-ornament';
      flyer.textContent = orn.icon;
      flyer.style.left = startRect.left + startRect.width / 2 + 'px';
      flyer.style.top = startRect.top + startRect.height / 2 + 'px';
      document.body.appendChild(flyer);

      // Force layout, then smoothly fly to tree slot
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          flyer.style.left = endRect.left + endRect.width / 2 + 'px';
          flyer.style.top = endRect.top + endRect.height / 2 + 'px';
          flyer.style.transform = 'translate(-50%, -50%) scale(1.22) rotate(10deg)';
        });
      });

      addTimer(() => {
        flyer.style.opacity = '0';
        onLand(endRect.left + endRect.width / 2, endRect.top + endRect.height / 2);
        addTimer(() => flyer.remove(), 220);
      }, 520);
    }

    function renderLightUpButton() {
      actionSlot.innerHTML = `
        <button type="button" class="btn btn-gold-light" id="btn-light-tree">
          <span>✨ Thắp sáng cây thông!</span>
        </button>
      `;

      actionSlot.querySelector('#btn-light-tree').addEventListener('click', () => {
        if (isLit) return;
        isLit = true;

        // 1. Ignite all tree lights + warm twilight glow!
        treeCard.classList.add('is-lit');
        badgeEl.textContent = '✨ Cây thông của Anh Thư đã bừng sáng!';
        introEl.innerHTML =
          'Ánh đèn Noel đã sáng lên thật ấm áp rồi nè — lắng nghe bản nhạc nhẹ nhàng và chờ tấm thiệp mở ra nha ✨';

        SoundFX.playTreeLightUp();

        // Sparkles burst around the tree crown & body
        const treeRect = mountEl.querySelector('#tree-stage-box').getBoundingClientRect();
        SnowFX.sparkle(
          treeRect.left + treeRect.width / 2,
          treeRect.top + treeRect.height * 0.28,
          38,
          ['#FFF2B2', '#FFE082', '#F4B942', '#A8CBB7', '#FFFFFF']
        );

        // 2. Start gentle Christmas Music Box / Soft Piano melody!
        addTimer(() => {
          SoundFX.startMusicBox();
          musicBadgeSlot.innerHTML = `
            <div class="music-badge" title="Nhạc nền Giáng sinh Music Box">
              <div class="music-bars" aria-hidden="true"><span></span><span></span><span></span></div>
              <span>Music Box ♫</span>
            </div>
          `;
        }, 420);

        // 3. Seamlessly unfold directly into Chặng 5 (Bước 5.1: Tấm Thiệp Giáng Sinh Dịu Dàng)!
        addTimer(() => {
          actionSlot.innerHTML = `
            <div class="card-unfold-preview">
              <div class="unfold-script-heading">Merry Christmas, Anh Thư ✨</div>
              <p class="unfold-subtext">
                Cây thông đã bừng sáng ấm áp rồi — tấm thiệp Giáng sinh đang từ từ mở ra cùng giai điệu Music Box...
              </p>
              <button type="button" class="btn btn-primary" id="btn-open-stage5">
                <span>💌 Mở Tấm Thiệp Giáng Sinh ngay!</span>
              </button>
            </div>
          `;

          const goStage5 = () => {
            cleanup();
            ctx.goToStage(5);
          };

          actionSlot.querySelector('#btn-open-stage5').addEventListener('click', () => {
            SoundFX.playClick();
            goStage5();
          });

          // Smooth automatic transition straight into Bước 5.1 after letting her enjoy the lit tree
          addTimer(goStage5, 1950);
        }, 850);
      });
    }

    // Bind ornament clicks
    trayEl.querySelectorAll('.ornament-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-orn');
        const orn = ORNAMENTS.find((item) => item.id === id);
        if (!orn) return;

        // If already placed, tapping it re-displays its sweet message gently!
        if (placedIds.has(id)) {
          SoundFX.playClick();
          showOrnamentMessage(orn);
          return;
        }

        // Prevent double-clicking while mid-flight
        if (btn.dataset.flying === '1') return;
        btn.dataset.flying = '1';

        const hangOrder = placedIds.size;
        placedIds.add(id);

        SoundFX.playClick();
        showOrnamentMessage(orn);

        flyOrnamentToTree(btn, orn, (landX, landY) => {
          SoundFX.playOrnamentHang(hangOrder);
          SnowFX.sparkle(landX, landY, 16, ['#FFE082', '#F4B942', '#A8CBB7', '#FFFFFF']);

          // Hide dotted guide & reveal ornament on SVG tree
          const slotHint = mountEl.querySelector('#' + orn.targetSlotId);
          if (slotHint) slotHint.classList.add('is-filled');

          const treeOrn = mountEl.querySelector('#' + orn.treeElId);
          if (treeOrn) treeOrn.classList.add('is-placed');

          btn.classList.add('is-placed');
          const stateEl = btn.querySelector('.orn-state');
          if (stateEl) stateEl.textContent = 'Đã treo ✓';

          badgeEl.textContent = `🎄 Cây thông Giáng sinh của Anh Thư (${placedIds.size}/4)`;

          // When all 4 ornaments are hung -> reveal [ ✨ Thắp sáng cây thông! ]
          if (placedIds.size === ORNAMENTS.length && !isLit) {
            addTimer(() => {
              renderLightUpButton();
            }, 340);
          }
        });
      });
    });

    return {
      cleanup,
    };
  }

  global.Stage4 = {
    render: renderStage4,
  };
})(window);
