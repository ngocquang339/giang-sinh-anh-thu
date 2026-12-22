/* ==========================================================================
   CHẶNG 5 (BẢN MỚI): THIỆP NOEL, CÀO TUYẾT & CÂY THÔNG 3D CHỨA 4 MÓN QUÀ
   - Bước 5.1: Tấm Thiệp Giáng Sinh Dịu Dàng (chữ chạy nhẹ nhàng + Music Box)
   - Bước 5.2: Phủ Tuyết Toàn Màn Hình & Cào Tuyết (tự tan mượt ở ~56%)
   - Bước 5.3: Không Gian Đêm Noel 3D (Cực quang, Núi tuyết xanh trầm, Cây thông 3D hạt sáng xoay chậm, Khối quà trắng phát sáng)
   - Bước 5.4: 4 Lần Chạm Khối Quà Trắng -> 4 Ảnh Polaroid (anh1..anh4.png) & Lời chúc
   ========================================================================== */
(function (global) {
  'use strict';

  // 👉 BẠN CÓ THỂ THAY LINK MESSENGER HOẶC ZALO CỦA BẠN TẠI ĐÂY:
  const CONTACT_LINK = 'https://m.me/Ngọc Quang';

  const LETTER_TEXT =
    'Gửi Anh Thư,\n\n' +
    'Giáng sinh an lành nhé! Cảm ơn cậu vì năm nay đã ở đây, chịu nghe mấy câu chuyện xàm xí của tớ và mang lại siêu nhiều năng lượng vui vẻ.\n\n' +
    'Mùa đông hay làm người ta dễ thấy mệt và muốn được chiều chuộng hơn một xíu. Nên ở cạnh bạn thân như tớ, cậu cứ thoải mái nhõng nhẽo, mè nheo bất cứ lúc nào nhé — tính cách đó của cậu siêu dễ thương luôn ấy. Mong mọi điều nhẹ nhàng và ngọt ngào nhất sẽ luôn đến với Anh Thư!\n\n' +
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
        'Món quà thứ hai: Đặc quyền dành riêng cho Anh Thư — bất cứ lúc nào thấy mệt, tủi thân hay đơn giản là muốn mè nheo một chút, cứ nhắn cho tớ nhé. Bạn thân trực chiến nghe cậu nhõng nhẽo 24/7!',
    },
    {
      src: 'anh3.png',
      title: 'Món quà 3/4 • Chúc cậu bình an ❄️',
      wish:
        'Món quà thứ ba: Chúc cậu mùa đông này luôn mặc đủ ấm, ăn thật ngon, ngủ thật sâu, gặp toàn những người tử tế và mọi chuyện buồn cứ tự động né cậu ra xa thật xa.',
    },
    {
      src: 'anh4.png',
      title: 'Món quà 4/4 • Voucher Trà Mãng Cầu 🧋',
      wish:
        'Món quà cuối cùng (nhưng xịn nhất): Cảm ơn Anh Thư vì đã là một người bạn cực kỳ tuyệt vời! Mở xong 4 ảnh rồi thì chụp màn hình lại gửi tớ để đổi ngay 01 ly Trà Mãng Cầu size lớn full topping (hoặc món nóng nếu cậu sợ lạnh) nhé! Merry Christmas! 🧋🎄',
    },
  ];

  // Preload 4 Polaroid photos gently so gift reveal is instant
  POLAROID_GIFTS.forEach((item) => {
    const img = new Image();
    img.src = item.src;
  });

  /* ------------------------------------------------------------------------
     SVG HELPERS FOR STEP 5.3 (Matching the Reference 3D Night Scene!)
     ------------------------------------------------------------------------ */
  function getLowPolyMountainsSvg() {
    return `
      <svg class="scene3d-mountains" viewBox="0 0 1440 320" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="mtnFloor" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#173459" stop-opacity="0.92" />
            <stop offset="45%" stop-color="#0D1F38" stop-opacity="0.98" />
            <stop offset="100%" stop-color="#050B16" stop-opacity="1" />
          </linearGradient>
        </defs>
        <!-- Back soft blue mountain ridges -->
        <polygon points="0,210 110,122 250,198" fill="#18365E" />
        <polygon points="110,122 250,198 185,220" fill="#275285" />
        <polygon points="210,205 375,112 520,206" fill="#132B4C" />
        <polygon points="375,112 520,206 435,222" fill="#244B7A" />
        <polygon points="480,215 680,126 835,212" fill="#17345A" />
        <polygon points="680,126 835,212 752,226" fill="#29558A" />
        <polygon points="790,215 995,114 1165,205" fill="#152F52" />
        <polygon points="995,114 1165,205 1070,224" fill="#2B5B92" />
        <polygon points="1120,208 1300,104 1440,194 1440,230" fill="#18365E" />
        <polygon points="1300,104 1440,194 1356,222" fill="#31669E" />

        <!-- Foreground faceted low-poly mountain peaks -->
        <polygon points="0,248 165,152 315,248" fill="#1C3F6D" />
        <polygon points="165,152 315,248 212,256" fill="#376FA8" />
        <polygon points="260,252 465,168 640,252" fill="#143054" />
        <polygon points="465,168 640,252 536,260" fill="#2C5E94" />
        <polygon points="605,254 810,162 985,254" fill="#193A63" />
        <polygon points="810,162 985,254 892,262" fill="#3469A0" />
        <polygon points="945,254 1165,148 1345,254" fill="#163358" />
        <polygon points="1165,148 1345,254 1242,262" fill="#3871AA" />
        <polygon points="1285,254 1410,164 1440,195 1440,260" fill="#244E80" />

        <!-- Subtle icy moonlight ridge glints -->
        <polyline points="0,210 110,122 250,198 375,112 520,206 680,126 835,212 995,114 1165,205 1300,104 1440,194"
          fill="none" stroke="rgba(165, 214, 255, 0.28)" stroke-width="1.4" />

        <!-- Snowfield ground plane -->
        <path d="M0,242 Q360,224 720,242 T1440,236 L1440,320 L0,320 Z" fill="url(#mtnFloor)" />
      </svg>
    `;
  }

  function getRightGarlandSvg() {
    return `
      <svg class="right-garland-svg" viewBox="0 0 430 84" aria-hidden="true">
        <!-- Draped glowing string -->
        <path d="M6,10 Q112,38 218,16 T424,14" fill="none" stroke="rgba(220, 236, 255, 0.55)" stroke-width="1.8" />

        <!-- Tiny fairy dots along string -->
        <g fill="#FFE8A3">
          <circle cx="48" cy="21" r="2.8" />
          <circle cx="115" cy="25" r="3" />
          <circle cx="182" cy="20" r="2.6" />
          <circle cx="255" cy="18" r="3" />
          <circle cx="328" cy="24" r="2.8" />
          <circle cx="395" cy="18" r="2.8" />
        </g>

        <!-- Charm 1: Pink Santa Hat -->
        <g class="garland-charm" transform="translate(56, 22)">
          <line x1="0" y1="0" x2="0" y2="12" stroke="rgba(255,255,255,0.5)" stroke-width="1.4" />
          <path d="M-14,34 C-12,18 -2,10 8,14 C14,16 16,24 14,34 Z" fill="#E87EA1" stroke="#FFF4F8" stroke-width="1.6" />
          <rect x="-16" y="31" width="32" height="7" rx="3.5" fill="#FFFDF9" />
          <circle cx="12" cy="14" r="4" fill="#FFFDF9" />
        </g>

        <!-- Charm 2: Knitted Berry Stocking -->
        <g class="garland-charm c2" transform="translate(158, 22)">
          <line x1="0" y1="0" x2="0" y2="10" stroke="rgba(255,255,255,0.5)" stroke-width="1.4" />
          <rect x="-8" y="10" width="16" height="6" rx="3" fill="#FFFDF9" />
          <path d="M-7,16 L7,16 L7,34 C7,40 1,43 -6,42 C-12,41 -14,36 -10,32 L-7,29 Z" fill="#D56C9E" stroke="#FFE9F4" stroke-width="1.5" />
        </g>

        <!-- Charm 3: Icy Crystal Snowflake -->
        <g class="garland-charm c3" transform="translate(248, 19)">
          <line x1="0" y1="0" x2="0" y2="13" stroke="rgba(255,255,255,0.5)" stroke-width="1.4" />
          <g transform="translate(0, 26)" stroke="#BCEBFF" stroke-width="1.8" stroke-linecap="round">
            <line x1="-11" y1="0" x2="11" y2="0" />
            <line x1="0" y1="-11" x2="0" y2="11" />
            <line x1="-8" y1="-8" x2="8" y2="8" />
            <line x1="8" y1="-8" x2="-8" y2="8" />
          </g>
        </g>

        <!-- Charm 4: Pastel Pine/Teal Winter Hat -->
        <g class="garland-charm c4" transform="translate(346, 22)">
          <line x1="0" y1="0" x2="0" y2="10" stroke="rgba(255,255,255,0.5)" stroke-width="1.4" />
          <path d="M-13,34 C-13,18 -4,11 6,13 C12,15 15,24 13,34 Z" fill="#5CBAA9" stroke="#E4FFF8" stroke-width="1.6" />
          <rect x="-15" y="31" width="30" height="7" rx="3.5" fill="#FFFDF9" />
          <circle cx="9" cy="13" r="4" fill="#FFE082" />
        </g>
      </svg>
    `;
  }

  function getHolidayIconsRowHtml() {
    return `
      <div class="holiday-icon-row" aria-hidden="true">
        <!-- Candy Canes -->
        <svg class="holiday-mini-icon" viewBox="0 0 36 36">
          <path d="M12,31 L12,12 C12,7 6,7 6,12" fill="none" stroke="#FFFDF9" stroke-width="4" stroke-linecap="round" />
          <path d="M12,31 L12,12 C12,7 6,7 6,12" fill="none" stroke="#E8626C" stroke-width="4" stroke-dasharray="4 4" stroke-linecap="round" />
          <path d="M24,31 L24,12 C24,7 30,7 30,12" fill="none" stroke="#FFFDF9" stroke-width="4" stroke-linecap="round" />
          <path d="M24,31 L24,12 C24,7 30,7 30,12" fill="none" stroke="#E8626C" stroke-width="4" stroke-dasharray="4 4" stroke-linecap="round" />
        </svg>
        <!-- Holly Sprig -->
        <svg class="holiday-mini-icon" viewBox="0 0 36 36">
          <path d="M18,20 C10,12 4,14 6,22 C8,28 14,26 18,22 Z" fill="#6EC2A3" stroke="#D9FFF0" stroke-width="1.2" />
          <path d="M18,20 C26,12 32,14 30,22 C28,28 22,26 18,22 Z" fill="#59AB8D" stroke="#D9FFF0" stroke-width="1.2" />
          <circle cx="18" cy="17" r="3.4" fill="#E85A64" />
          <circle cx="14.5" cy="21" r="3" fill="#F2727B" />
          <circle cx="21.5" cy="21" r="3" fill="#D44650" />
        </svg>
        <!-- Crystal Snowflake -->
        <svg class="holiday-mini-icon" viewBox="0 0 36 36">
          <g transform="translate(18,18)" stroke="#CBEFFF" stroke-width="2" stroke-linecap="round">
            <line x1="-12" y1="0" x2="12" y2="0" />
            <line x1="0" y1="-12" x2="0" y2="12" />
            <line x1="-8.5" y1="-8.5" x2="8.5" y2="8.5" />
            <line x1="8.5" y1="-8.5" x2="-8.5" y2="8.5" />
            <circle cx="0" cy="0" r="2.5" fill="#FFFFFF" />
          </g>
        </svg>
        <!-- Festive Bow -->
        <svg class="holiday-mini-icon" viewBox="0 0 36 36">
          <path d="M18,16 C11,8 4,11 6,18 C8,22 14,20 18,17 Z" fill="#F28FA8" stroke="#FFF2F6" stroke-width="1.2" />
          <path d="M18,16 C25,8 32,11 30,18 C28,22 22,20 18,17 Z" fill="#E67A96" stroke="#FFF2F6" stroke-width="1.2" />
          <path d="M16,18 L11,30 L15,28 L18,20 Z" fill="#D96483" />
          <path d="M20,18 L25,30 L21,28 L18,20 Z" fill="#D96483" />
          <circle cx="18" cy="17" r="3.2" fill="#FFE082" />
        </svg>
        <!-- Mini Christmas Tree -->
        <svg class="holiday-mini-icon" viewBox="0 0 36 36">
          <polygon points="18,4 9,16 27,16" fill="#7AC7A7" />
          <polygon points="18,11 7,25 29,25" fill="#5CB08E" />
          <rect x="15.5" y="25" width="5" height="6" rx="1" fill="#A87352" />
          <circle cx="18" cy="4" r="2.4" fill="#FFE082" />
          <circle cx="15" cy="18" r="1.8" fill="#FF8C94" />
          <circle cx="21" cy="21" r="1.8" fill="#FFE082" />
        </svg>
        <!-- Mini Gift -->
        <svg class="holiday-mini-icon" viewBox="0 0 36 36">
          <rect x="7" y="14" width="22" height="16" rx="3" fill="#FFF7EC" stroke="#E88E96" stroke-width="1.4" />
          <rect x="15.5" y="14" width="5" height="16" fill="#E05863" />
          <rect x="6" y="10" width="24" height="5.5" rx="2" fill="#FFE3E6" stroke="#E05863" stroke-width="1.2" />
          <circle cx="15" cy="9" r="3" fill="#E05863" />
          <circle cx="21" cy="9" r="3" fill="#E05863" />
        </svg>
      </div>
    `;
  }

  function getWhiteGiftBoxSvg() {
    return `
      <svg viewBox="0 0 92 86" width="80" height="74" aria-hidden="true">
        <defs>
          <linearGradient id="whiteBoxFace" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#FFFFFF" />
            <stop offset="100%" stop-color="#DCEAF8" />
          </linearGradient>
          <linearGradient id="whiteLidFace" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#FFFFFF" />
            <stop offset="100%" stop-color="#EBF4FC" />
          </linearGradient>
        </defs>
        <!-- Soft luminous floor reflection -->
        <ellipse cx="46" cy="77" rx="34" ry="6" fill="rgba(200, 232, 255, 0.42)" />
        <!-- Box Base -->
        <rect x="16" y="34" width="60" height="41" rx="7" fill="url(#whiteBoxFace)" stroke="rgba(162, 208, 245, 0.85)" stroke-width="2" />
        <!-- Vertical soft gold-pearl ribbon -->
        <rect x="40" y="34" width="12" height="41" fill="#FFE28E" opacity="0.95" />
        <!-- Box Lid -->
        <rect x="12" y="22" width="68" height="15" rx="5" fill="url(#whiteLidFace)" stroke="rgba(182, 220, 252, 0.9)" stroke-width="2" />
        <rect x="40" y="22" width="12" height="15" fill="#FFE28E" />
        <!-- Luminous Bow -->
        <path d="M45,22 C37,7 22,8 25,18 C27,23 37,23 45,22 Z" fill="#FFE599" stroke="#FFFDF5" stroke-width="1.5" />
        <path d="M47,22 C55,7 70,8 67,18 C65,23 55,23 47,22 Z" fill="#FFE599" stroke="#FFFDF5" stroke-width="1.5" />
        <circle cx="46" cy="20" r="4.5" fill="#FFF7D6" stroke="#F0BE52" stroke-width="1.4" />
        <!-- Mini Star Glints -->
        <path d="M16,14 L18,9 L20,14 L25,16 L20,18 L18,23 L16,18 L11,16 Z" fill="#FFFFFF" opacity="0.9" />
        <path d="M74,11 L75.5,7 L77,11 L81,12.5 L77,14 L75.5,18 L74,14 L70,12.5 Z" fill="#FFE082" opacity="0.95" />
      </svg>
    `;
  }

  /* ------------------------------------------------------------------------
     REAL-TIME 3D PARTICLE CHRISTMAS TREE CANVAS ENGINE (60fps Pure JS!)
     ------------------------------------------------------------------------ */
  function start3DTreeEngine(canvas) {
    const ctx = canvas.getContext('2d');
    let rafId = null;
    let width = 420;
    let height = 460;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    function resize() {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(280, rect.width || 420);
      height = Math.max(300, rect.height || 460);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    resize();

    // Generate thousands of 3D particles forming a lush conical Christmas tree!
    const points = [];
    const treeHeight = 320;
    const baseRadius = 128;

    // 1. Main Tree Cone Body (~1,550 sparkling snow/cyan/gold star particles)
    const bodyColors = [
      '#FFFFFF',
      '#FFFFFF',
      '#DFF3FF',
      '#B5E4FF',
      '#9ED8F5',
      '#B6ECD2',
      '#FFF3C4',
    ];
    for (let i = 0; i < 1550; i++) {
      // Slightly denser toward the lower wider tiers for lush silhouette
      const h = Math.pow(Math.random(), 0.78); // 0 = top peak, 1 = bottom base
      const tierWave = 1 + 0.1 * Math.sin(h * Math.PI * 12); // soft pine tier undulation
      const maxR = h * baseRadius * tierWave;
      // Concentrate slightly more on outer conical shell so 3D rotation looks breathtaking
      const radialBias = 0.42 + 0.58 * Math.pow(Math.random(), 0.42);
      const r = maxR * radialBias;
      const angle = Math.random() * Math.PI * 2;
      const y = -treeHeight * 0.52 + h * treeHeight;

      points.push({
        kind: 'body',
        r,
        angle,
        y,
        size: 0.9 + Math.random() * 1.9,
        color: bodyColors[Math.floor(Math.random() * bodyColors.length)],
        phase: Math.random() * Math.PI * 2,
        twinkleSpeed: 0.03 + Math.random() * 0.05,
      });
    }

    // 2. Iconic Luminous White-Silver Spiral Ribbon Wrapping the 3D Tree (260 bright points!)
    const ribbonTurns = 5.4;
    for (let i = 0; i < 260; i++) {
      const t = i / 259; // 0 = top, 1 = bottom
      const r = t * (baseRadius + 10) + 4;
      const angle = t * Math.PI * 2 * ribbonTurns;
      const y = -treeHeight * 0.51 + t * (treeHeight - 4);
      points.push({
        kind: 'ribbon',
        r,
        angle,
        y,
        size: 1.5 + t * 1.2,
        color: i % 5 === 0 ? '#FFF2BA' : '#FFFFFF',
        phase: t * 12,
        twinkleSpeed: 0.06,
      });
    }

    // 3. Glowing Colored Christmas Ornaments Nestled in the 3D Tree (28 orbs!)
    const ornPalette = ['#FFE082', '#FF7885', '#7CE8FF', '#FFAAD4', '#8CE8BA'];
    for (let i = 0; i < 28; i++) {
      const h = 0.16 + (i / 28) * 0.78;
      const r = h * baseRadius * 0.98 + 3;
      const angle = i * 2.39996; // golden angle for natural even spacing!
      const y = -treeHeight * 0.5 + h * treeHeight;
      points.push({
        kind: 'ornament',
        r,
        angle,
        y,
        size: 3.4 + (i % 3) * 0.85,
        color: ornPalette[i % ornPalette.length],
        phase: Math.random() * Math.PI * 2,
        twinkleSpeed: 0.04,
      });
    }

    // 4. Ethereal Swirling Stardust Base Pool beneath the tree (210 points)
    for (let i = 0; i < 210; i++) {
      const r = 24 + Math.random() * (baseRadius + 46);
      const angle = Math.random() * Math.PI * 2;
      const y = treeHeight * 0.49 + (Math.random() - 0.5) * 8;
      points.push({
        kind: 'pool',
        r,
        angle,
        y,
        size: 0.9 + Math.random() * 1.6,
        color: Math.random() < 0.3 ? '#FFE8A3' : '#C8EAFF',
        phase: Math.random() * Math.PI * 2,
        twinkleSpeed: 0.035,
      });
    }

    let rotY = 0;
    let frame = 0;
    const focal = 490;

    function drawPeakStar(cx, cy, pulse) {
      ctx.save();
      ctx.translate(cx, cy);

      // Soft warm-white radial halo
      const haloGrad = ctx.createRadialGradient(0, 0, 2, 0, 0, 38 + pulse * 8);
      haloGrad.addColorStop(0, 'rgba(255, 255, 245, 0.98)');
      haloGrad.addColorStop(0.28, 'rgba(255, 240, 185, 0.65)');
      haloGrad.addColorStop(0.65, 'rgba(170, 224, 255, 0.22)');
      haloGrad.addColorStop(1, 'rgba(170, 224, 255, 0)');
      ctx.fillStyle = haloGrad;
      ctx.beginPath();
      ctx.arc(0, 0, 44, 0, Math.PI * 2);
      ctx.fill();

      // Cross lens-flare rays
      ctx.strokeStyle = 'rgba(255, 252, 232, 0.68)';
      ctx.lineWidth = 1.4;
      const rayLen = 24 + pulse * 5;
      ctx.beginPath();
      ctx.moveTo(-rayLen, 0);
      ctx.lineTo(rayLen, 0);
      ctx.moveTo(0, -rayLen);
      ctx.lineTo(0, rayLen);
      ctx.stroke();

      // Crisp 5-point star core
      ctx.fillStyle = '#FFFDF5';
      ctx.shadowColor = '#FFE699';
      ctx.shadowBlur = 14;
      ctx.beginPath();
      const spikes = 5;
      const outer = 13.5 + pulse * 1.4;
      const inner = 5.6;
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
      rotY += 0.0052; // serene graceful 3D rotation

      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.5;
      const cy = height * 0.52;
      const scaleFit = Math.min(width / 355, height / 415);

      // Subtle glowing volumetric core behind tree
      const coreGrad = ctx.createRadialGradient(cx, cy + 16, 12, cx, cy + 16, 145 * scaleFit);
      coreGrad.addColorStop(0, 'rgba(130, 206, 255, 0.16)');
      coreGrad.addColorStop(0.55, 'rgba(92, 168, 224, 0.06)');
      coreGrad.addColorStop(1, 'rgba(10, 20, 40, 0)');
      ctx.fillStyle = coreGrad;
      ctx.beginPath();
      ctx.arc(cx, cy + 16, 150 * scaleFit, 0, Math.PI * 2);
      ctx.fill();

      // Project all 3D points
      const projected = new Array(points.length);
      for (let i = 0; i < points.length; i++) {
        const p = points[i];
        const a = p.angle + (p.kind === 'pool' ? rotY * 0.55 : rotY);
        const x3 = Math.cos(a) * p.r;
        const z3 = Math.sin(a) * p.r;
        // Slight camera downward tilt for rich 3D depth
        const y3 = p.y + z3 * 0.14;

        const persp = focal / (focal + z3 + 170);
        projected[i] = {
          sx: cx + x3 * persp * scaleFit,
          sy: cy + y3 * persp * scaleFit,
          z: z3,
          persp,
          p,
        };
      }

      // Depth sort back-to-front so front bright stars & ornaments shine cleanly over back ones
      projected.sort((a, b) => b.z - a.z);

      // Draw continuous faint spiral connecting glow
      for (let i = 0; i < projected.length; i++) {
        const item = projected[i];
        const p = item.p;
        const depthNorm = Math.max(0, Math.min(1, (140 - item.z) / 280)); // 0=back, 1=front
        const twinkle = 0.62 + 0.38 * Math.sin(frame * p.twinkleSpeed + p.phase);
        const radius = Math.max(0.6, p.size * item.persp * scaleFit);

        if (p.kind === 'ornament') {
          ctx.save();
          ctx.globalAlpha = (0.45 + depthNorm * 0.55) * twinkle;
          ctx.fillStyle = p.color;
          ctx.shadowColor = p.color;
          ctx.shadowBlur = 11;
          ctx.beginPath();
          ctx.arc(item.sx, item.sy, radius, 0, Math.PI * 2);
          ctx.fill();
          // Glossy white highlight dot
          ctx.fillStyle = '#FFFFFF';
          ctx.shadowBlur = 0;
          ctx.beginPath();
          ctx.arc(item.sx - radius * 0.3, item.sy - radius * 0.3, radius * 0.32, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        } else if (p.kind === 'ribbon') {
          ctx.save();
          ctx.globalAlpha = (0.38 + depthNorm * 0.62) * twinkle;
          ctx.fillStyle = p.color;
          ctx.shadowColor = '#D6F0FF';
          ctx.shadowBlur = 6;
          ctx.beginPath();
          ctx.arc(item.sx, item.sy, radius, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        } else {
          ctx.globalAlpha = (0.22 + depthNorm * 0.72) * twinkle;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(item.sx, item.sy, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.globalAlpha = 1;

      // Draw Radiant 5-Point Star right on the peak!
      const peakPersp = focal / (focal + 170);
      const peakY = cy + (-treeHeight * 0.54) * peakPersp * scaleFit;
      drawPeakStar(cx, peakY, 0.5 + 0.5 * Math.sin(frame * 0.055));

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
     MAIN STAGE 5 CONTROLLER
     ------------------------------------------------------------------------ */
  function renderStage5(mountEl, ctx) {
    let timers = [];
    let stopTree3D = null;
    let scratchLayerEl = null;
    let scratchListenersCleanup = null;
    let sceneShellEl = null;
    let modalEl = null;

    function addTimer(fn, delay) {
      const id = setTimeout(fn, delay);
      timers.push(id);
      return id;
    }

    function cleanupOverlays() {
      if (stopTree3D) {
        stopTree3D();
        stopTree3D = null;
      }
      if (scratchListenersCleanup) {
        scratchListenersCleanup();
        scratchListenersCleanup = null;
      }
      if (scratchLayerEl) {
        scratchLayerEl.remove();
        scratchLayerEl = null;
      }
      if (sceneShellEl) {
        sceneShellEl.remove();
        sceneShellEl = null;
      }
      if (modalEl) {
        modalEl.remove();
        modalEl = null;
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

      // Keep / start the tender Music Box melody seamlessly!
      if (global.SoundFX && !global.SoundFX.isMusicPlaying()) {
        global.SoundFX.startMusicBox();
      }

      mountEl.innerHTML = `
        <section class="noel-letter-stage" aria-label="Tấm thiệp Giáng sinh gửi Anh Thư">
          <div class="noel-letter-card">
            <div class="letter-top-ornament">
              <span class="chapter-badge">💌 Thiệp Giáng sinh dịu dàng</span>
              <div class="music-badge" style="position:static;" title="Nhạc nền Giáng sinh Music Box">
                <div class="music-bars" aria-hidden="true"><span></span><span></span><span></span></div>
                <span>Music Box ♫</span>
              </div>
            </div>

            <h1 class="letter-heading-script">Merry Christmas ✨</h1>

            <div class="letter-body" id="letter-body" title="Chạm nhẹ để hiện nhanh toàn bộ thư"></div>
            <p class="letter-skip-hint" id="letter-skip-hint">✨ Thư đang viết nhẹ nhàng... (chạm vào khung chữ nếu muốn đọc hết ngay)</p>

            <div class="letter-cta-slot" id="letter-cta-slot"></div>
          </div>
        </section>
      `;

      const bodyEl = mountEl.querySelector('#letter-body');
      const skipHintEl = mountEl.querySelector('#letter-skip-hint');
      const ctaSlot = mountEl.querySelector('#letter-cta-slot');

      let charIndex = 0;
      let finishedTyping = false;

      function revealFinalButton() {
        if (finishedTyping) return;
        finishedTyping = true;
        bodyEl.textContent = LETTER_TEXT;
        if (skipHintEl) skipHintEl.style.display = 'none';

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
        charIndex += 2; // smooth, gentle readable cadence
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
       BƯỚC 5.2, 5.3 & 5.4: PHỦ TUYẾT CÀO -> KHÔNG GIAN 3D -> 4 POLAROID
       ====================================================================== */
    function launchSnowScratchAnd3DScene() {
      cleanup();
      ctx.setProgress(5, 'Chặng 5/5 • Gạt tuyết mở quà');
      mountEl.innerHTML = '';

      // 1. Brief dramatic snowstorm gust sweep
      const gustEl = document.createElement('div');
      gustEl.className = 'snow-gust-veil';
      document.body.appendChild(gustEl);
      addTimer(() => gustEl.remove(), 800);

      // 2. Mount the Full-Screen 3D Christmas Night Scene directly underneath the snow!
      mount3DChristmasWorld();

      // 3. Mount Interactive Scratch-Off Snow Blanket on top!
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
            Ối, tuyết rơi dày che mất quà rồi! Anh Thư lấy ngón tay (hoặc chuột) vuốt nhẹ để gạt lớp tuyết đi nhé ❄️
          </p>
        </div>
        <div class="scratch-progress-chip" id="scratch-chip">❄️ Vuốt nhẹ để gạt tuyết: 0%</div>
      `;
      document.body.appendChild(scratchLayerEl);

      // Trigger smooth snow arrival fade-in right behind gust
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

        // Soft powdery snow grain + subtle frost crystal patterns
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

        // Delicate frost snowflakes etched onto snow blanket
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

        // UX Sweet Spot: Auto-melt smoothly at 56% cleared!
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

        // Burst of celebratory golden & ice sparkles across viewport!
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

      // Support effortless desktop mouse-hover swipe + mouse drag + mobile touch swipe!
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
      let openedCount = 0; // tracks sequential unlock 0 -> 4
      let reviewCursor = 0; // cycles nicely when re-viewing after 4/4
      let celebrationShown = false;

      sceneShellEl = document.createElement('div');
      sceneShellEl.className = 'scene3d-shell';
      sceneShellEl.innerHTML = `
        <div class="scene3d-aurora" aria-hidden="true"></div>
        ${getLowPolyMountainsSvg()}

        <div class="scene3d-content">
          <div class="scene3d-main-grid">
            <!-- LEFT: 3D Particle Christmas Tree + Glowing White Gift Box -->
            <div class="tree3d-column">
              <canvas id="tree3d-canvas" aria-label="Cây thông Noel 3D tạo từ hàng ngàn hạt sáng xoay chậm"></canvas>

              <div class="white-gift-anchor">
                <button type="button" class="white-gift-label" id="white-gift-label">
                  🎁 Bấm vào hộp quà (0/4)
                </button>
                <button
                  type="button"
                  class="white-gift-btn"
                  id="white-gift-btn"
                  aria-label="Bấm vào khối hộp quà màu trắng dưới gốc cây thông"
                >
                  <span class="white-gift-glow" aria-hidden="true"></span>
                  ${getWhiteGiftBoxSvg()}
                </button>
              </div>
            </div>

            <!-- RIGHT: Hanging Ornaments Garland, Stylized Merry Christmas & Wishes -->
            <div class="wish3d-column">
              ${getRightGarlandSvg()}
              <h1 class="merry-script-title">Merry Christmas</h1>
              <div class="merry-for-tag">for Anh Thư ✨</div>
              <h2 class="merry-vn-title">Giáng Sinh An Lành!</h2>
              <p class="merry-short-wishes">
                Mong mùa đông này, yêu thương và may mắn luôn bên cậu,<br />
                dù ngoài kia có lạnh đến đâu, chỉ cần bình an là đủ.<br />
                Chúc Anh Thư luôn mỉm cười, một mùa đông thật ấm áp nhé!
              </p>
              ${getHolidayIconsRowHtml()}
            </div>
          </div>

          <!-- BOTTOM: Glowing Wish Bar + Post-4/4 Trà Mãng Cầu Messenger CTA -->
          <div class="scene3d-bottom-bar">
            <div class="glowing-wish-pill">
              Chúc Anh Thư một mùa Giáng Sinh thật ấm áp và dịu dàng ✨
            </div>
            <div id="claim-tea-slot"></div>
          </div>
        </div>
      `;
      document.body.appendChild(sceneShellEl);

      // Mount Polaroid Reveal Modal (Bước 5.4)
      modalEl = document.createElement('div');
      modalEl.className = 'polaroid-modal-backdrop';
      modalEl.setAttribute('role', 'dialog');
      modalEl.setAttribute('aria-modal', 'true');
      modalEl.setAttribute('aria-label', 'Khung ảnh kỷ niệm Polaroid');
      modalEl.innerHTML = `
        <div class="polaroid-card" id="polaroid-card">
          <div class="polaroid-tape" aria-hidden="true"></div>
          <div class="polaroid-top-row">
            <span class="polaroid-count-badge" id="polaroid-badge">🎁 Món quà 1/4</span>
            <button type="button" class="polaroid-close-x" id="polaroid-close-x" aria-label="Đóng ảnh">✕</button>
          </div>
          <div class="polaroid-photo-frame">
            <img class="polaroid-bg-blur" id="polaroid-bg" src="" alt="" aria-hidden="true" />
            <img class="polaroid-img" id="polaroid-img" src="" alt="Ảnh kỷ niệm Giáng sinh của Anh Thư" />
          </div>
          <p class="polaroid-caption" id="polaroid-caption"></p>
          <div class="polaroid-nav-dots" id="polaroid-nav-dots" style="display:none;"></div>
          <button type="button" class="btn-keep-heart" id="btn-keep-heart">
            Cất ảnh vào tim &amp; mở tiếp ✨
          </button>
        </div>
      `;
      document.body.appendChild(modalEl);

      // Start the 60fps 3D Particle Christmas Tree Canvas!
      const treeCanvas = sceneShellEl.querySelector('#tree3d-canvas');
      stopTree3D = start3DTreeEngine(treeCanvas);

      const giftBtn = sceneShellEl.querySelector('#white-gift-btn');
      const giftLabel = sceneShellEl.querySelector('#white-gift-label');
      const claimSlot = sceneShellEl.querySelector('#claim-tea-slot');

      const polaroidBadge = modalEl.querySelector('#polaroid-badge');
      const polaroidBg = modalEl.querySelector('#polaroid-bg');
      const polaroidImg = modalEl.querySelector('#polaroid-img');
      const polaroidCaption = modalEl.querySelector('#polaroid-caption');
      const polaroidNavDots = modalEl.querySelector('#polaroid-nav-dots');
      const keepBtn = modalEl.querySelector('#btn-keep-heart');
      const closeXBtn = modalEl.querySelector('#polaroid-close-x');

      function updateGiftLabel() {
        if (openedCount >= POLAROID_GIFTS.length) {
          giftLabel.textContent = '✨ Xem lại quà (4/4)';
          giftLabel.classList.add('is-complete');
        } else {
          giftLabel.textContent = `🎁 Bấm vào hộp quà (${openedCount}/4)`;
        }
      }

      function renderPolaroidContent(index) {
        const gift = POLAROID_GIFTS[index];
        polaroidBadge.textContent = `🎁 ${gift.title}`;
        polaroidBg.src = gift.src;
        polaroidImg.src = gift.src;
        polaroidImg.alt = `Ảnh kỷ niệm ${index + 1}/4 của Anh Thư`;
        polaroidCaption.textContent = `"${gift.wish}"`;

        const isLastUnread = openedCount >= POLAROID_GIFTS.length;
        keepBtn.textContent = isLastUnread
          ? 'Cất ảnh vào tim ✨'
          : 'Cất ảnh vào tim & mở tiếp ✨';

        // Once all 4 photos are unlocked, show quick 1-2-3-4 tabs inside modal for easy re-viewing!
        if (isLastUnread) {
          polaroidNavDots.style.display = 'flex';
          polaroidNavDots.innerHTML = POLAROID_GIFTS.map(
            (_, idx) =>
              `<button type="button" class="polaroid-nav-dot ${idx === index ? 'is-current' : ''}" data-idx="${idx}">${idx + 1}</button>`
          ).join('');
          polaroidNavDots.querySelectorAll('.polaroid-nav-dot').forEach((dot) => {
            dot.addEventListener('click', (ev) => {
              ev.stopPropagation();
              SoundFX.playClick();
              const nextIdx = Number(dot.getAttribute('data-idx'));
              reviewCursor = (nextIdx + 1) % POLAROID_GIFTS.length;
              renderPolaroidContent(nextIdx);
            });
          });
        } else {
          polaroidNavDots.style.display = 'none';
        }
      }

      function showAllOpenedCelebration() {
        if (celebrationShown) return;
        celebrationShown = true;

        updateGiftLabel();
        SoundFX.playPopCelebration();

        // Gentle celebratory confetti rising around the 3D tree!
        const treeRect = treeCanvas.getBoundingClientRect();
        SnowFX.celebrate(
          treeRect.left + treeRect.width * 0.5,
          treeRect.top + treeRect.height * 0.45
        );

        claimSlot.innerHTML = `
          <a
            href="${CONTACT_LINK}"
            target="_blank"
            rel="noopener noreferrer"
            class="btn-claim-tea"
            id="btn-claim-tea"
          >
            <span>🧋 Nhắn tin đòi Trà Mãng Cầu ngay!</span>
          </a>
        `;
      }

      function openNextGift() {
        let targetIndex;
        if (openedCount < POLAROID_GIFTS.length) {
          targetIndex = openedCount;
          openedCount += 1;
        } else {
          targetIndex = reviewCursor;
          reviewCursor = (reviewCursor + 1) % POLAROID_GIFTS.length;
        }

        // 1. Shake white gift box strongly & shoot sparkling rays!
        giftBtn.classList.remove('is-bursting');
        void giftBtn.offsetWidth;
        giftBtn.classList.add('is-bursting');

        SoundFX.playPolaroidOpen();
        const rect = giftBtn.getBoundingClientRect();
        SnowFX.sparkle(
          rect.left + rect.width / 2,
          rect.top + rect.height / 2,
          30,
          ['#FFFFFF', '#FFE082', '#9ED2B5', '#FF9AA2', '#A8E4FF']
        );

        updateGiftLabel();
        renderPolaroidContent(targetIndex);

        // 2. Blur 3D scene softly & fly Polaroid into center!
        addTimer(() => {
          if (sceneShellEl) sceneShellEl.classList.add('is-blurred');
          if (modalEl) modalEl.classList.add('is-open');
        }, 160);
      }

      function closeModal() {
        SoundFX.playClick();
        if (modalEl) modalEl.classList.remove('is-open');
        if (sceneShellEl) sceneShellEl.classList.remove('is-blurred');

        if (openedCount >= POLAROID_GIFTS.length && !celebrationShown) {
          addTimer(() => {
            showAllOpenedCelebration();
          }, 300);
        }
      }

      giftBtn.addEventListener('click', openNextGift);
      giftLabel.addEventListener('click', openNextGift);
      keepBtn.addEventListener('click', closeModal);
      closeXBtn.addEventListener('click', closeModal);

      // Clicking outside the Polaroid card closes it smoothly!
      modalEl.addEventListener('click', (e) => {
        if (e.target === modalEl) {
          closeModal();
        }
      });
    }

    // Boot Bước 5.1: Tấm Thiệp Giáng Sinh Dịu Dàng
    showNoelLetter();

    return {
      cleanup,
    };
  }

  global.Stage5 = {
    render: renderStage5,
  };
})(window);
