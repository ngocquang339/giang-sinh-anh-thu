/* ==========================================================================
   CHẶNG 5 (BẢN MỚI): THIỆP NOEL, CÀO TUYẾT & CÂY THÔNG 3D + ẢNH HẠT SÁNG BAY
   - Bước 5.1: Tấm Thiệp Giáng Sinh Dịu Dàng (chữ chạy nhẹ nhàng + Music Box)
   - Bước 5.2: Phủ Tuyết Toàn Màn Hình & Cào Tuyết (tự tan mượt ở ~56%)
   - Bước 5.3: Không Gian Đêm Noel 3D chuẩn từng chi tiết theo ảnh mẫu
   - Bước 5.4: Bấm Khối Quà Trắng dưới cây thông -> hàng ngàn hạt màu li ti của
     bức ảnh bay từ hộp quà sang bên phải, dòng chúc cũ tan biến và hàng ngàn
     hạt sáng hội tụ ghép thành bức ảnh thật + lời chúc riêng ngay bên phải!
   ========================================================================== */
(function (global) {
  'use strict';

  const LETTER_TEXT =
    'Gửi Anh Thư,\n\n' +
    'Giáng sinh an lành nhé! Cảm ơn cậu vì năm nay đã ở đây, chịu nghe mấy câu chuyện xàm xí của tớ và mang lại siêu nhiều năng lượng vui vẻ.\n\n' +
    'Mùa đông hay làm người ta dễ thấy mệt và muốn được chiều chuộng hơn một xíu. Nên ở cạnh bạn như tớ, cậu cứ thoải mái nhõng nhẽo, mè nheo bất cứ lúc nào nhé — tính cách đó của cậu siêu dễ thương luôn ấy. Mong mọi điều nhẹ nhàng và ngọt ngào nhất sẽ luôn đến với cậu!\n\n' +
    'Merry Christmas! 🎄✨';

  const POLAROID_GIFTS = [
    {
      src: 'anh1.png',
      title: 'Món quà 1/4 • Nụ cười siêu sáng ✨',
      wish:
        'Món quà thứ nhất nè: Nhắc nhẹ cho ai đó nhớ là nụ cười của cậu siêu sáng và dễ thương luôn ấy. Dù năm tới có bận rộn thế nào cũng nhớ cười thật nhiều như trong ảnh này nha!',
    },
    {
      src: 'anh2.png',
      title: 'Món quà 2/4 • Đặc quyền nhõng nhẽo 🥺',
      wish:
        'Món quà thứ hai: Đặc quyền dành riêng cho Anh Thư — bất cứ lúc nào thấy mệt, tủi thân hay đơn giản là muốn mè nheo một chút, cứ nhắn cho tớ nhé. Bạn trực chiến nghe cậu nhõng nhẽo 24/7!',
    },
    {
      src: 'anh3.png',
      title: 'Món quà 3/4 • Chúc cậu bình an ❄️',
      wish:
        'Món quà thứ ba: Chúc cậu mùa đông này luôn mặc đủ ấm, ăn thật ngon, ngủ thật sâu, gặp toàn những người tử tế và mọi chuyện buồn cứ tự động né cậu ra xa thật xa.',
    },
    {
      src: 'anh4.png',
      title: 'Món quà 4/4 • Chúc cậu luôn rạng rỡ ✨',
      wish:
        'Món quà cuối cùng: Cảm ơn cậu vì đã là một người bạn cực kỳ tuyệt vời! Chúc cậu mùa Giáng sinh này và cả năm mới sắp tới luôn thật vui vẻ, bình an, gặp toàn điều ngọt ngào và lúc nào cũng giữ được nét rạng rỡ đáng yêu như thế này nhé! Merry Christmas! 🎄✨',
    },
  ];

  // Lazy-load the 4 Stage 5 photos only when Stage 5 starts so they never compete with the MP3 on initial page load!
  let preloadedImages = null;
  function ensureStage5PhotosPreloaded() {
    if (preloadedImages) return preloadedImages;
    preloadedImages = POLAROID_GIFTS.map((item) => {
      const img = new Image();
      img.src = item.src;
      return img;
    });
    return preloadedImages;
  }

  /* ------------------------------------------------------------------------
     SVG HELPERS FOR STEP 5.3 — PIXEL-FAITHFUL TO THE REFERENCE SCREENSHOT
     ------------------------------------------------------------------------ */

  function getLowPolyMountainsSvg() {
    return `
      <svg class="scene3d-mountains" viewBox="0 0 1440 360" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="darkSnowGround" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#0B162C" stop-opacity="0.96" />
            <stop offset="42%" stop-color="#070E1E" stop-opacity="0.99" />
            <stop offset="100%" stop-color="#040711" stop-opacity="1" />
          </linearGradient>
          <radialGradient id="treeGroundReflection" cx="31%" cy="62%" r="24%">
            <stop offset="0%" stop-color="#6EB5FF" stop-opacity="0.46" />
            <stop offset="45%" stop-color="#2D5DA8" stop-opacity="0.22" />
            <stop offset="100%" stop-color="#070E1E" stop-opacity="0" />
          </radialGradient>
        </defs>

        <!-- Low-poly faceted cobalt-blue mountain band -->
        <g stroke="rgba(128, 186, 255, 0.14)" stroke-width="0.9" stroke-linejoin="round">
          <polygon points="0,185 88,92 178,195 0,210" fill="#1C4682" />
          <polygon points="88,92 178,195 256,142" fill="#326BB3" />
          <polygon points="0,130 88,92 0,185" fill="#2A5B9E" />
          <polygon points="88,92 256,142 198,86" fill="#235291" />

          <polygon points="178,195 256,142 355,198" fill="#163668" />
          <polygon points="256,142 355,198 445,126" fill="#285BA0" />
          <polygon points="355,198 445,126 535,198" fill="#183A6F" />
          <polygon points="445,126 535,198 628,118" fill="#356EB8" />

          <polygon points="535,198 628,118 725,195" fill="#1C4480" />
          <polygon points="628,118 725,195 812,102" fill="#3A76C2" />
          <polygon points="725,195 812,102 918,196" fill="#1A4078" />
          <polygon points="812,102 918,196 998,136" fill="#2F66AD" />

          <polygon points="918,196 998,136 1098,198" fill="#143261" />
          <polygon points="998,136 1098,198 1192,98" fill="#2B5EA3" />
          <polygon points="1098,198 1192,98 1295,192" fill="#3B78C4" />
          <polygon points="1192,98 1295,192 1378,128" fill="#1E4885" />
          <polygon points="1295,192 1378,128 1440,178 1440,210" fill="#2C60A6" />

          <polygon points="0,210 178,195 110,248 0,242" fill="#0F264C" />
          <polygon points="178,195 355,198 268,246 110,248" fill="#143260" />
          <polygon points="355,198 535,198 448,246 268,246" fill="#102950" />
          <polygon points="535,198 725,195 645,248 448,246" fill="#163566" />
          <polygon points="725,195 918,196 835,246 645,248" fill="#112B54" />
          <polygon points="918,196 1098,198 1020,248 835,246" fill="#17386B" />
          <polygon points="1098,198 1295,192 1212,246 1020,248" fill="#122C57" />
          <polygon points="1295,192 1440,210 1440,248 1212,246" fill="#193C72" />
        </g>

        <!-- Luminous aurora ridge glint along mountain crest -->
        <polyline
          points="0,130 88,92 198,86 256,142 355,198 445,126 535,198 628,118 725,195 812,102 918,196 998,136 1098,198 1192,98 1295,192 1378,128 1440,178"
          fill="none"
          stroke="rgba(146, 238, 255, 0.38)"
          stroke-width="1.6"
        />

        <path d="M0,226 Q360,216 720,228 T1440,220 L1440,360 L0,360 Z" fill="url(#darkSnowGround)" />
        <rect x="0" y="175" width="1440" height="185" fill="url(#treeGroundReflection)" />

        <g fill="#DCEEFF" opacity="0.62">
          <circle cx="145" cy="285" r="1.4" />
          <circle cx="242" cy="312" r="1.2" />
          <circle cx="330" cy="268" r="1.6" />
          <circle cx="468" cy="296" r="1.3" />
          <circle cx="620" cy="278" r="1.5" />
          <circle cx="792" cy="304" r="1.2" />
          <circle cx="940" cy="272" r="1.4" />
          <circle cx="1115" cy="298" r="1.5" />
          <circle cx="1285" cy="266" r="1.3" />
        </g>
      </svg>
    `;
  }

  function getRightGarlandSvg() {
    return `
      <svg class="right-garland-svg" viewBox="0 0 480 94" aria-hidden="true">
        <defs>
          <radialGradient id="garlandBulbGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#FFFFFF" stop-opacity="1" />
            <stop offset="45%" stop-color="#FFD1DC" stop-opacity="0.85" />
            <stop offset="100%" stop-color="#FF8EB0" stop-opacity="0" />
          </radialGradient>
        </defs>

        <path d="M4,6 Q120,38 236,10 Q356,38 476,8" fill="none" stroke="rgba(232, 242, 255, 0.72)" stroke-width="1.8" />
        <path d="M4,12 Q120,44 236,16 Q356,44 476,14" fill="none" stroke="rgba(255, 200, 224, 0.4)" stroke-width="1.1" stroke-dasharray="3 5" />

        <g>
          <circle cx="38" cy="18" r="7" fill="url(#garlandBulbGlow)" class="g-bulb-halo" />
          <circle cx="38" cy="18" r="2.6" fill="#FFF7D6" />
          <circle cx="98" cy="27" r="7" fill="url(#garlandBulbGlow)" class="g-bulb-halo d2" />
          <circle cx="98" cy="27" r="2.6" fill="#FFB8D2" />
          <circle cx="158" cy="26" r="7" fill="url(#garlandBulbGlow)" class="g-bulb-halo d3" />
          <circle cx="158" cy="26" r="2.6" fill="#FFE694" />
          <circle cx="216" cy="15" r="7" fill="url(#garlandBulbGlow)" class="g-bulb-halo" />
          <circle cx="216" cy="15" r="2.6" fill="#FFFDF9" />
          <circle cx="276" cy="20" r="7" fill="url(#garlandBulbGlow)" class="g-bulb-halo d2" />
          <circle cx="276" cy="20" r="2.6" fill="#FFB8D2" />
          <circle cx="336" cy="27" r="7" fill="url(#garlandBulbGlow)" class="g-bulb-halo d3" />
          <circle cx="336" cy="27" r="2.6" fill="#FFE694" />
          <circle cx="396" cy="23" r="7" fill="url(#garlandBulbGlow)" class="g-bulb-halo" />
          <circle cx="396" cy="23" r="2.6" fill="#A6F0E4" />
          <circle cx="448" cy="14" r="7" fill="url(#garlandBulbGlow)" class="g-bulb-halo d2" />
          <circle cx="448" cy="14" r="2.6" fill="#FFF7D6" />
        </g>

        <!-- 1. Pink Santa Hat -->
        <g class="garland-charm" transform="translate(56, 20)">
          <line x1="0" y1="0" x2="0" y2="9" stroke="rgba(255,255,255,0.65)" stroke-width="1.3" />
          <path d="M-20,42 C-18,22 -4,9 12,15 C20,18 22,28 20,42 Z" fill="#E8749E" stroke="#FFF4F8" stroke-width="1.8" stroke-linejoin="round" />
          <path d="M-20,38 Q0,35 20,38 L22,47 Q0,44 -22,47 Z" fill="#FFFDF9" stroke="#F8D2E0" stroke-width="1.2" />
          <circle cx="-18" cy="23" r="5" fill="#FFFDF9" />
          <circle cx="6" cy="26" r="1.8" fill="#FFD1E4" />
          <circle cx="-2" cy="30" r="1.5" fill="#FFD1E4" />
        </g>

        <!-- 2. Pink-Magenta Stocking -->
        <g class="garland-charm c2" transform="translate(184, 21)">
          <line x1="0" y1="0" x2="0" y2="8" stroke="rgba(255,255,255,0.65)" stroke-width="1.3" />
          <rect x="-10" y="8" width="20" height="8" rx="3.5" fill="#FFFDF9" stroke="#F4CCE0" stroke-width="1.2" />
          <path d="M-8,16 L8,16 L8,36 C8,44 0,48 -9,47 C-16,46 -18,40 -14,35 L-8,30 Z" fill="#D9629E" stroke="#FFE9F5" stroke-width="1.6" stroke-linejoin="round" />
          <line x1="-6" y1="24" x2="6" y2="24" stroke="#FFC4E2" stroke-width="1.5" stroke-dasharray="2 2" />
          <circle cx="-8" cy="40" r="3" fill="#FFFDF9" opacity="0.65" />
        </g>

        <!-- 3. Blue-Lavender Stocking -->
        <g class="garland-charm c3" transform="translate(302, 23)">
          <line x1="0" y1="0" x2="0" y2="8" stroke="rgba(255,255,255,0.65)" stroke-width="1.3" />
          <rect x="-10" y="8" width="20" height="8" rx="3.5" fill="#FFFDF9" stroke="#D2E4FF" stroke-width="1.2" />
          <path d="M-8,16 L8,16 L8,30 L14,35 C18,40 16,46 9,47 C0,48 -8,44 -8,36 Z" fill="#8C8AE0" stroke="#E4EAFF" stroke-width="1.6" stroke-linejoin="round" />
          <line x1="-6" y1="24" x2="6" y2="24" stroke="#D0DCFF" stroke-width="1.5" stroke-dasharray="2 2" />
          <circle cx="8" cy="40" r="3" fill="#FFFDF9" opacity="0.65" />
        </g>

        <!-- 4. Teal-Mint Santa Hat -->
        <g class="garland-charm c4" transform="translate(422, 18)">
          <line x1="0" y1="0" x2="0" y2="9" stroke="rgba(255,255,255,0.65)" stroke-width="1.3" />
          <path d="M-19,42 C-20,24 -10,12 6,13 C16,14 21,26 19,42 Z" fill="#52BFA8" stroke="#E4FFF9" stroke-width="1.8" stroke-linejoin="round" />
          <path d="M-21,38 Q0,35 21,38 L22,47 Q0,44 -22,47 Z" fill="#FFFDF9" stroke="#C4F2E8" stroke-width="1.2" />
          <circle cx="19" cy="21" r="5" fill="#FFFDF9" />
          <circle cx="-4" cy="25" r="1.8" fill="#B5F7E8" />
          <circle cx="5" cy="29" r="1.5" fill="#B5F7E8" />
        </g>
      </svg>
    `;
  }

  function getHolidayIconsRowHtml() {
    return `
      <div class="holiday-icon-row" aria-hidden="true">
        <svg class="holiday-mini-icon icon-wide" viewBox="0 0 42 38">
          <path d="M13,34 L13,12 C13,6 5,6 5,12" fill="none" stroke="#FFFDF9" stroke-width="4.4" stroke-linecap="round" />
          <path d="M13,34 L13,12 C13,6 5,6 5,12" fill="none" stroke="#E85864" stroke-width="4.4" stroke-dasharray="4.2 4.2" stroke-linecap="round" />
          <path d="M29,34 L29,12 C29,6 37,6 37,12" fill="none" stroke="#FFFDF9" stroke-width="4.4" stroke-linecap="round" />
          <path d="M29,34 L29,12 C29,6 37,6 37,12" fill="none" stroke="#E85864" stroke-width="4.4" stroke-dasharray="4.2 4.2" stroke-linecap="round" />
        </svg>

        <svg class="holiday-mini-icon icon-wide" viewBox="0 0 44 38">
          <path d="M22,22 C13,11 4,13 5,22 C6,30 15,28 21,23 Z" fill="#4FB89E" stroke="#DCFFF5" stroke-width="1.4" />
          <path d="M22,22 C31,11 40,13 39,22 C38,30 29,28 23,23 Z" fill="#3FA289" stroke="#DCFFF5" stroke-width="1.4" />
          <path d="M22,20 C18,8 26,6 22,20 Z" fill="#63CBB1" stroke="#DCFFF5" stroke-width="1.1" />
          <circle cx="22" cy="18" r="3.8" fill="#F05664" stroke="#FFE4E7" stroke-width="0.9" />
          <circle cx="17.5" cy="23" r="3.4" fill="#FF707D" stroke="#FFE4E7" stroke-width="0.9" />
          <circle cx="26.5" cy="23" r="3.4" fill="#D94250" stroke="#FFE4E7" stroke-width="0.9" />
        </svg>

        <svg class="holiday-mini-icon icon-wide" viewBox="0 0 46 38">
          <g transform="translate(17,19)" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round">
            <line x1="-13" y1="0" x2="13" y2="0" />
            <line x1="0" y1="-13" x2="0" y2="13" />
            <line x1="-9.2" y1="-9.2" x2="9.2" y2="9.2" />
            <line x1="9.2" y1="-9.2" x2="-9.2" y2="9.2" />
            <circle cx="0" cy="0" r="2.6" fill="#DDF3FF" />
          </g>
          <g transform="translate(38,27)" stroke="#CBEAFF" stroke-width="1.5" stroke-linecap="round">
            <line x1="-5.5" y1="0" x2="5.5" y2="0" />
            <line x1="0" y1="-5.5" x2="0" y2="5.5" />
            <line x1="-4" y1="-4" x2="4" y2="4" />
            <line x1="4" y1="-4" x2="-4" y2="4" />
          </g>
        </svg>

        <svg class="holiday-mini-icon icon-wide" viewBox="0 0 42 38">
          <path d="M21,15 C12,6 3,10 6,18 C8,23 15,21 21,17 Z" fill="#F489A4" stroke="#FFF2F6" stroke-width="1.4" />
          <path d="M21,15 C30,6 39,10 36,18 C34,23 27,21 21,17 Z" fill="#E67090" stroke="#FFF2F6" stroke-width="1.4" />
          <path d="M18,18 L10,34 L16,32 L21,21 Z" fill="#DE6283" stroke="#FFF2F6" stroke-width="1.1" />
          <path d="M24,18 L32,34 L26,32 L21,21 Z" fill="#D15475" stroke="#FFF2F6" stroke-width="1.1" />
          <circle cx="21" cy="17" r="3.6" fill="#FFE699" stroke="#FFFDF8" stroke-width="1" />
        </svg>

        <svg class="holiday-mini-icon" viewBox="0 0 38 38">
          <polygon points="19,5 9,18 29,18" fill="#63C7A8" stroke="#E4FFF7" stroke-width="1.3" stroke-linejoin="round" />
          <polygon points="19,13 6,28 32,28" fill="#46A98B" stroke="#E4FFF7" stroke-width="1.3" stroke-linejoin="round" />
          <rect x="16" y="28" width="6" height="6.5" rx="1.2" fill="#B27856" />
          <circle cx="19" cy="4.5" r="2.6" fill="#FFE082" />
          <circle cx="15" cy="18" r="2" fill="#FF7D88" />
          <circle cx="23" cy="22" r="2" fill="#FFE082" />
          <circle cx="14" cy="24" r="1.8" fill="#A6E8FF" />
        </svg>

        <svg class="holiday-mini-icon" viewBox="0 0 38 38">
          <rect x="7" y="15" width="24" height="17" rx="3" fill="#FFFDF9" stroke="#F0808C" stroke-width="1.5" />
          <rect x="16.5" y="15" width="5" height="17" fill="#E85866" />
          <rect x="6" y="10.5" width="26" height="5.5" rx="2" fill="#FFE8EC" stroke="#E85866" stroke-width="1.3" />
          <circle cx="15.5" cy="9" r="3.2" fill="#E85866" />
          <circle cx="22.5" cy="9" r="3.2" fill="#E85866" />
        </svg>
      </div>
    `;
  }

  function getWhiteGiftBoxSvg() {
    return `
      <svg viewBox="0 0 92 78" width="76" height="64" aria-hidden="true">
        <defs>
          <linearGradient id="whiteBoxFront" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#FFFFFF" />
            <stop offset="100%" stop-color="#D8E7FA" />
          </linearGradient>
          <linearGradient id="whiteBoxSide" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#C8DCF6" />
            <stop offset="100%" stop-color="#9EBCE6" />
          </linearGradient>
        </defs>
        <ellipse cx="46" cy="68" rx="36" ry="7" fill="rgba(182, 224, 255, 0.5)" />
        <polygon points="18,32 54,36 54,66 18,60" fill="url(#whiteBoxFront)" stroke="#FFFFFF" stroke-width="1.4" />
        <polygon points="54,36 74,28 74,56 54,66" fill="url(#whiteBoxSide)" stroke="#DCEBFF" stroke-width="1.2" />
        <polygon points="15,24 54,28 76,20 38,16" fill="#FFFFFF" stroke="#E8F3FF" stroke-width="1.4" />
        <polygon points="15,24 54,28 54,36 15,32" fill="#F2F8FF" />
        <polygon points="54,28 76,20 76,28 54,36" fill="#C6DCFA" />
        <polygon points="32,26 40,27 40,63 32,62" fill="#FFE9A8" opacity="0.92" />
        <polygon points="62,25 68,23 68,58 62,61" fill="#F2D078" opacity="0.88" />
        <polygon points="32,26 40,27 60,19 52,18" fill="#FFF3C8" />
        <ellipse cx="46" cy="19" rx="7" ry="4.5" fill="#FFF8DD" stroke="#FFFFFF" stroke-width="1.2" />
        <circle cx="46" cy="19" r="3" fill="#FFFFFF" />
      </svg>
    `;
  }

  /* ------------------------------------------------------------------------
     ETHEREAL FLOWING AURORA BOREALIS, STARFIELD & SHOOTING STARS SKY ENGINE
     ------------------------------------------------------------------------ */
  function startAuroraSkyEngine(canvas) {
    const ctx = canvas.getContext('2d');
    let rafId = null;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = width + 'px';
      canvas.style.height = height + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    resize();

    // 230 crisp multi-depth stars + 18 diamond sparkle stars
    const stars = [];
    const starColors = ['#FFFFFF', '#FFFFFF', '#DDF3FF', '#B8E4FF', '#FFF3C4', '#E6D6FF'];
    for (let i = 0; i < 230; i++) {
      stars.push({
        x: Math.random(),
        y: Math.random() * 0.72,
        r: i < 18 ? 1.5 + Math.random() * 1.1 : 0.55 + Math.random() * 1.25,
        isDiamond: i < 18,
        color: starColors[i % starColors.length],
        phase: Math.random() * Math.PI * 2,
        speed: 0.02 + Math.random() * 0.045,
      });
    }

    // 46 dreamy rising golden-aqua fairy motes
    const motes = [];
    for (let i = 0; i < 46; i++) {
      motes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vy: -(0.18 + Math.random() * 0.42),
        vx: (Math.random() - 0.5) * 0.25,
        r: 1.1 + Math.random() * 2.4,
        color: i % 3 === 0 ? '#FFE699' : i % 3 === 1 ? '#7CF7D4' : '#A6E4FF',
        phase: Math.random() * Math.PI * 2,
      });
    }

    // Occasional graceful shooting stars across upper cosmos
    const shootingStars = [];
    let nextShootFrame = 95;

    function spawnShootingStar() {
      const startX = width * (0.15 + Math.random() * 0.72);
      const startY = height * (0.04 + Math.random() * 0.22);
      const angle = Math.PI * (0.16 + Math.random() * 0.14);
      const speed = 11 + Math.random() * 6;
      shootingStars.push({
        x: startX,
        y: startY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        len: 85 + Math.random() * 65,
        life: 0,
        maxLife: 34 + Math.floor(Math.random() * 18),
      });
    }

    // Draw a silky-smooth, zero-stripe soft glowing Aurora Borealis ribbon wave!
    function drawAuroraRibbon(t, cfg) {
      const steps = 44;
      const topPts = [];
      const botPts = [];

      for (let i = 0; i <= steps; i++) {
        const nx = i / steps;
        const x = -60 + nx * (width + 120);
        const w1 = Math.sin(nx * cfg.freq1 + t * cfg.speed1 + cfg.phase);
        const w2 = Math.sin(nx * cfg.freq2 - t * cfg.speed2 + cfg.phase * 1.6);
        const yBot = height * cfg.baseYRatio + w1 * cfg.ampY + w2 * cfg.ampY * 0.5;
        const bandH = height * cfg.heightRatio * (0.76 + 0.28 * (0.5 + 0.5 * w2));
        botPts.push({ x, y: yBot });
        topPts.push({ x, y: yBot - bandH });
      }

      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.filter = 'blur(26px)';

      const grad = ctx.createLinearGradient(0, height * (cfg.baseYRatio + 0.04), 0, height * (cfg.baseYRatio - cfg.heightRatio - 0.04));
      grad.addColorStop(0, `rgba(${cfg.cBottom}, 0)`);
      grad.addColorStop(0.22, `rgba(${cfg.cBottom}, ${cfg.alpha})`);
      grad.addColorStop(0.55, `rgba(${cfg.cMid}, ${cfg.alpha * 0.72})`);
      grad.addColorStop(0.85, `rgba(${cfg.cTop}, ${cfg.alpha * 0.35})`);
      grad.addColorStop(1, `rgba(${cfg.cTop}, 0)`);

      ctx.beginPath();
      ctx.moveTo(botPts[0].x, botPts[0].y);
      for (let i = 1; i <= steps; i++) {
        ctx.lineTo(botPts[i].x, botPts[i].y);
      }
      for (let i = steps; i >= 0; i--) {
        ctx.lineTo(topPts[i].x, topPts[i].y);
      }
      ctx.closePath();

      ctx.fillStyle = grad;
      ctx.fill();
      ctx.restore();
    }

    let frame = 0;

    function renderSky() {
      frame += 1;
      const t = frame * 0.01;

      ctx.clearRect(0, 0, width, height);

      // 1. Subtle Deep Cosmic Nebula Wash (keeps night sky richly dark!)
      const nebula = ctx.createRadialGradient(
        width * 0.3,
        height * 0.25,
        20,
        width * 0.42,
        height * 0.34,
        Math.max(width, height) * 0.72
      );
      nebula.addColorStop(0, 'rgba(24, 72, 98, 0.14)');
      nebula.addColorStop(0.5, 'rgba(24, 34, 82, 0.09)');
      nebula.addColorStop(1, 'rgba(3, 6, 15, 0)');
      ctx.fillStyle = nebula;
      ctx.fillRect(0, 0, width, height);

      // 2. Crisp Twinkling Starfield + 4-Point Diamond Stars
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        const tw = 0.35 + 0.65 * Math.sin(frame * s.speed + s.phase);
        const sx = s.x * width;
        const sy = s.y * height;

        ctx.globalAlpha = tw * 0.92;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(sx, sy, s.r, 0, Math.PI * 2);
        ctx.fill();

        if (s.isDiamond && tw > 0.55) {
          ctx.strokeStyle = s.color;
          ctx.lineWidth = 0.9;
          const arm = s.r * (2.6 + tw * 1.8);
          ctx.beginPath();
          ctx.moveTo(sx - arm, sy);
          ctx.lineTo(sx + arm, sy);
          ctx.moveTo(sx, sy - arm);
          ctx.lineTo(sx, sy + arm);
          ctx.stroke();
        }
      }
      ctx.globalAlpha = 1;

      // 3. Soft, Dreamy, Zero-Stripe Aurora Borealis Ribbons (balanced low glow so photos & tree pop!)
      drawAuroraRibbon(t, {
        baseYRatio: 0.39,
        heightRatio: 0.25,
        ampY: 24,
        freq1: 4.5,
        freq2: 8.2,
        speed1: 0.5,
        speed2: 0.78,
        phase: 0.6,
        cBottom: '64, 212, 236',
        cMid: '98, 126, 238',
        cTop: '168, 98, 236',
        alpha: 0.16,
      });

      drawAuroraRibbon(t, {
        baseYRatio: 0.44,
        heightRatio: 0.24,
        ampY: 30,
        freq1: 5.4,
        freq2: 9.6,
        speed1: 0.65,
        speed2: 0.95,
        phase: 2.4,
        cBottom: '54, 235, 186',
        cMid: '56, 194, 228',
        cTop: '112, 102, 232',
        alpha: 0.18,
      });

      // 4. Shooting Stars (Sao băng nhẹ nhàng!)
      if (frame >= nextShootFrame) {
        spawnShootingStar();
        nextShootFrame = frame + 220 + Math.floor(Math.random() * 240);
      }

      for (let i = shootingStars.length - 1; i >= 0; i--) {
        const st = shootingStars[i];
        st.x += st.vx;
        st.y += st.vy;
        st.life += 1;

        const prog = st.life / st.maxLife;
        const alpha = prog < 0.25 ? prog / 0.25 : 1 - (prog - 0.25) / 0.75;
        const norm = Math.hypot(st.vx, st.vy) || 1;
        const tailX = st.x - (st.vx / norm) * st.len;
        const tailY = st.y - (st.vy / norm) * st.len;

        const sGrad = ctx.createLinearGradient(st.x, st.y, tailX, tailY);
        sGrad.addColorStop(0, `rgba(255, 255, 255, ${alpha})`);
        sGrad.addColorStop(0.35, `rgba(180, 238, 255, ${alpha * 0.65})`);
        sGrad.addColorStop(1, 'rgba(180, 238, 255, 0)');

        ctx.save();
        ctx.strokeStyle = sGrad;
        ctx.lineWidth = 2;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(st.x, st.y);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();

        ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
        ctx.beginPath();
        ctx.arc(st.x, st.y, 2.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        if (st.life >= st.maxLife) {
          shootingStars.splice(i, 1);
        }
      }

      // 5. Drifting Ethereal Fairy Light Motes
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      for (let i = 0; i < motes.length; i++) {
        const m = motes[i];
        m.y += m.vy;
        m.x += m.vx + Math.sin(t * 1.4 + m.phase) * 0.28;
        if (m.y < -12) {
          m.y = height + 10;
          m.x = Math.random() * width;
        }
        if (m.x < -12) m.x = width + 10;
        if (m.x > width + 12) m.x = -10;

        const glow = 0.28 + 0.52 * (0.5 + 0.5 * Math.sin(t * 2.2 + m.phase));
        const mg = ctx.createRadialGradient(m.x, m.y, 0.2, m.x, m.y, m.r * 3.4);
        mg.addColorStop(0, m.color);
        mg.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.globalAlpha = glow;
        ctx.fillStyle = mg;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r * 3.4, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
      ctx.globalAlpha = 1;

      rafId = requestAnimationFrame(renderSky);
    }

    const onResize = () => resize();
    window.addEventListener('resize', onResize);
    rafId = requestAnimationFrame(renderSky);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
    };
  }

  /* ------------------------------------------------------------------------
     GRAND TALL ULTRA-SPARKLING 3D PARTICLE + DOUBLE SPIRAL-RIBBON TREE ENGINE
     ------------------------------------------------------------------------ */
  function start3DTreeEngine(canvas) {
    const ctx = canvas.getContext('2d');
    let rafId = null;
    let width = 520;
    let height = 640;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    function resize() {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(280, rect.width || 520);
      height = Math.max(320, rect.height || 640);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    resize();

    const treeHeight = 432;
    const baseRadius = 152;

    const particles = [];
    const bodyColors = [
      '#FFFFFF',
      '#FFFFFF',
      '#FFFFFF',
      '#E8F7FF',
      '#C2EAFF',
      '#8CD8FF',
      '#A8FFE8',
      '#FFF3C4',
      '#FFE599',
    ];

    // 2,900 ultra-sparkling crystalline 3D tree particles!
    for (let i = 0; i < 2900; i++) {
      const h = Math.pow(Math.random(), 0.72);
      const tierWave = 1 + 0.085 * Math.sin(h * Math.PI * 16);
      const maxR = h * baseRadius * tierWave;
      const radialBias = 0.24 + 0.76 * Math.pow(Math.random(), 0.44);
      const r = maxR * radialBias;
      const angle = Math.random() * Math.PI * 2;
      const y = -treeHeight * 0.5 + h * treeHeight;

      particles.push({
        kind: 'body',
        r,
        angle,
        y,
        size: 0.72 + Math.random() * 1.85,
        color: bodyColors[Math.floor(Math.random() * bodyColors.length)],
        phase: Math.random() * Math.PI * 2,
        twinkleSpeed: 0.036 + Math.random() * 0.065,
        canFlare: Math.random() < 0.14,
      });
    }

    // 22 Radiant Glowing Christmas Baubles across the taller cone!
    const ornSpec = [
      { h: 0.16, a: 2.1, color: '#FFE880', size: 4.4 },
      { h: 0.22, a: 0.7, color: '#78EEFF', size: 4.5 },
      { h: 0.27, a: 4.2, color: '#FF7D92', size: 4.4 },
      { h: 0.33, a: 2.8, color: '#FFE066', size: 4.7 },
      { h: 0.39, a: 5.3, color: '#68FAD2', size: 4.5 },
      { h: 0.44, a: 1.3, color: '#FF7484', size: 4.8 },
      { h: 0.49, a: 3.6, color: '#FFF4B8', size: 4.5 },
      { h: 0.54, a: 0.2, color: '#7EE8FF', size: 4.6 },
      { h: 0.59, a: 2.4, color: '#FFAAD8', size: 4.5 },
      { h: 0.64, a: 4.8, color: '#FFD84D', size: 5.1 },
      { h: 0.69, a: 1.6, color: '#72F7CA', size: 4.6 },
      { h: 0.73, a: 3.9, color: '#FF788A', size: 4.9 },
      { h: 0.78, a: 0.5, color: '#FFE680', size: 5.2 },
      { h: 0.82, a: 2.7, color: '#82E4FF', size: 4.8 },
      { h: 0.86, a: 5.1, color: '#FFB0DC', size: 4.6 },
      { h: 0.9, a: 1.2, color: '#FFE066', size: 5.0 },
      { h: 0.31, a: 5.8, color: '#A6F4FF', size: 4.0 },
      { h: 0.47, a: 4.7, color: '#FFE488', size: 4.2 },
      { h: 0.61, a: 5.9, color: '#FF8A9A', size: 4.2 },
      { h: 0.75, a: 4.4, color: '#84FAD6', size: 4.4 },
      { h: 0.88, a: 3.4, color: '#FFF0AA', size: 4.6 },
      { h: 0.93, a: 5.7, color: '#7AE2FF', size: 4.4 },
    ];
    ornSpec.forEach((o, i) => {
      particles.push({
        kind: 'ornament',
        r: o.h * baseRadius * 0.97 + 3,
        angle: o.a,
        y: -treeHeight * 0.5 + o.h * treeHeight,
        size: o.size,
        color: o.color,
        phase: i * 0.95,
        twinkleSpeed: 0.052,
      });
    });

    // Multi-ring luminous stardust snow pool swirling beneath the tree (360 sparkles)
    for (let i = 0; i < 360; i++) {
      const r = 14 + Math.random() * (baseRadius + 68);
      const angle = Math.random() * Math.PI * 2;
      const y = treeHeight * 0.508 + (Math.random() - 0.5) * 10;
      particles.push({
        kind: 'pool',
        r,
        angle,
        y,
        size: 0.8 + Math.random() * 1.65,
        color: i % 4 === 0 ? '#FFE8A3' : i % 2 === 0 ? '#FFFFFF' : '#9EE0FF',
        phase: Math.random() * Math.PI * 2,
        twinkleSpeed: 0.045,
      });
    }

    // 36 Ethereal Fairy Sparkles rising gently in a helix around the Christmas tree!
    const risingSparkles = [];
    for (let i = 0; i < 36; i++) {
      risingSparkles.push({
        h: Math.random(),
        angle: Math.random() * Math.PI * 2,
        rOffset: 10 + Math.random() * 32,
        speedY: 0.0014 + Math.random() * 0.0022,
        speedA: 0.008 + Math.random() * 0.012,
        size: 1.5 + Math.random() * 1.8,
        color: i % 2 === 0 ? '#FFF2B8' : '#A8EEFF',
        phase: Math.random() * Math.PI * 2,
      });
    }

    const RIBBON_STEPS = 380;
    const RIBBON_TURNS = 6.2;

    let rotY = 0;
    let frame = 0;
    const focal = 560;

    function project3D(x3, y3, z3, cx, cy, scaleFit) {
      const tiltedY = y3 + z3 * 0.15;
      const persp = focal / (focal + z3 + 185);
      return {
        sx: cx + x3 * persp * scaleFit,
        sy: cy + tiltedY * persp * scaleFit,
        z: z3,
        persp,
      };
    }

    // Primary luminous white-diamond spiral ribbon + secondary warm golden fairy ribbon!
    function drawSpiralRibbonPass(isFrontPass, cx, cy, scaleFit) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      // Ribbon 1: Iconic Sweeping Luminous White-Diamond Ribbon
      let prev = null;
      for (let i = 0; i <= RIBBON_STEPS; i++) {
        const t = i / RIBBON_STEPS;
        const r =
          (Math.pow(t, 0.96) * (baseRadius + 18) + 3) * (t > 0.88 ? 1 + (t - 0.88) * 1.15 : 1);
        const a = t * Math.PI * 2 * RIBBON_TURNS + rotY;
        const x3 = Math.cos(a) * r;
        const z3 = Math.sin(a) * r;
        const y3 = -treeHeight * 0.495 + t * (treeHeight * 1.01);

        const pt = project3D(x3, y3, z3, cx, cy, scaleFit);

        if (prev) {
          const avgZ = (pt.z + prev.z) * 0.5;
          const isFront = avgZ <= 0;
          if (isFront === isFrontPass) {
            const shimmerWave = 0.82 + 0.18 * Math.sin(t * 28 - frame * 0.08);
            const depthAlpha =
              (isFront
                ? 0.65 + 0.35 * Math.min(1, Math.abs(avgZ) / 115)
                : 0.16 + 0.18 * (1 - Math.min(1, avgZ / 135))) * shimmerWave;
            const lineW = (1.15 + t * 1.65) * pt.persp * scaleFit;

            // Luminous ice-aqua outer glow
            ctx.strokeStyle = isFront
              ? `rgba(154, 224, 255, ${depthAlpha * 0.52})`
              : `rgba(120, 192, 255, ${depthAlpha * 0.34})`;
            ctx.lineWidth = lineW * 3.6;
            ctx.beginPath();
            ctx.moveTo(prev.sx, prev.sy);
            ctx.lineTo(pt.sx, pt.sy);
            ctx.stroke();

            // Brilliant pure-white inner ribbon core
            ctx.strokeStyle = `rgba(255, 255, 255, ${depthAlpha})`;
            ctx.lineWidth = lineW;
            ctx.beginPath();
            ctx.moveTo(prev.sx, prev.sy);
            ctx.lineTo(pt.sx, pt.sy);
            ctx.stroke();
          }
        }
        prev = pt;
      }

      // Ribbon 2: Subtle Companion Warm Fairy-Gold Shimmer Ribbon (for extra magical warmth!)
      prev = null;
      const goldSteps = 220;
      for (let i = 0; i <= goldSteps; i++) {
        const t = i / goldSteps;
        const r = Math.pow(t, 0.97) * (baseRadius + 8) + 2;
        const a = t * Math.PI * 2 * 4.6 + rotY + Math.PI;
        const x3 = Math.cos(a) * r;
        const z3 = Math.sin(a) * r;
        const y3 = -treeHeight * 0.48 + t * (treeHeight * 0.98);
        const pt = project3D(x3, y3, z3, cx, cy, scaleFit);

        if (prev) {
          const avgZ = (pt.z + prev.z) * 0.5;
          const isFront = avgZ <= 0;
          if (isFront === isFrontPass) {
            const gAlpha = isFront ? 0.34 : 0.09;
            ctx.strokeStyle = `rgba(255, 228, 138, ${gAlpha})`;
            ctx.lineWidth = (0.8 + t * 0.9) * pt.persp * scaleFit;
            ctx.beginPath();
            ctx.moveTo(prev.sx, prev.sy);
            ctx.lineTo(pt.sx, pt.sy);
            ctx.stroke();
          }
        }
        prev = pt;
      }

      ctx.restore();
    }

    // Dazzling Radiant Peak Star with Multi-Ray Diamond Lens Flare!
    function drawPeakStar(cx, cy, pulse, scaleFit) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.globalCompositeOperation = 'lighter';

      // Wide atmospheric starlight corona
      const haloGrad = ctx.createRadialGradient(0, 0, 2, 0, 0, (56 + pulse * 12) * scaleFit);
      haloGrad.addColorStop(0, 'rgba(255, 255, 255, 1)');
      haloGrad.addColorStop(0.22, 'rgba(255, 248, 212, 0.85)');
      haloGrad.addColorStop(0.5, 'rgba(150, 224, 255, 0.34)');
      haloGrad.addColorStop(1, 'rgba(120, 190, 255, 0)');
      ctx.fillStyle = haloGrad;
      ctx.beginPath();
      ctx.arc(0, 0, 64 * scaleFit, 0, Math.PI * 2);
      ctx.fill();

      // Crisp horizontal, vertical & diagonal diamond flare beams
      const mainRay = (38 + pulse * 9) * scaleFit;
      const diagRay = (22 + pulse * 5) * scaleFit;
      ctx.strokeStyle = 'rgba(255, 253, 238, 0.82)';
      ctx.lineWidth = 1.6 * scaleFit;
      ctx.beginPath();
      ctx.moveTo(-mainRay, 0);
      ctx.lineTo(mainRay, 0);
      ctx.moveTo(0, -mainRay);
      ctx.lineTo(0, mainRay);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(196, 236, 255, 0.56)';
      ctx.lineWidth = 1.1 * scaleFit;
      ctx.beginPath();
      ctx.moveTo(-diagRay, -diagRay);
      ctx.lineTo(diagRay, diagRay);
      ctx.moveTo(diagRay, -diagRay);
      ctx.lineTo(-diagRay, diagRay);
      ctx.stroke();

      // Solid dazzling white 5-point star core
      ctx.globalCompositeOperation = 'source-over';
      ctx.fillStyle = '#FFFFFF';
      ctx.shadowColor = '#FFF2BE';
      ctx.shadowBlur = 20;
      ctx.beginPath();
      const spikes = 5;
      const outer = (18 + pulse * 1.8) * scaleFit;
      const inner = 7.4 * scaleFit;
      for (let i = 0; i < spikes * 2; i++) {
        const rad = i % 2 === 0 ? outer : inner;
        const a = -Math.PI / 2 + (i * Math.PI) / spikes;
        if (i === 0) ctx.moveTo(Math.cos(a) * rad, Math.sin(a) * rad);
        else ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    function renderFrame() {
      frame += 1;
      rotY += 0.005;

      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.5;
      const cy = height * 0.505;
      const scaleFit = Math.min(width / 352, height / 492);

      // Rich glowing ethereal mist aura behind the tall tree
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      const coreGrad = ctx.createRadialGradient(
        cx,
        cy + 20 * scaleFit,
        12,
        cx,
        cy + 20 * scaleFit,
        185 * scaleFit
      );
      coreGrad.addColorStop(0, 'rgba(118, 224, 255, 0.28)');
      coreGrad.addColorStop(0.45, 'rgba(66, 178, 226, 0.13)');
      coreGrad.addColorStop(0.75, 'rgba(128, 108, 232, 0.06)');
      coreGrad.addColorStop(1, 'rgba(8, 18, 38, 0)');
      ctx.fillStyle = coreGrad;
      ctx.beginPath();
      ctx.arc(cx, cy + 20 * scaleFit, 190 * scaleFit, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Pass 1: Back half of glowing double spiral ribbons
      drawSpiralRibbonPass(false, cx, cy, scaleFit);

      // Pass 2: Project & depth-sort all ~3,300 particles
      const projected = new Array(particles.length);
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const a = p.angle + (p.kind === 'pool' ? rotY * 0.45 : rotY);
        const x3 = Math.cos(a) * p.r;
        const z3 = Math.sin(a) * p.r;
        const proj = project3D(x3, p.y, z3, cx, cy, scaleFit);
        projected[i] = { sx: proj.sx, sy: proj.sy, z: proj.z, persp: proj.persp, p };
      }

      projected.sort((a, b) => b.z - a.z);

      for (let i = 0; i < projected.length; i++) {
        const item = projected[i];
        const p = item.p;
        const depthNorm = Math.max(0, Math.min(1, (165 - item.z) / 330));
        const twinkle = 0.45 + 0.55 * Math.sin(frame * p.twinkleSpeed + p.phase);
        const radius = Math.max(0.58, p.size * item.persp * scaleFit);

        if (p.kind === 'ornament') {
          ctx.save();
          ctx.globalCompositeOperation = 'lighter';
          const oAlpha = (0.55 + depthNorm * 0.45) * (0.72 + 0.28 * twinkle);
          const haloR = radius * 3.1;
          const og = ctx.createRadialGradient(item.sx, item.sy, 0.4, item.sx, item.sy, haloR);
          og.addColorStop(0, '#FFFFFF');
          og.addColorStop(0.32, p.color);
          og.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.globalAlpha = oAlpha;
          ctx.fillStyle = og;
          ctx.beginPath();
          ctx.arc(item.sx, item.sy, haloR, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        } else {
          ctx.globalAlpha = (0.24 + depthNorm * 0.76) * twinkle;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(item.sx, item.sy, radius, 0, Math.PI * 2);
          ctx.fill();

          // Dazzling 4-point diamond glints sparkling dynamically across branches!
          if (p.kind === 'body' && p.canFlare && depthNorm > 0.62 && twinkle > 0.9) {
            ctx.save();
            ctx.globalCompositeOperation = 'lighter';
            ctx.globalAlpha = 0.92;
            ctx.strokeStyle = '#FFFFFF';
            ctx.lineWidth = 0.9;
            const fl = radius * 3.6;
            ctx.beginPath();
            ctx.moveTo(item.sx - fl, item.sy);
            ctx.lineTo(item.sx + fl, item.sy);
            ctx.moveTo(item.sx, item.sy - fl);
            ctx.lineTo(item.sx, item.sy + fl);
            ctx.stroke();
            ctx.restore();
          }
        }
      }

      // Pass 3: Front half of sweeping luminous double spiral ribbons
      ctx.globalAlpha = 1;
      drawSpiralRibbonPass(true, cx, cy, scaleFit);

      // Pass 4: Rising magical fairy sparkles gently drifting upward around the tree
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      for (let i = 0; i < risingSparkles.length; i++) {
        const sp = risingSparkles[i];
        sp.h -= sp.speedY;
        sp.angle += sp.speedA;
        if (sp.h < 0.02) sp.h = 1.0;

        const sr = sp.h * baseRadius + sp.rOffset;
        const sx3 = Math.cos(sp.angle) * sr;
        const sz3 = Math.sin(sp.angle) * sr;
        const sy3 = -treeHeight * 0.48 + sp.h * treeHeight;
        const proj = project3D(sx3, sy3, sz3, cx, cy, scaleFit);
        const fade = Math.sin(sp.h * Math.PI);
        const pulse = 0.55 + 0.45 * Math.sin(frame * 0.09 + sp.phase);
        const rDot = sp.size * proj.persp * scaleFit;

        ctx.globalAlpha = fade * pulse * 0.85;
        ctx.fillStyle = sp.color;
        ctx.beginPath();
        ctx.arc(proj.sx, proj.sy, rDot, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
      ctx.globalAlpha = 1;

      // Pass 5: Dazzling Radiant Peak Star!
      const peakProj = project3D(0, -treeHeight * 0.52, 0, cx, cy, scaleFit);
      drawPeakStar(peakProj.sx, peakProj.sy, 0.5 + 0.5 * Math.sin(frame * 0.06), scaleFit);

      rafId = requestAnimationFrame(renderFrame);
    }

    const onResize = () => resize();
    window.addEventListener('resize', onResize);
    rafId = requestAnimationFrame(renderFrame);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
    };
  }

  /* ------------------------------------------------------------------------
     COLOR-SAMPLED PARTICLE-SWARM PHOTO ASSEMBLY ENGINE
     Splits the real photo into ~4,000 tiny glowing color pixels that erupt
     from the white gift box, sweep in a magical stardust river across to the
     right side, and magnetically assemble into the exact photo!
     ------------------------------------------------------------------------ */
  function createParticleSwarmEngine(canvas) {
    const ctx = canvas.getContext('2d');
    let rafId = null;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = width + 'px';
      canvas.style.height = height + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    resize();
    const onResize = () => resize();
    window.addEventListener('resize', onResize);

    let swarm = [];
    let scatterDust = [];
    let animStart = 0;
    let crystallized = false;
    let currentOnCrystallize = null;

    function stopLoop() {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      ctx.clearRect(0, 0, width, height);
    }

    // Compute exact rendered inner rectangle of an object-fit:contain image inside its box
    function getContainedRect(boxRect, imgW, imgH) {
      if (!imgW || !imgH) {
        return { x: boxRect.left, y: boxRect.top, w: boxRect.width, h: boxRect.height };
      }
      const boxAspect = boxRect.width / boxRect.height;
      const imgAspect = imgW / imgH;
      let w, h;
      if (imgAspect > boxAspect) {
        w = boxRect.width;
        h = w / imgAspect;
      } else {
        h = boxRect.height;
        w = h * imgAspect;
      }
      return {
        x: boxRect.left + (boxRect.width - w) * 0.5,
        y: boxRect.top + (boxRect.height - h) * 0.5,
        w,
        h,
      };
    }

    // Scatter previous assembled photo particles outward into stardust when switching!
    function burstOldPhotoToDust(prevRect) {
      if (!prevRect || prevRect.width < 10) return;
      const colors = ['#FFFFFF', '#FFE699', '#B8E4FF', '#FFC2D6', '#A7EBC3'];
      for (let i = 0; i < 160; i++) {
        const px = prevRect.left + Math.random() * prevRect.width;
        const py = prevRect.top + Math.random() * prevRect.height;
        const angle = Math.random() * Math.PI * 2;
        const spd = 1.2 + Math.random() * 4.5;
        scatterDust.push({
          x: px,
          y: py,
          vx: Math.cos(angle) * spd,
          vy: Math.sin(angle) * spd - 1.2,
          size: 1.2 + Math.random() * 2.2,
          color: colors[i % colors.length],
          alpha: 0.9,
          life: 40 + Math.floor(Math.random() * 28),
          maxLife: 68,
        });
      }
    }

    function launchAssembly(imgEl, originRect, targetBoxRect, prevBoxRect, onCrystallize) {
      resize();
      swarm = [];
      crystallized = false;
      currentOnCrystallize = onCrystallize;

      if (prevBoxRect) {
        burstOldPhotoToDust(prevBoxRect);
      }

      const ox = originRect.left + originRect.width * 0.5;
      const oy = originRect.top + originRect.height * 0.42;

      const natW = imgEl && imgEl.naturalWidth ? imgEl.naturalWidth : 600;
      const natH = imgEl && imgEl.naturalHeight ? imgEl.naturalHeight : 800;
      const dest = getContainedRect(targetBoxRect, natW, natH);

      // Adaptive particle density: ~4,200 crisp color-accurate pixels on desktop, ~2,800 on mobile!
      const isCompact = width < 720;
      const targetTotal = isCompact ? 2600 : 4200;
      const aspect = Math.max(0.35, Math.min(2.2, dest.w / Math.max(1, dest.h)));
      const cols = Math.max(26, Math.round(Math.sqrt(targetTotal * aspect)));
      const rows = Math.max(36, Math.round(targetTotal / cols));

      // Sample real RGB pixel colors from the photo using an offscreen canvas
      let pixelData = null;
      try {
        if (imgEl && imgEl.complete && imgEl.naturalWidth > 0) {
          const off = document.createElement('canvas');
          off.width = cols;
          off.height = rows;
          const octx = off.getContext('2d');
          octx.drawImage(imgEl, 0, 0, cols, rows);
          pixelData = octx.getImageData(0, 0, cols, rows).data;
        }
      } catch (e) {
        pixelData = null; // graceful fallback if running under restricted file://
      }

      const cellW = dest.w / cols;
      const cellH = dest.h / rows;
      const baseDotSize = Math.max(1.45, Math.min(3.1, Math.max(cellW, cellH) * 0.92));
      const fallbackPalette = [
        [255, 250, 235],
        [255, 224, 150],
        [190, 232, 255],
        [255, 198, 214],
        [176, 235, 206],
      ];

      // Build thousands of particles launching from the glowing white gift box to every pixel of the photo!
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          let red, green, blue, alpha = 255;
          if (pixelData) {
            const pIdx = (r * cols + c) * 4;
            red = pixelData[pIdx];
            green = pixelData[pIdx + 1];
            blue = pixelData[pIdx + 2];
            alpha = pixelData[pIdx + 3];
            if (alpha < 25) continue;
          } else {
            const fb = fallbackPalette[(r + c) % fallbackPalette.length];
            red = fb[0];
            green = fb[1];
            blue = fb[2];
          }

          const tx = dest.x + (c + 0.5) * cellW;
          const ty = dest.y + (r + 0.5) * cellH;

          // Starting scatter right inside the glowing white gift box
          const sx = ox + (Math.random() - 0.5) * 34;
          const sy = oy + (Math.random() - 0.5) * 24;

          // Graceful arched Bezier control point sweeping up and across toward the right panel!
          const midX = (sx + tx) * 0.5 + (Math.random() - 0.5) * Math.min(220, width * 0.24);
          const archLift = (isCompact ? 90 : 170) + Math.random() * 140;
          const midY = Math.min(sy, ty) - archLift + (Math.random() - 0.5) * 130;

          // Stagger departure subtly by vertical/radial wave so it flows like a living river of light!
          const waveNorm = (c / cols) * 0.45 + (r / rows) * 0.35 + Math.random() * 0.2;
          const delay = waveNorm * 460; // ms
          const duration = 980 + Math.random() * 440; // ms

          swarm.push({
            sx,
            sy,
            cx: midX,
            cy: midY,
            tx,
            ty,
            r: red,
            g: green,
            b: blue,
            delay,
            duration,
            size: baseDotSize * (0.85 + Math.random() * 0.42),
            swirlAmp: (Math.random() - 0.5) * 26,
            swirlFreq: 2.5 + Math.random() * 3.5,
            isGlint: Math.random() < 0.08,
          });
        }
      }

      animStart = performance.now();
      if (!rafId) {
        rafId = requestAnimationFrame(tick);
      }
    }

    function tick(now) {
      ctx.clearRect(0, 0, width, height);

      // 1. Update any scattering dust from the previous photo
      for (let i = scatterDust.length - 1; i >= 0; i--) {
        const d = scatterDust[i];
        d.x += d.vx;
        d.y += d.vy;
        d.vx *= 0.96;
        d.vy *= 0.96;
        d.life -= 1;
        if (d.life <= 0) {
          scatterDust.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = (d.life / d.maxLife) * d.alpha;
        ctx.fillStyle = d.color;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.size, 0, Math.PI * 2);
        ctx.fill();
      }

      // 2. Animate the flying color-sampled photo particle swarm
      const elapsed = now - animStart;
      // Trigger smooth real-photo crystallization crossfade right as particles finish locking in (~1.52s)
      if (!crystallized && elapsed >= 1520) {
        crystallized = true;
        if (typeof currentOnCrystallize === 'function') {
          currentOnCrystallize();
        }
      }

      // After crystallization completes (~2.25s), smoothly dissolve remaining overlay particles
      const fadeOut = elapsed > 1650 ? Math.max(0, 1 - (elapsed - 1650) / 620) : 1;

      if (swarm.length > 0 && fadeOut > 0.01) {
        for (let i = 0; i < swarm.length; i++) {
          const p = swarm[i];
          const localT = (elapsed - p.delay) / p.duration;
          if (localT <= 0) continue;

          const clamped = localT >= 1 ? 1 : localT;
          // Smooth quintic ease-out so particles swoop fast and settle magnetically into exact pixels!
          const ease = 1 - Math.pow(1 - clamped, 3.2);
          const inv = 1 - ease;

          // Quadratic Bezier flight path + gentle fading spiral swirl
          const swirl = Math.sin(clamped * Math.PI * p.swirlFreq) * p.swirlAmp * inv;
          const x = inv * inv * p.sx + 2 * inv * ease * p.cx + ease * ease * p.tx + swirl * 0.45;
          const y = inv * inv * p.sy + 2 * inv * ease * p.cy + ease * ease * p.ty + swirl;

          // Transition particle tint from bright golden-white stardust (at launch) -> exact photo RGB pixel (on arrival)!
          const colorBlend = Math.min(1, ease * 1.25);
          const cr = Math.round(255 * (1 - colorBlend) + p.r * colorBlend);
          const cg = Math.round(240 * (1 - colorBlend) + p.g * colorBlend);
          const cb = Math.round(205 * (1 - colorBlend) + p.b * colorBlend);

          const alpha = Math.min(1, clamped * 3.5) * fadeOut;
          const sz = clamped < 0.85 ? p.size * (0.7 + 0.45 * (1 - ease)) : p.size;

          ctx.globalAlpha = alpha;
          ctx.fillStyle = `rgb(${cr},${cg},${cb})`;
          ctx.fillRect(x - sz * 0.5, y - sz * 0.5, sz, sz);

          // Tiny bright stardust sparkle glints mid-flight
          if (p.isGlint && clamped > 0.08 && clamped < 0.88) {
            ctx.globalAlpha = alpha * 0.78;
            ctx.fillStyle = '#FFFFFF';
            ctx.fillRect(x - 1.2, y - 1.2, 2.4, 2.4);
          }
        }
      }

      ctx.globalAlpha = 1;

      if (fadeOut <= 0.01 && scatterDust.length === 0) {
        swarm = [];
        stopLoop();
        return;
      }

      rafId = requestAnimationFrame(tick);
    }

    return {
      launchAssembly,
      burstOldPhotoToDust,
      destroy() {
        stopLoop();
        window.removeEventListener('resize', onResize);
      },
    };
  }

  /* ------------------------------------------------------------------------
     MAIN STAGE 5 CONTROLLER
     ------------------------------------------------------------------------ */
  function renderStage5(mountEl, ctx) {
    ensureStage5PhotosPreloaded();
    let timers = [];
    let stopSky = null;
    let stopTree3D = null;
    let swarmEngine = null;
    let scratchLayerEl = null;
    let scratchListenersCleanup = null;
    let sceneShellEl = null;
    let particleCanvasEl = null;
    let zoomOverlayEl = null;

    function addTimer(fn, delay) {
      const id = setTimeout(fn, delay);
      timers.push(id);
      return id;
    }

    function cleanupOverlays() {
      document.body.classList.remove('is-scene3d-active');
      if (stopSky) {
        stopSky();
        stopSky = null;
      }
      if (stopTree3D) {
        stopTree3D();
        stopTree3D = null;
      }
      if (swarmEngine) {
        swarmEngine.destroy();
        swarmEngine = null;
      }
      if (scratchListenersCleanup) {
        scratchListenersCleanup();
        scratchListenersCleanup = null;
      }
      if (scratchLayerEl) {
        scratchLayerEl.remove();
        scratchLayerEl = null;
      }
      if (particleCanvasEl) {
        particleCanvasEl.remove();
        particleCanvasEl = null;
      }
      if (sceneShellEl) {
        sceneShellEl.remove();
        sceneShellEl = null;
      }
      if (zoomOverlayEl) {
        zoomOverlayEl.remove();
        zoomOverlayEl = null;
      }
    }

    function cleanup() {
      timers.forEach((id) => clearTimeout(id));
      timers = [];
      cleanupOverlays();
    }

    /* ======================================================================
       BƯỚC 5.1: TẤM THIỆP GIÁNG SINH DỊU DÀNG (Chữ chạy nhẹ nhàng + Music Box)
       ====================================================================== */
    function showNoelLetter() {
      cleanup();
      ctx.setProgress(5, 'Chặng 5/5 • Thiệp Giáng sinh');

      if (global.SoundFX && !global.SoundFX.isMusicPlaying()) {
        global.SoundFX.startMusicBox();
      }

      mountEl.innerHTML = `
        <section class="noel-letter-stage" aria-label="Tấm thiệp Giáng sinh gửi Anh Thư">
          <div class="noel-letter-card">
            <div class="letter-top-ornament">
              <span class="chapter-badge">💌 Thiệp Giáng sinh dịu dàng</span>
              <div class="music-badge" style="position:static;" title="Đang phát nhạc nền">
                <div class="music-bars" aria-hidden="true"><span></span><span></span><span></span></div>
                <span>Đang phát nhạc ♫</span>
              </div>
            </div>

            <h1 class="letter-heading-script">Merry Christmas ✨</h1>

            <div class="letter-body" id="letter-body"></div>

            <div class="letter-cta-slot" id="letter-cta-slot"></div>
          </div>
        </section>
      `;

      const bodyEl = mountEl.querySelector('#letter-body');
      const ctaSlot = mountEl.querySelector('#letter-cta-slot');

      let charIndex = 0;
      let finishedTyping = false;

      function revealFinalButton() {
        if (finishedTyping) return;
        finishedTyping = true;
        bodyEl.textContent = LETTER_TEXT;

        ctaSlot.innerHTML = `
          <button type="button" class="btn btn-surprise-final" id="btn-final-surprise">
            <span>❄️ Vẫn còn bất ngờ cuối cùng, mở ngay!</span>
          </button>
        `;

        ctaSlot.querySelector('#btn-final-surprise').addEventListener('click', () => {
          SoundFX.playSnowWhoosh();
          launchSnowScratchAnd3DScene();
        });
      }

      function typeStep() {
        if (finishedTyping) return;
        charIndex += 2;
        if (charIndex >= LETTER_TEXT.length) {
          revealFinalButton();
          return;
        }
        bodyEl.innerHTML =
          LETTER_TEXT.slice(0, charIndex).replace(/\n/g, '<br />') +
          '<span class="letter-cursor" aria-hidden="true"></span>';

        const ch = LETTER_TEXT[charIndex - 1];
        const delay = ch === '\n' ? 190 : ch === '.' || ch === '!' || ch === ',' ? 110 : 34;
        addTimer(typeStep, delay);
      }

      bodyEl.addEventListener('click', () => {
        if (!finishedTyping) {
          SoundFX.playClick();
          revealFinalButton();
        }
      });

      addTimer(typeStep, 320);
    }

    /* ======================================================================
       BƯỚC 5.2, 5.3 & 5.4: PHỦ TUYẾT CÀO -> 3D TREE -> PARTICLE PHOTO ASSEMBLY
       ====================================================================== */
    function launchSnowScratchAnd3DScene() {
      cleanup();
      ctx.setProgress(5, 'Chặng 5/5 • Gạt tuyết mở quà');
      mountEl.innerHTML = '';

      const gustEl = document.createElement('div');
      gustEl.className = 'snow-gust-veil';
      document.body.appendChild(gustEl);
      addTimer(() => gustEl.remove(), 800);

      mount3DChristmasWorld();

      mountSnowScratchLayer(() => {
        ctx.setProgress(5, 'Chặng 5/5 • Cây thông 3D ✨');
      });
    }

    function mountSnowScratchLayer(onMelted) {
      scratchLayerEl = document.createElement('div');
      scratchLayerEl.className = 'snow-scratch-layer';
      scratchLayerEl.innerHTML = `
        <canvas id="scratch-canvas" aria-label="Lớp tuyết trắng cần gạt đi"></canvas>
        <div class="scratch-hint-overlay" id="scratch-hint">
          <div class="scratch-hand-anim" aria-hidden="true">👆</div>
          <p class="scratch-hint-text">
            Ối, tuyết rơi dày che mất quà rồi! Cậu lấy ngón tay (hoặc chuột) vuốt nhẹ để gạt lớp tuyết đi nhé ❄️
          </p>
        </div>
        <div class="scratch-progress-chip" id="scratch-chip">❄️ Vuốt nhẹ để gạt tuyết: 0%</div>
      `;
      document.body.appendChild(scratchLayerEl);

      requestAnimationFrame(() => {
        if (scratchLayerEl) scratchLayerEl.classList.add('is-active');
      });

      const canvas = scratchLayerEl.querySelector('#scratch-canvas');
      const hintEl = scratchLayerEl.querySelector('#scratch-hint');
      const chipEl = scratchLayerEl.querySelector('#scratch-chip');
      const sctx = canvas.getContext('2d');

      const GRID_W = 48;
      const GRID_H = 32;
      const totalCells = GRID_W * GRID_H;
      const clearedGrid = new Uint8Array(totalCells);
      let clearedCount = 0;
      let melted = false;
      let lastPos = null;
      let strokeCounter = 0;

      let vw = window.innerWidth;
      let vh = window.innerHeight;

      function paintSnowBlanket() {
        vw = window.innerWidth;
        vh = window.innerHeight;
        canvas.width = vw;
        canvas.height = vh;

        sctx.globalCompositeOperation = 'source-over';
        const grad = sctx.createRadialGradient(
          vw * 0.5,
          vh * 0.35,
          vw * 0.08,
          vw * 0.5,
          vh * 0.5,
          Math.max(vw, vh) * 0.85
        );
        grad.addColorStop(0, '#FFFFFF');
        grad.addColorStop(0.55, '#F0F6FC');
        grad.addColorStop(1, '#DCEAF7');
        sctx.fillStyle = grad;
        sctx.fillRect(0, 0, vw, vh);

        for (let i = 0; i < 240; i++) {
          const x = Math.random() * vw;
          const y = Math.random() * vh;
          const r = 1 + Math.random() * 4.5;
          sctx.fillStyle =
            i % 3 === 0 ? 'rgba(182, 212, 238, 0.28)' : 'rgba(255, 255, 255, 0.85)';
          sctx.beginPath();
          sctx.arc(x, y, r, 0, Math.PI * 2);
          sctx.fill();
        }

        sctx.strokeStyle = 'rgba(170, 206, 236, 0.34)';
        sctx.lineWidth = 1.4;
        for (let i = 0; i < 24; i++) {
          const fx = Math.random() * vw;
          const fy = Math.random() * vh;
          const fr = 10 + Math.random() * 14;
          sctx.save();
          sctx.translate(fx, fy);
          sctx.rotate(Math.random() * Math.PI);
          for (let b = 0; b < 3; b++) {
            sctx.beginPath();
            sctx.moveTo(-fr, 0);
            sctx.lineTo(fr, 0);
            sctx.stroke();
            sctx.rotate(Math.PI / 3);
          }
          sctx.restore();
        }
      }

      paintSnowBlanket();

      const brushRadius = Math.max(46, Math.min(68, Math.min(vw, vh) * 0.095));

      function markGridDisc(x, y, rad) {
        const gxMin = Math.max(0, Math.floor(((x - rad) / vw) * GRID_W));
        const gxMax = Math.min(GRID_W - 1, Math.floor(((x + rad) / vw) * GRID_W));
        const gyMin = Math.max(0, Math.floor(((y - rad) / vh) * GRID_H));
        const gyMax = Math.min(GRID_H - 1, Math.floor(((y + rad) / vh) * GRID_H));
        const radSq = rad * rad;

        for (let gy = gyMin; gy <= gyMax; gy++) {
          const cy = ((gy + 0.5) / GRID_H) * vh;
          for (let gx = gxMin; gx <= gxMax; gx++) {
            const idx = gy * GRID_W + gx;
            if (clearedGrid[idx]) continue;
            const cx = ((gx + 0.5) / GRID_W) * vw;
            const dx = cx - x;
            const dy = cy - y;
            if (dx * dx + dy * dy <= radSq) {
              clearedGrid[idx] = 1;
              clearedCount += 1;
            }
          }
        }
      }

      function eraseAt(x, y) {
        if (melted) return;

        sctx.save();
        sctx.globalCompositeOperation = 'destination-out';
        const brush = sctx.createRadialGradient(x, y, brushRadius * 0.25, x, y, brushRadius);
        brush.addColorStop(0, 'rgba(0,0,0,1)');
        brush.addColorStop(0.7, 'rgba(0,0,0,0.92)');
        brush.addColorStop(1, 'rgba(0,0,0,0)');
        sctx.fillStyle = brush;
        sctx.beginPath();
        sctx.arc(x, y, brushRadius, 0, Math.PI * 2);
        sctx.fill();
        sctx.restore();

        markGridDisc(x, y, brushRadius * 0.85);

        strokeCounter += 1;
        if (strokeCounter % 5 === 0) {
          SnowFX.snowPuff(x, y, 4);
        }

        const pct = Math.min(100, Math.round((clearedCount / totalCells) * 100));
        if (pct > 6 && hintEl) {
          hintEl.classList.add('is-dimmed');
        }
        if (chipEl) {
          chipEl.textContent = `❄️ Đang gạt tuyết: ${Math.min(99, Math.round((pct / 56) * 100))}%`;
        }

        if (pct >= 56 && !melted) {
          triggerAutoMelt();
        }
      }

      function swipeTo(x, y) {
        if (melted) return;
        if (!lastPos) {
          eraseAt(x, y);
          lastPos = { x, y };
          return;
        }
        const dx = x - lastPos.x;
        const dy = y - lastPos.y;
        const dist = Math.hypot(dx, dy);
        const step = brushRadius * 0.35;
        if (dist < 4) return;

        const steps = Math.max(1, Math.ceil(dist / step));
        for (let i = 1; i <= steps; i++) {
          eraseAt(lastPos.x + (dx * i) / steps, lastPos.y + (dy * i) / steps);
          if (melted) break;
        }
        lastPos = { x, y };
      }

      function triggerAutoMelt() {
        melted = true;
        SoundFX.playSnowMelt();
        if (chipEl) chipEl.textContent = '✨ Tuyết tan rồi! Chào đón đêm Giáng sinh 3D!';

        SnowFX.sparkle(vw * 0.32, vh * 0.42, 26, ['#FFE082', '#FFFFFF', '#A8E4FF', '#9ED2B5']);
        SnowFX.sparkle(vw * 0.68, vh * 0.48, 26, ['#FFE082', '#FFFFFF', '#A8E4FF', '#9ED2B5']);

        if (scratchLayerEl) {
          scratchLayerEl.classList.add('is-melting');
        }

        addTimer(() => {
          if (scratchListenersCleanup) {
            scratchListenersCleanup();
            scratchListenersCleanup = null;
          }
          if (scratchLayerEl) {
            scratchLayerEl.remove();
            scratchLayerEl = null;
          }
          if (typeof onMelted === 'function') onMelted();
        }, 920);
      }

      const onMouseMove = (e) => swipeTo(e.clientX, e.clientY);
      const onMouseLeave = () => { lastPos = null; };
      const onTouchStart = (e) => {
        if (e.touches && e.touches[0]) {
          lastPos = null;
          swipeTo(e.touches[0].clientX, e.touches[0].clientY);
        }
      };
      const onTouchMove = (e) => {
        if (e.touches && e.touches[0]) {
          e.preventDefault();
          swipeTo(e.touches[0].clientX, e.touches[0].clientY);
        }
      };
      const onTouchEnd = () => { lastPos = null; };

      canvas.addEventListener('mousemove', onMouseMove);
      canvas.addEventListener('mouseleave', onMouseLeave);
      canvas.addEventListener('touchstart', onTouchStart, { passive: true });
      canvas.addEventListener('touchmove', onTouchMove, { passive: false });
      canvas.addEventListener('touchend', onTouchEnd);

      scratchListenersCleanup = () => {
        canvas.removeEventListener('mousemove', onMouseMove);
        canvas.removeEventListener('mouseleave', onMouseLeave);
        canvas.removeEventListener('touchstart', onTouchStart);
        canvas.removeEventListener('touchmove', onTouchMove);
        canvas.removeEventListener('touchend', onTouchEnd);
      };
    }

    function mount3DChristmasWorld() {
      let openedCount = 0;
      let activePhotoIdx = -1; // -1 = showing initial Christmas wishes; 0..3 = showing photo
      let reviewCursor = 0;
      let celebrationShown = false;
      let isAssembling = false;

      document.body.classList.add('is-scene3d-active');

      const musicOnNow = global.SoundFX ? global.SoundFX.isEnabled() : true;

      sceneShellEl = document.createElement('div');
      sceneShellEl.className = 'scene3d-shell';
      sceneShellEl.innerHTML = `
        <canvas id="sky3d-canvas" class="sky3d-canvas" aria-hidden="true"></canvas>
        <div class="scene3d-aurora" aria-hidden="true"></div>
        ${getLowPolyMountainsSvg()}

        <div class="scene3d-content">
          <div class="scene3d-main-grid">
            <!-- LEFT: Tall Glowing 3D Spiral-Ribbon Particle Tree + White Gift Box -->
            <div class="tree3d-column">
              <canvas id="tree3d-canvas" aria-label="Cây thông Noel 3D tạo từ hàng ngàn hạt sáng xoay chậm"></canvas>

              <div class="white-gift-anchor">
                <button
                  type="button"
                  class="white-gift-btn"
                  id="white-gift-btn"
                  aria-label="Bấm vào khối hộp quà màu trắng dưới gốc cây thông"
                >
                  <span class="white-gift-glow" aria-hidden="true"></span>
                  ${getWhiteGiftBoxSvg()}
                </button>
                <button type="button" class="white-gift-label" id="white-gift-label">
                  🎁 Bấm vào hộp quà (0/4)
                </button>
              </div>
            </div>

            <!-- RIGHT: Hanging Top Garland + Dynamic Slot (Old Christmas Wishes -> Particle-Assembled Photo + Wish!) -->
            <div class="wish3d-column">
              ${getRightGarlandSvg()}

              <div class="wish3d-stage-slot" id="wish3d-stage-slot">
                <!-- Initial Christmas Wishes View (Dissolves gracefully when gift box is clicked!) -->
                <div class="wish3d-initial-view" id="wish3d-initial-view">
                  <div class="wish3d-text-block">
                    <h1 class="merry-script-title">Merry Christmas</h1>
                    <div class="merry-for-tag">for Anh Thư</div>
                    <h2 class="merry-vn-title">Giáng Sinh An Lành!</h2>
                    <p class="merry-short-wishes">
                      Mong mùa đông này, yêu thương và may mắn luôn bên cậu,<br />
                      dù tương lai có ra sao, chỉ cần bình an là đủ.<br />
                      Chúc cậu luôn mỉm cười, một mùa đông thật ấm áp.
                    </p>
                    ${getHolidayIconsRowHtml()}
                  </div>
                </div>

                <!-- Particle-Assembled Gift Photo & Tender Wish View (Replaces old wishes right here!) -->
                <div class="wish3d-gift-view" id="wish3d-gift-view" aria-live="polite">
                  <div class="gift-reveal-top-bar">
                    <span class="gift-reveal-badge" id="gift-reveal-badge">✨ Món quà 1/4</span>
                    <button type="button" class="gift-back-wishes-btn" id="btn-back-to-wishes" title="Xem lại lời chúc Giáng sinh">
                      🎄 Lời chúc
                    </button>
                  </div>

                  <div class="assembled-photo-frame" id="assembled-photo-frame" title="Chạm vào ảnh để phóng to">
                    <span class="photo-corner-sparkle tl" aria-hidden="true">✦</span>
                    <span class="photo-corner-sparkle br" aria-hidden="true">✦</span>
                    <img class="assembled-photo-img" id="assembled-photo-img" src="" alt="Ảnh kỷ niệm Giáng sinh của Anh Thư" />
                  </div>

                  <p class="gift-reveal-wish" id="gift-reveal-wish"></p>

                  <div class="gift-reveal-controls" id="gift-reveal-controls"></div>
                </div>
              </div>
            </div>
          </div>

          <!-- BOTTOM: Glowing Royal-Indigo Neon Wish Pill -->
          <div class="scene3d-bottom-row">
            <div class="glowing-wish-pill">
              Chúc Anh Thư một mùa Giáng Sinh thật ấm áp và dịu dàng ✨
            </div>
          </div>
        </div>
      `;
      document.body.appendChild(sceneShellEl);

      // Full-screen Particle Swarm Flight Canvas (flies color pixels from white gift box -> right photo frame!)
      particleCanvasEl = document.createElement('canvas');
      particleCanvasEl.id = 'photo-particle-canvas';
      particleCanvasEl.className = 'photo-particle-canvas';
      particleCanvasEl.setAttribute('aria-hidden', 'true');
      document.body.appendChild(particleCanvasEl);

      // Optional subtle click-to-zoom lightbox if she taps the assembled photo to admire it bigger
      zoomOverlayEl = document.createElement('div');
      zoomOverlayEl.className = 'photo-zoom-lightbox';
      zoomOverlayEl.innerHTML = `
        <img class="photo-zoom-img" id="photo-zoom-img" src="" alt="Xem ảnh lớn" />
        <span class="photo-zoom-hint">Chạm bất kỳ đâu để đóng ✨</span>
      `;
      document.body.appendChild(zoomOverlayEl);

      // Initialize engines (Live Ethereal Aurora Sky + Tall Sparkling 3D Tree + Particle Swarm!)
      const skyCanvas = sceneShellEl.querySelector('#sky3d-canvas');
      const treeCanvas = sceneShellEl.querySelector('#tree3d-canvas');
      stopSky = startAuroraSkyEngine(skyCanvas);
      stopTree3D = start3DTreeEngine(treeCanvas);
      swarmEngine = createParticleSwarmEngine(particleCanvasEl);

      const giftBtn = sceneShellEl.querySelector('#white-gift-btn');
      const giftLabel = sceneShellEl.querySelector('#white-gift-label');
      const initialView = sceneShellEl.querySelector('#wish3d-initial-view');
      const giftView = sceneShellEl.querySelector('#wish3d-gift-view');
      const revealBadge = sceneShellEl.querySelector('#gift-reveal-badge');
      const photoFrame = sceneShellEl.querySelector('#assembled-photo-frame');
      const photoImg = sceneShellEl.querySelector('#assembled-photo-img');
      const revealWish = sceneShellEl.querySelector('#gift-reveal-wish');
      const revealControls = sceneShellEl.querySelector('#gift-reveal-controls');
      const backToWishesBtn = sceneShellEl.querySelector('#btn-back-to-wishes');
      const zoomImg = zoomOverlayEl.querySelector('#photo-zoom-img');

      // Return to original Christmas wishes gently if she clicks "🎄 Lời chúc"
      backToWishesBtn.addEventListener('click', () => {
        SoundFX.playClick();
        if (activePhotoIdx >= 0) {
          swarmEngine.burstOldPhotoToDust(photoFrame.getBoundingClientRect());
        }
        activePhotoIdx = -1;
        giftView.classList.remove('is-visible', 'is-crystallized');
        initialView.classList.remove('is-hidden');
      });

      // Tap assembled photo to view full-size gently
      photoFrame.addEventListener('click', () => {
        if (activePhotoIdx < 0 || !giftView.classList.contains('is-crystallized')) return;
        SoundFX.playClick();
        zoomImg.src = POLAROID_GIFTS[activePhotoIdx].src;
        zoomOverlayEl.classList.add('is-open');
      });
      zoomOverlayEl.addEventListener('click', () => {
        zoomOverlayEl.classList.remove('is-open');
      });

      function updateGiftLabel() {
        if (openedCount >= POLAROID_GIFTS.length) {
          giftLabel.textContent = '✨ Xem lại quà (4/4)';
          giftLabel.classList.add('is-complete');
        } else {
          giftLabel.textContent = `🎁 Bấm vào hộp quà (${openedCount}/4)`;
        }
      }

      function renderRightGiftControls(currentIdx) {
        if (openedCount < POLAROID_GIFTS.length) {
          revealControls.innerHTML = `
            <button type="button" class="gift-next-inline-btn" id="btn-next-gift-inline">
              <span>🎁 Mở tiếp món quà ${openedCount + 1}/4 ✨</span>
            </button>
          `;
          revealControls.querySelector('#btn-next-gift-inline').addEventListener('click', () => {
            triggerGiftParticleFlight();
          });
        } else {
          revealControls.innerHTML = `
            <div class="gift-dot-switcher" aria-label="Chọn ảnh kỷ niệm">
              ${POLAROID_GIFTS.map(
            (_, idx) => `
                  <button
                    type="button"
                    class="gift-dot-btn ${idx === currentIdx ? 'is-active' : ''}"
                    data-gidx="${idx}"
                  >Ảnh ${idx + 1}</button>
                `
          ).join('')}
            </div>
          `;
          revealControls.querySelectorAll('.gift-dot-btn').forEach((btn) => {
            btn.addEventListener('click', () => {
              const target = Number(btn.getAttribute('data-gidx'));
              if (target === activePhotoIdx && !isAssembling) return;
              reviewCursor = (target + 1) % POLAROID_GIFTS.length;
              triggerGiftParticleFlight(target);
            });
          });
        }
      }

      function triggerGiftParticleFlight(explicitIndex) {
        if (isAssembling) return;
        isAssembling = true;

        let targetIndex;
        if (typeof explicitIndex === 'number') {
          targetIndex = explicitIndex;
        } else if (openedCount < POLAROID_GIFTS.length) {
          targetIndex = openedCount;
          openedCount += 1;
        } else {
          targetIndex = reviewCursor;
          reviewCursor = (reviewCursor + 1) % POLAROID_GIFTS.length;
        }

        const prevPhotoRect =
          activePhotoIdx >= 0 ? photoFrame.getBoundingClientRect() : null;
        activePhotoIdx = targetIndex;
        const gift = POLAROID_GIFTS[targetIndex];

        // 1. Shake the glowing white gift box & play magical sparkle chime!
        giftBtn.classList.remove('is-bursting');
        void giftBtn.offsetWidth;
        giftBtn.classList.add('is-bursting');

        SoundFX.playPolaroidOpen();
        const originRect = giftBtn.getBoundingClientRect();
        SnowFX.sparkle(
          originRect.left + originRect.width / 2,
          originRect.top + originRect.height / 2,
          28,
          ['#FFFFFF', '#FFE082', '#A8E4FF', '#FFB8D2', '#9ED2B5']
        );

        updateGiftLabel();

        // 2. Dissolve the old Christmas wishes away on the right side & prepare empty frame for particle landing!
        initialView.classList.add('is-hidden');
        giftView.classList.remove('is-crystallized');
        giftView.classList.add('is-visible');

        revealBadge.textContent = `✨ ${gift.title}`;
        photoImg.src = gift.src;
        photoImg.alt = `Ảnh kỷ niệm ${targetIndex + 1}/4 của Anh Thư`;
        revealWish.textContent = `"${gift.wish}"`;
        renderRightGiftControls(targetIndex);

        // On mobile stacked layout, gently scroll so the target photo region is clearly in view
        if (window.innerWidth <= 860) {
          addTimer(() => {
            photoFrame.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }, 120);
        }

        // Wait 1 frame so layout calculates exact right-side photo box coordinates, then launch thousands of color particles!
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            const targetRect = photoFrame.getBoundingClientRect();
            const imgs = ensureStage5PhotosPreloaded();
            const preloadedImg = imgs[targetIndex];
            const imgToSample =
              preloadedImg && preloadedImg.complete && preloadedImg.naturalWidth > 0
                ? preloadedImg
                : photoImg;

            swarmEngine.launchAssembly(
              imgToSample,
              originRect,
              targetRect,
              prevPhotoRect,
              () => {
                // Particles have assembled! Crystallize the sharp photo + glowing tender wish smoothly!
                giftView.classList.add('is-crystallized');
                isAssembling = false;

                // Subtle sparkle halo around newly crystallized photo
                const freshRect = photoFrame.getBoundingClientRect();
                SnowFX.sparkle(
                  freshRect.left + freshRect.width * 0.5,
                  freshRect.top + freshRect.height * 0.5,
                  18,
                  ['#FFFFFF', '#FFE082', '#B5E4FF']
                );

                // If Anh Thư just finished opening all 4/4 gifts, fire joyous celebration confetti!
                if (openedCount >= POLAROID_GIFTS.length && !celebrationShown) {
                  celebrationShown = true;
                  addTimer(() => {
                    SoundFX.playPopCelebration();
                    const treeRect = treeCanvas.getBoundingClientRect();
                    SnowFX.celebrate(
                      treeRect.left + treeRect.width * 0.5,
                      treeRect.top + treeRect.height * 0.45
                    );
                  }, 320);
                }
              }
            );
          });
        });
      }

      giftBtn.addEventListener('click', () => triggerGiftParticleFlight());
      giftLabel.addEventListener('click', () => triggerGiftParticleFlight());
    }

    showNoelLetter();

    return {
      cleanup,
    };
  }

  global.Stage5 = {
    render: renderStage5,
  };
})(window);
