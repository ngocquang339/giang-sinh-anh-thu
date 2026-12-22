/* ==========================================================================
   CRYSTALLINE SNOWFALL & CHRISTMAS CONFETTI ENGINE (Lightweight Canvas, 60fps)
   Crisp rotating 6-branch snowflakes + soft moonlight bokeh snow on dark sky
   ========================================================================== */
(function (global) {
  'use strict';

  const snowCanvas = document.getElementById('snow-canvas');
  const fxCanvas = document.getElementById('fx-canvas');
  const snowCtx = snowCanvas ? snowCanvas.getContext('2d') : null;
  const fxCtx = fxCanvas ? fxCanvas.getContext('2d') : null;

  const prefersReducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let width = window.innerWidth;
  let height = window.innerHeight;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);

  const flakes = [];
  const particles = [];

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);

    [snowCanvas, fxCanvas].forEach((cv) => {
      if (!cv) return;
      cv.width = Math.floor(width * dpr);
      cv.height = Math.floor(height * dpr);
      cv.style.width = width + 'px';
      cv.style.height = height + 'px';
    });

    if (snowCtx) snowCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (fxCtx) fxCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function createFlake(startY) {
    const roll = Math.random();
    // 3 distinct visual depth classes:
    // 1. Detailed foreground crystalline snowflakes (~32%)
    // 2. Crisp mid-depth 6-point snow stars (~28%)
    // 3. Soft glowing bokeh snow dots (~40%)
    let style = 'orb';
    let radius = 1.5 + Math.random() * 2.2;
    let speedY = 0.42 + Math.random() * 0.65;
    let alpha = 0.38 + Math.random() * 0.4;

    if (roll > 0.68) {
      style = 'crystal';
      radius = 5.5 + Math.random() * 6.5;
      speedY = 0.62 + Math.random() * 0.78;
      alpha = 0.58 + Math.random() * 0.36;
    } else if (roll > 0.4) {
      style = 'star';
      radius = 3.2 + Math.random() * 3.2;
      speedY = 0.52 + Math.random() * 0.68;
      alpha = 0.48 + Math.random() * 0.38;
    }

    const tintRoll = Math.random();
    const tint =
      tintRoll < 0.14
        ? '#FFF1C2' // warm fairy-light glint
        : tintRoll < 0.32
        ? '#D8F1FF' // cool ice-crystal blue-white
        : '#FFFFFF';

    return {
      x: Math.random() * width,
      y: startY !== undefined ? startY : Math.random() * height,
      r: radius,
      speedY: speedY * (prefersReducedMotion ? 0.32 : 1),
      wind: (Math.random() - 0.35) * 0.28,
      driftAmp: 0.3 + Math.random() * 0.72,
      driftFreq: 0.005 + Math.random() * 0.009,
      phase: Math.random() * Math.PI * 2,
      alpha,
      tint,
      style,
      rot: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.018,
    };
  }

  function initFlakes() {
    flakes.length = 0;
    const count = Math.min(110, Math.max(58, Math.floor((width * height) / 13500)));
    for (let i = 0; i < count; i++) {
      flakes.push(createFlake());
    }
  }

  // Detailed 6-branch crystalline snowflake with tiny frost barbs
  function drawCrystallineSnowflake(ctx, x, y, r, rot, color, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = color;
    ctx.lineCap = 'round';
    ctx.lineWidth = Math.max(1.05, r * 0.14);

    // Subtle moonlight halo around larger crystal
    ctx.shadowColor = 'rgba(214, 240, 255, 0.55)';
    ctx.shadowBlur = 5;

    for (let i = 0; i < 6; i++) {
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, -r);
      ctx.stroke();

      // Delicate V-shaped side frost branches
      const b1 = r * 0.58;
      const barb = r * 0.3;
      ctx.beginPath();
      ctx.moveTo(0, -b1);
      ctx.lineTo(-barb * 0.72, -(b1 + barb * 0.72));
      ctx.moveTo(0, -b1);
      ctx.lineTo(barb * 0.72, -(b1 + barb * 0.72));
      ctx.stroke();

      ctx.rotate(Math.PI / 3);
    }

    // Center crystal dot
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(0, 0, Math.max(1, r * 0.14), 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  function drawSnowflakeStar(ctx, x, y, r, rot, color, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.15;
    ctx.lineCap = 'round';
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.moveTo(-r, 0);
      ctx.lineTo(r, 0);
      ctx.stroke();
      ctx.rotate(Math.PI / 3);
    }
    ctx.restore();
  }

  function drawConfettiParticle(ctx, p) {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.globalAlpha = Math.max(0, p.alpha);

    if (p.kind === 'snowflake') {
      ctx.strokeStyle = p.color;
      ctx.lineWidth = 1.6;
      ctx.lineCap = 'round';
      for (let i = 0; i < 3; i++) {
        ctx.beginPath();
        ctx.moveTo(-p.size, 0);
        ctx.lineTo(p.size, 0);
        ctx.stroke();
        ctx.rotate(Math.PI / 3);
      }
    } else if (p.kind === 'star') {
      ctx.fillStyle = p.color;
      ctx.beginPath();
      const spikes = 4;
      const outer = p.size;
      const inner = p.size * 0.42;
      for (let i = 0; i < spikes * 2; i++) {
        const rad = i % 2 === 0 ? outer : inner;
        const angle = (i * Math.PI) / spikes;
        if (i === 0) ctx.moveTo(Math.cos(angle) * rad, Math.sin(angle) * rad);
        else ctx.lineTo(Math.cos(angle) * rad, Math.sin(angle) * rad);
      }
      ctx.closePath();
      ctx.fill();
    } else if (p.kind === 'puff') {
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(0, 0, p.size, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.fillStyle = p.color;
      ctx.scale(Math.cos(p.flip), 1);
      ctx.fillRect(-p.size * 0.7, -p.size * 0.4, p.size * 1.4, p.size * 0.8);
    }
    ctx.restore();
  }

  let tick = 0;

  function animate() {
    tick += 1;

    // 1. Background Crystalline Snowfall
    if (snowCtx) {
      snowCtx.clearRect(0, 0, width, height);
      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        f.y += f.speedY;
        f.x += f.wind + Math.sin(tick * f.driftFreq + f.phase) * f.driftAmp;
        f.rot += f.rotSpeed;

        if (f.y > height + 18) {
          flakes[i] = createFlake(-16);
        }
        if (f.x > width + 18) f.x = -16;
        if (f.x < -18) f.x = width + 16;

        if (f.style === 'crystal') {
          drawCrystallineSnowflake(snowCtx, f.x, f.y, f.r, f.rot, f.tint, f.alpha);
        } else if (f.style === 'star') {
          drawSnowflakeStar(snowCtx, f.x, f.y, f.r, f.rot, f.tint, f.alpha);
        } else {
          snowCtx.save();
          snowCtx.globalAlpha = f.alpha;
          snowCtx.fillStyle = f.tint;
          snowCtx.shadowColor = 'rgba(255, 255, 255, 0.45)';
          snowCtx.shadowBlur = 4;
          snowCtx.beginPath();
          snowCtx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
          snowCtx.fill();
          snowCtx.restore();
        }
      }
    }

    // 2. Foreground FX Particles (Sparkles, Snow Puffs, Christmas Confetti)
    if (fxCtx) {
      fxCtx.clearRect(0, 0, width, height);
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.gravity;
        p.vx *= p.drag;
        p.vy *= p.drag;
        p.rot += p.rotSpeed;
        p.flip += p.flipSpeed;
        p.life -= 1;
        p.alpha = p.life < 28 ? (p.life / 28) * p.maxAlpha : p.maxAlpha;

        drawConfettiParticle(fxCtx, p);

        if (p.life <= 0 || p.y > height + 40) {
          particles.splice(i, 1);
        }
      }
    }

    requestAnimationFrame(animate);
  }

  function spawnSparkles(x, y, count, palette) {
    const colors = palette || ['#FFE082', '#F4B942', '#9ED2B5', '#FFFFFF', '#E86E77'];
    const total = count || 18;
    for (let i = 0; i < total; i++) {
      const angle = (Math.PI * 2 * i) / total + (Math.random() - 0.5) * 0.45;
      const speed = 2.2 + Math.random() * 4.6;
      particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1.4,
        gravity: 0.08,
        drag: 0.965,
        size: 4 + Math.random() * 4.5,
        color: colors[Math.floor(Math.random() * colors.length)],
        kind: Math.random() < 0.65 ? 'star' : 'puff',
        rot: Math.random() * Math.PI,
        rotSpeed: (Math.random() - 0.5) * 0.16,
        flip: 0,
        flipSpeed: 0,
        life: 44 + Math.floor(Math.random() * 24),
        maxAlpha: 0.95,
        alpha: 0.95,
      });
    }
  }

  function spawnSnowPuff(x, y, count) {
    const total = count || 14;
    for (let i = 0; i < total; i++) {
      const angle = -Math.PI + Math.random() * Math.PI;
      const speed = 1.6 + Math.random() * 4.2;
      particles.push({
        x: x + (Math.random() - 0.5) * 28,
        y: y + (Math.random() - 0.5) * 10,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 0.8,
        gravity: 0.12,
        drag: 0.96,
        size: 3.5 + Math.random() * 5.2,
        color: Math.random() < 0.35 ? '#D6F0FF' : '#FFFFFF',
        kind: Math.random() < 0.45 ? 'snowflake' : 'puff',
        rot: Math.random() * Math.PI,
        rotSpeed: (Math.random() - 0.5) * 0.12,
        flip: 0,
        flipSpeed: 0,
        life: 36 + Math.floor(Math.random() * 24),
        maxAlpha: 0.95,
        alpha: 0.95,
      });
    }
  }

  function celebrateChristmas(originX, originY) {
    const cx = originX !== undefined ? originX : width * 0.5;
    const cy = originY !== undefined ? originY : height * 0.42;
    const festiveColors = [
      '#E35F68', // warm crimson red
      '#8EC9A8', // pastel pine / soursop green
      '#B5DEC7', // soft mint pine
      '#FFE082', // fairy gold
      '#F4C152', // rich warm gold
      '#FFFFFF', // crisp snow white
      '#F8B4BA', // blush ribbon
    ];

    const kinds = ['ribbon', 'ribbon', 'snowflake', 'star'];

    for (let i = 0; i < 82; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 3.2 + Math.random() * 9.5;
      particles.push({
        x: cx + (Math.random() - 0.5) * 30,
        y: cy + (Math.random() - 0.5) * 20,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 4.2,
        gravity: 0.14,
        drag: 0.982,
        size: 5 + Math.random() * 6,
        color: festiveColors[Math.floor(Math.random() * festiveColors.length)],
        kind: kinds[Math.floor(Math.random() * kinds.length)],
        rot: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.2,
        flip: Math.random() * Math.PI,
        flipSpeed: 0.08 + Math.random() * 0.14,
        life: 95 + Math.floor(Math.random() * 65),
        maxAlpha: 0.98,
        alpha: 0.98,
      });
    }

    setTimeout(() => {
      for (let i = 0; i < 55; i++) {
        particles.push({
          x: Math.random() * width,
          y: -15 - Math.random() * 90,
          vx: (Math.random() - 0.5) * 2.4,
          vy: 1.8 + Math.random() * 3.4,
          gravity: 0.045,
          drag: 0.992,
          size: 5.5 + Math.random() * 6,
          color: festiveColors[Math.floor(Math.random() * festiveColors.length)],
          kind: i % 2 === 0 ? 'snowflake' : 'ribbon',
          rot: Math.random() * Math.PI * 2,
          rotSpeed: (Math.random() - 0.5) * 0.12,
          flip: Math.random() * Math.PI,
          flipSpeed: 0.1,
          life: 135 + Math.floor(Math.random() * 70),
          maxAlpha: 0.96,
          alpha: 0.96,
        });
      }
    }, 220);
  }

  window.addEventListener('resize', () => {
    resize();
    initFlakes();
  });

  resize();
  initFlakes();
  requestAnimationFrame(animate);

  global.SnowFX = {
    sparkle: spawnSparkles,
    snowPuff: spawnSnowPuff,
    celebrate: celebrateChristmas,
  };
})(window);
