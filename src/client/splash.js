function createSplashController({ getCopy, onDisableAuto }) {
  let overlay = null;
  let rafId = 0;
  let hardTimer = 0;
  let leaveTimer = 0;
  let escHandler = null;
  const SESSION_KEY = 'dsh-awt:splash-played-v1';

  // Official DeepSeek whale icon (24x24, evenodd fill rule preserves belly cutout and smiling eye)
  const WHALE_PATH_D =
    'M23.748 4.482c-.254-.124-.364.113-.512.234-.051.039-.094.09-.137.136-.372.397-.806.657-1.373.626-.829-.046-1.537.214-2.163.848-.133-.782-.575-1.248-1.247-1.548-.352-.156-.708-.311-.955-.65-.172-.241-.219-.51-.305-.774-.055-.16-.11-.323-.293-.35-.2-.031-.278.136-.356.276-.313.572-.434 1.202-.422 1.84.027 1.436.633 2.58 1.838 3.393.137.093.172.187.129.323-.082.28-.18.552-.266.833-.055.179-.137.217-.329.14a5.526 5.526 0 01-1.736-1.18c-.857-.828-1.631-1.742-2.597-2.458a11.365 11.365 0 00-.689-.471c-.985-.957.13-1.743.388-1.836.27-.098.093-.432-.779-.428-.872.004-1.67.295-2.687.684a3.055 3.055 0 01-.465.137 9.597 9.597 0 00-2.883-.102c-1.885.21-3.39 1.102-4.497 2.623C.082 8.606-.231 10.684.152 12.85c.403 2.284 1.569 4.175 3.36 5.653 1.858 1.533 3.997 2.284 6.438 2.14 1.482-.085 3.133-.284 4.994-1.86.47.234.962.327 1.78.397.63.059 1.236-.03 1.705-.128.735-.156.684-.837.419-.961-2.155-1.004-1.682-.595-2.113-.926 1.096-1.296 2.746-2.642 3.392-7.003.05-.347.007-.565 0-.845-.004-.17.035-.237.23-.256a4.173 4.173 0 001.545-.475c1.396-.763 1.96-2.015 2.093-3.517.02-.23-.004-.467-.247-.588zM11.581 18c-2.089-1.642-3.102-2.183-3.52-2.16-.392.024-.321.471-.235.763.09.288.207.486.371.739.114.167.192.416-.113.603-.673.416-1.842-.14-1.897-.167-1.361-.802-2.5-1.86-3.301-3.307-.774-1.393-1.224-2.887-1.298-4.482-.02-.386.093-.522.477-.592a4.696 4.696 0 011.529-.039c2.132.312 3.946 1.265 5.468 2.774.868.86 1.525 1.887 2.202 2.891.72 1.066 1.494 2.082 2.48 2.914.348.292.625.514.891.677-.802.09-2.14.11-3.054-.614zm1-6.44a.306.306 0 01.415-.287.302.302 0 01.2.288.306.306 0 01-.31.307.303.303 0 01-.304-.308zm3.11 1.596c-.2.081-.399.151-.59.16a1.245 1.245 0 01-.798-.254c-.274-.23-.47-.358-.552-.758a1.73 1.73 0 01.016-.588c.07-.327-.008-.537-.239-.727-.187-.156-.426-.199-.688-.199a.559.559 0 01-.254-.078c-.11-.054-.2-.19-.114-.358.028-.054.16-.186.192-.21.356-.202.767-.136 1.146.016.352.144.618.408 1.001.782.391.451.462.576.685.914.176.265.336.537.445.848.067.195-.019.354-.25.452z';
  const WHALE_CX = 11.9;
  const WHALE_CY = 11.75;
  const whalePath = typeof Path2D === 'function' ? new Path2D(WHALE_PATH_D) : null;

  const CODE_SNIPPETS = [
    'const tools = ctx.tools;',
    'await runtime.start();',
    'ctx.effect(() => {});',
    'useSession({ cwd });',
    'agent.run(prompt);',
    'return next(event);',
    'turn/end // resolved',
    'yield tool.invoke();',
    'is a plugin bundle',
    'stream.delta(chunk);',
    "ctx.inject(['slots']);",
    'workspace = cwd;',
    'const loop = async () =>',
    'emit("splash:ignite");',
    'whale.crystalize(1.0);',
    'for (const s of shards)',
  ];

  const TONES = {
    crystal: {
      bg0: '#050a1d', bg1: '#0c1b44', bg2: '#132d68',
      lit: [132, 206, 255], mid: [58, 128, 240], deep: [18, 42, 108],
      gold: [242, 212, 152], code: [152, 214, 255], ink: '#eef6ff', light: false,
    },
    velvet: {
      bg0: '#060916', bg1: '#0f1636', bg2: '#1c2654',
      lit: [184, 202, 248], mid: [88, 114, 198], deep: [24, 34, 82],
      gold: [246, 214, 152], code: [198, 212, 248], ink: '#f6efe2', light: false,
    },
    aurora: {
      bg0: '#050b22', bg1: '#0e1d4a', bg2: '#22216a',
      lit: [118, 234, 255], mid: [96, 150, 255], deep: [46, 36, 122],
      gold: [214, 184, 255], code: [132, 236, 255], ink: '#effaff', light: false,
    },
    daylight: {
      bg0: '#f4f9ff', bg1: '#e6f1fe', bg2: '#d4e8ff',
      lit: [37, 99, 235], mid: [96, 165, 250], deep: [29, 78, 216],
      gold: [204, 146, 48], code: [37, 99, 235], ink: '#142447', light: true,
    },
  };

  function rgba(rgb, a) {
    return `rgba(${rgb[0]},${rgb[1]},${rgb[2]},${Math.max(0, Math.min(1, a)).toFixed(3)})`;
  }

  function hash(n) {
    const x = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
    return x - Math.floor(x);
  }

  function reducedMotion() {
    try {
      return typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    } catch {
      return false;
    }
  }

  function cleanup(immediate = false) {
    if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
    if (hardTimer) { clearTimeout(hardTimer); hardTimer = 0; }
    if (escHandler) { window.removeEventListener('keydown', escHandler); escHandler = null; }
    if (!overlay) return;
    const node = overlay;
    overlay = null;
    if (immediate) {
      if (leaveTimer) { clearTimeout(leaveTimer); leaveTimer = 0; }
      node.remove();
      return;
    }
    node.classList.add('is-leaving');
    leaveTimer = setTimeout(() => {
      node.remove();
      leaveTimer = 0;
    }, 460);
  }

  function drawStarGlint(ctx, x, y, r, color, alpha) {
    if (alpha <= 0.01) return;
    ctx.save();
    ctx.translate(x, y);
    ctx.beginPath();
    ctx.moveTo(0, -r);
    ctx.quadraticCurveTo(0, 0, r, 0);
    ctx.quadraticCurveTo(0, 0, 0, r);
    ctx.quadraticCurveTo(0, 0, -r, 0);
    ctx.quadraticCurveTo(0, 0, 0, -r);
    ctx.closePath();
    ctx.fillStyle = rgba(color, alpha);
    ctx.fill();
    ctx.restore();
  }

  function buildCodeWhaleLayers(w, h, dpr, tone) {
    if (!whalePath) return null;
    const boxW = Math.round(Math.min(w * 0.78, h * 0.94));
    const boxH = Math.round(boxW * 0.76);
    const scale = Math.min((boxW * 0.86) / 24, (boxH * 0.86) / 18.2);
    const pw = Math.max(64, Math.round(boxW * dpr));
    const ph = Math.max(48, Math.round(boxH * dpr));

    const makeCanvas = () => {
      const c = document.createElement('canvas');
      c.width = pw;
      c.height = ph;
      return c;
    };

    const baseCanvas = makeCanvas();
    const glowCanvas = makeCanvas();
    const bctx = baseCanvas.getContext('2d');
    const gctx = glowCanvas.getContext('2d');
    if (!bctx || !gctx) return null;

    const fontSize = Math.max(9, Math.round(boxW / 64));
    const lineH = Math.round(fontSize * 1.48);

    for (const [cctx, isGlow] of [[bctx, false], [gctx, true]]) {
      cctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Subtle atmospheric silhouette tint inside the giant whale
      cctx.save();
      cctx.translate(boxW * 0.5, boxH * 0.5);
      cctx.scale(scale, scale);
      cctx.translate(-WHALE_CX, -WHALE_CY);
      cctx.clip(whalePath, 'evenodd');
      cctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (!isGlow) {
        const tint = cctx.createRadialGradient(
          boxW * 0.48, boxH * 0.46, boxW * 0.04,
          boxW * 0.5, boxH * 0.5, boxW * 0.54,
        );
        tint.addColorStop(0, rgba(tone.lit, tone.light ? 0.075 : 0.09));
        tint.addColorStop(0.65, rgba(tone.mid, tone.light ? 0.04 : 0.055));
        tint.addColorStop(1, rgba(tone.deep, tone.light ? 0.02 : 0.03));
        cctx.fillStyle = tint;
        cctx.fillRect(0, 0, boxW, boxH);
      }

      cctx.font = `${isGlow ? '600' : '500'} ${fontSize}px ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace`;
      cctx.textBaseline = 'top';

      let row = 0;
      for (let y = 0; y < boxH; y += lineH) {
        let x = -((row * 47) % 120);
        let col = 0;
        while (x < boxW) {
          const phrase = CODE_SNIPPETS[(row * 5 + col * 3) % CODE_SNIPPETS.length];
          const seed = hash(row * 31.7 + col * 13.3);
          if (isGlow) {
            if (seed > 0.68) {
              cctx.fillStyle = seed > 0.9 ? rgba(tone.gold, tone.light ? 0.68 : 0.9) : rgba(tone.lit, tone.light ? 0.62 : 0.88);
              cctx.fillText(phrase, x, y);
            }
          } else {
            const alpha = tone.light
              ? (0.1 + seed * 0.12)
              : (0.13 + seed * 0.16);
            cctx.fillStyle = rgba(seed > 0.86 ? tone.gold : tone.code, alpha);
            cctx.fillText(phrase, x, y);
          }
          x += Math.round(phrase.length * fontSize * 0.62) + 12;
          col++;
        }
        row++;
      }
      cctx.restore();

      // Delicate ghostly rim outlining the giant ethereal whale
      cctx.save();
      cctx.translate(boxW * 0.5, boxH * 0.5);
      cctx.scale(scale, scale);
      cctx.translate(-WHALE_CX, -WHALE_CY);
      cctx.strokeStyle = isGlow
        ? rgba(tone.lit, tone.light ? 0.28 : 0.36)
        : rgba(tone.lit, tone.light ? 0.09 : 0.12);
      cctx.lineWidth = isGlow ? 0.065 : 0.038;
      cctx.stroke(whalePath);
      cctx.restore();
    }

    return { baseCanvas, glowCanvas, boxW, boxH, w, h, dpr };
  }

  function drawHeroWhale(ctx, cx, cy, scale, p, elapsed, tone) {
    if (!whalePath) return;

    const reveal = Math.max(0, Math.min(1, (p - 0.12) / 0.3));
    const ease = 1 - Math.pow(1 - reveal, 3);
    const wireIn = Math.max(0, Math.min(1, (p - 0.03) / 0.32));
    const lift = (1 - ease) * 18 - Math.max(0, (p - 0.78) / 0.22) * 14;
    const drawScale = scale * (0.86 + 0.14 * ease);

    ctx.save();
    ctx.translate(cx, cy + lift);
    ctx.scale(drawScale, drawScale);
    ctx.translate(-WHALE_CX, -WHALE_CY);

    // Act I: Blueprint wireframe scan reveal
    if (wireIn > 0 && p < 0.55) {
      const scanCut = 2.5 + Math.min(1, wireIn * 1.15) * 19.5;
      const wireAlpha = (p < 0.36 ? 0.72 : Math.max(0, 0.72 * (1 - (p - 0.36) / 0.19))) * wireIn;
      ctx.save();
      ctx.beginPath();
      ctx.rect(-1, 0, 26, scanCut);
      ctx.clip();
      ctx.strokeStyle = rgba(tone.light ? tone.deep : tone.lit, wireAlpha);
      ctx.lineWidth = 0.13;
      ctx.setLineDash([0.55, 0.35]);
      ctx.stroke(whalePath);
      ctx.setLineDash([]);
      ctx.restore();
    }

    // Act II–III: Solid faceted crystal DSH whale
    if (reveal > 0) {
      ctx.save();
      ctx.globalAlpha = ease;

      // Soft outer luminescence
      ctx.save();
      ctx.shadowColor = rgba(tone.light ? tone.mid : tone.lit, tone.light ? 0.38 : 0.72);
      ctx.shadowBlur = tone.light ? 22 : 34;
      const baseGrad = ctx.createLinearGradient(0, 3, 24, 21);
      if (tone.light) {
        baseGrad.addColorStop(0, rgba([224, 240, 255], 0.96));
        baseGrad.addColorStop(0.45, rgba([96, 165, 250], 0.94));
        baseGrad.addColorStop(1, rgba([30, 64, 175], 0.96));
      } else {
        baseGrad.addColorStop(0, rgba([232, 246, 255], 0.97));
        baseGrad.addColorStop(0.38, rgba(tone.lit, 0.94));
        baseGrad.addColorStop(0.76, rgba(tone.mid, 0.94));
        baseGrad.addColorStop(1, rgba(tone.deep, 0.98));
      }
      ctx.fillStyle = baseGrad;
      ctx.fill(whalePath, 'evenodd');
      ctx.restore();

      // Clipped interior crystal prism facets + subtle code glimmer + specular sweep
      ctx.save();
      ctx.clip(whalePath, 'evenodd');

      // Upper crown crystal plane
      ctx.beginPath();
      ctx.moveTo(0, 4); ctx.lineTo(14.5, 4); ctx.lineTo(9.8, 12.2); ctx.lineTo(0, 14.5); ctx.closePath();
      ctx.fillStyle = rgba([255, 255, 255], tone.light ? 0.34 : 0.28);
      ctx.fill();

      // Tail fluke champagne-gold prismatic highlight
      ctx.beginPath();
      ctx.moveTo(14.5, 4); ctx.lineTo(24.5, 3); ctx.lineTo(22.5, 13.5); ctx.lineTo(14.2, 11.4); ctx.closePath();
      ctx.fillStyle = rgba(tone.gold, tone.light ? 0.26 : 0.28);
      ctx.fill();

      // Lower deep sapphire refraction facet
      ctx.beginPath();
      ctx.moveTo(0, 14.5); ctx.lineTo(9.8, 12.2); ctx.lineTo(14.2, 11.4); ctx.lineTo(22.5, 21.5); ctx.lineTo(0, 21.5); ctx.closePath();
      ctx.fillStyle = rgba(tone.deep, tone.light ? 0.28 : 0.42);
      ctx.fill();

      // Fine internal crystal ridge lines
      ctx.beginPath();
      ctx.moveTo(3.2, 7.6); ctx.lineTo(9.8, 12.2); ctx.lineTo(17.8, 7.4);
      ctx.moveTo(9.8, 12.2); ctx.lineTo(14.2, 11.4); ctx.lineTo(19.6, 17.6);
      ctx.moveTo(9.8, 12.2); ctx.lineTo(11.6, 20.6);
      ctx.strokeStyle = rgba([255, 255, 255], tone.light ? 0.42 : 0.32);
      ctx.lineWidth = 0.085;
      ctx.stroke();

      // Tiny inner code shimmer (echoes the giant code-whale backdrop)
      ctx.save();
      ctx.font = '600 0.72px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';
      ctx.fillStyle = rgba([255, 255, 255], tone.light ? 0.22 : 0.16);
      ctx.fillText('ctx.run()', 2.2, 8.2);
      ctx.fillText('dsh.whale', 1.4, 15.8);
      ctx.fillText('emit(★)', 14.6, 14.8);
      ctx.fillText('async', 16.5, 9.2);
      ctx.restore();

      // Diagonal sweeping specular sheen
      const sweep = ((p - 0.3) / 0.52);
      if (sweep > -0.2 && sweep < 1.2) {
        const sx = -4 + sweep * 32;
        const sg = ctx.createLinearGradient(sx - 3.6, 2, sx + 3.6, 21);
        sg.addColorStop(0, 'rgba(255,255,255,0)');
        sg.addColorStop(0.5, rgba([255, 255, 255], tone.light ? 0.55 : 0.48));
        sg.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = sg;
        ctx.fillRect(-1, 0, 26, 24);
      }

      ctx.restore();

      // Crisp crystal bevel outline
      ctx.strokeStyle = rgba(tone.light ? [255, 255, 255] : [238, 248, 255], 0.9 * ease);
      ctx.lineWidth = 0.16;
      ctx.stroke(whalePath);

      // Subtle gold accent edge glint near top tail & dorsal fin
      const glintAlpha = (0.45 + 0.45 * Math.sin(elapsed * 0.006)) * ease;
      drawStarGlint(ctx, 21.8, 5.2, 1.55, tone.gold, glintAlpha);
      drawStarGlint(ctx, 13.0, 11.4, 0.95, [255, 255, 255], glintAlpha * 0.92);
      ctx.restore();
    }

    ctx.restore();
  }

  function play(state, options = {}) {
    const manual = Boolean(options.manual);
    const hasFixed = typeof options.fixedProgress === 'number' && Number.isFinite(options.fixedProgress);
    const mode = options.mode || state.splashMode || 'full';
    if (!state.enabled && !manual && !hasFixed) return;
    if (mode === 'off' && !manual && !hasFixed) return;
    if (!manual && !hasFixed) {
      try {
        if (sessionStorage.getItem(SESSION_KEY) === '1') return;
        sessionStorage.setItem(SESSION_KEY, '1');
      } catch {}
    }

    cleanup(true);

    const tone = TONES[state.preset] || TONES.crystal;
    const copy = getCopy(state.lang);
    const duration = reducedMotion() ? 650 : (mode === 'fast' ? 2300 : 4400);

    overlay = document.createElement('div');
    overlay.id = 'dsh-awt-splash';
    overlay.setAttribute('data-tone', tone.light ? 'light' : 'dark');
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-label', copy.brandTitle);

    const canvas = document.createElement('canvas');
    const controls = document.createElement('div');
    controls.className = 'awt-splash-controls';
    const hint = document.createElement('span');
    hint.className = 'awt-splash-hint';
    hint.textContent = copy.splashSkip;
    const btnNoAuto = document.createElement('button');
    btnNoAuto.type = 'button';
    btnNoAuto.className = 'awt-splash-btn';
    btnNoAuto.textContent = copy.splashNoAuto;
    btnNoAuto.addEventListener('click', (e) => {
      e.stopPropagation();
      if (typeof onDisableAuto === 'function') onDisableAuto();
      cleanup(false);
    });

    controls.append(hint, btnNoAuto);
    overlay.append(canvas, controls);
    overlay.addEventListener('click', () => cleanup(false));
    document.body.appendChild(overlay);

    escHandler = (e) => {
      if (e.key === 'Escape') cleanup(false);
    };
    window.addEventListener('keydown', escHandler);

    if (!hasFixed) {
      hardTimer = setTimeout(() => cleanup(false), Math.min(6500, duration + 900));
    }

    const stars = Array.from({ length: 72 }, (_, i) => ({
      x: hash(i * 1.37 + 0.1),
      y: hash(i * 2.91 + 0.7),
      r: 0.7 + (i % 4) * 0.48,
      s: 0.25 + (i % 5) * 0.14,
      p: hash(i * 4.13) * Math.PI * 2,
    }));
    const sparks = Array.from({ length: 28 }, (_, i) => {
      const ang = (Math.PI * 2 * i) / 28 + (hash(i * 7.3) - 0.5) * 0.14;
      return { ang, dist: 64 + hash(i * 3.1 + 1.4) * 155, len: 12 + hash(i * 5.7) * 26 };
    });
    const shards = Array.from({ length: 24 }, (_, i) => {
      const ang = (Math.PI * 2 * i) / 24 + (hash(i * 9.1) - 0.5) * 0.18;
      return {
        ang,
        dist: 170 + hash(i * 2.3 + 5.1) * 165,
        size: 4 + hash(i * 6.7) * 7,
        rot: hash(i * 8.9) * Math.PI * 2,
        gold: i % 4 === 0,
      };
    });

    const CIPHER = 'ABCDEF0123456789✦◇';
    const titleText = 'BIG FAT FISH';
    const subText = 'STARLIGHT CRYSTAL · DEEPSEEK HARNESS';
    let codeLayers = null;
    const startAt = performance.now();

    const drawFrame = (p, elapsed) => {
      if (!overlay) return;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const w = Math.max(320, window.innerWidth || 1280);
      const h = Math.max(240, window.innerHeight || 720);
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
      }
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      if (!codeLayers || codeLayers.w !== w || codeLayers.h !== h || codeLayers.dpr !== dpr) {
        codeLayers = buildCodeWhaleLayers(w, h, dpr, tone);
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Background atmospheric gradient
      const bg = ctx.createRadialGradient(w * 0.5, h * 0.43, 18, w * 0.5, h * 0.5, Math.max(w, h) * 0.74);
      bg.addColorStop(0, tone.bg2);
      bg.addColorStop(0.55, tone.bg1);
      bg.addColorStop(1, tone.bg0);
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // Parallax deep starfield
      for (const st of stars) {
        const sx = st.x * w;
        const sy = (((st.y - p * 0.08 * st.s) % 1) + 1) % 1 * h;
        const tw = 0.28 + 0.62 * (0.5 + 0.5 * Math.sin(elapsed * 0.004 + st.p));
        ctx.beginPath();
        ctx.arc(sx, sy, st.r, 0, Math.PI * 2);
        ctx.fillStyle = rgba(st.p > 4.1 ? tone.gold : tone.lit, tw * (tone.light ? 0.36 : 0.72));
        ctx.fill();
      }

      const cx = w * 0.5;
      const cy = h * 0.40;

      // Grand ethereal code-mosaic DSH whale backdrop (inspired by DSH click-logo easter egg)
      if (codeLayers) {
        const bw = codeLayers.boxW;
        const bh = codeLayers.boxH;
        const bx = Math.round(cx - bw * 0.5);
        const floatY = Math.sin(elapsed * 0.0012) * 5 - Math.max(0, (p - 0.78) / 0.22) * 18;
        const by = Math.round(cy - bh * 0.5 + floatY);
        const scanReveal = Math.min(1, p / 0.4);
        const fadeOut = p < 0.8 ? 1 : Math.max(0, 1 - (p - 0.8) / 0.2);
        const baseAlpha = (0.85 * Math.min(1, p / 0.14)) * fadeOut;

        if (baseAlpha > 0.01) {
          ctx.save();
          ctx.beginPath();
          ctx.rect(bx, by, bw, bh * scanReveal);
          ctx.clip();
          ctx.globalAlpha = baseAlpha;
          ctx.drawImage(codeLayers.baseCanvas, bx, by, bw, bh);

          // Ignition flare illuminates code tokens inside the giant whale silhouette
          const flare = p > 0.33 && p < 0.74
            ? Math.sin(((p - 0.33) / 0.41) * Math.PI)
            : 0;
          if (flare > 0.02) {
            ctx.globalAlpha = baseAlpha * flare * (tone.light ? 0.55 : 0.78);
            ctx.drawImage(codeLayers.glowCanvas, bx, by, bw, bh);
          }
          ctx.restore();
        }
      }

      // Act I: Focus-lock brackets & horizontal laser scan line
      const lockIn = Math.min(1, p / 0.28);
      const easeLock = 1 - Math.pow(1 - lockIn, 3);
      const lockW = 196 - easeLock * 48;
      const lockH = 148 - easeLock * 36;
      const lockAlpha = p < 0.74 ? easeLock * 0.68 : Math.max(0, (1 - (p - 0.74) / 0.2) * 0.68);
      if (lockAlpha > 0.01) {
        ctx.strokeStyle = rgba(tone.lit, lockAlpha);
        ctx.lineWidth = 1.4;
        const arm = 18;
        for (const sx of [-1, 1]) {
          for (const sy of [-1, 1]) {
            ctx.beginPath();
            ctx.moveTo(cx + sx * lockW, cy + sy * (lockH - arm));
            ctx.lineTo(cx + sx * lockW, cy + sy * lockH);
            ctx.lineTo(cx + sx * (lockW - arm), cy + sy * lockH);
            ctx.stroke();
          }
        }
      }

      if (p < 0.44) {
        const sp = p / 0.44;
        const scanY = cy - 165 + sp * 330;
        const scanG = ctx.createLinearGradient(cx - 280, scanY, cx + 280, scanY);
        scanG.addColorStop(0, rgba(tone.lit, 0));
        scanG.addColorStop(0.5, rgba(tone.lit, 0.72 * (1 - Math.max(0, sp - 0.75) * 4)));
        scanG.addColorStop(1, rgba(tone.lit, 0));
        ctx.fillStyle = scanG;
        ctx.fillRect(cx - 280, scanY, 560, 1.8);
      }

      // Act II: Tilted equatorial starlight orbit ring
      const haloP = Math.max(0, Math.min(1, (p - 0.14) / 0.34));
      if (haloP > 0) {
        const hEase = 1 - Math.pow(1 - haloP, 3);
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(-0.26 + p * 0.1);
        ctx.beginPath();
        ctx.ellipse(0, 0, 134 * hEase, 40 * hEase, 0, 0, Math.PI * 2);
        ctx.strokeStyle = rgba(tone.lit, 0.46 * hEase);
        ctx.lineWidth = 1.4;
        ctx.setLineDash([8, 6]);
        ctx.stroke();
        ctx.setLineDash([]);

        for (let k = 0; k < 2; k++) {
          const ang = elapsed * 0.0022 * (k === 0 ? 1 : -1) + k * Math.PI;
          const ox = Math.cos(ang) * 134 * hEase;
          const oy = Math.sin(ang) * 40 * hEase;
          ctx.save();
          ctx.translate(ox, oy);
          ctx.rotate(Math.PI / 4);
          ctx.fillStyle = rgba(k === 0 ? tone.gold : tone.lit, 0.94 * hEase);
          ctx.fillRect(-4, -4, 8, 8);
          ctx.restore();
        }
        ctx.restore();
      }

      // 24 converging prismatic crystal shards snapping into the whale emblem
      const shardP = (p - 0.06) / 0.32;
      if (shardP > 0 && shardP < 1) {
        const sEase = Math.pow(shardP, 2.2);
        const rem = 1 - sEase;
        const alpha = Math.min(1, shardP * 3) * (1 - Math.pow(shardP, 4));
        for (const sh of shards) {
          const dist = sh.dist * rem;
          const x = cx + Math.cos(sh.ang) * dist;
          const y = cy + Math.sin(sh.ang) * dist * 0.78;
          ctx.save();
          ctx.translate(x, y);
          ctx.rotate(sh.rot + shardP * 2.2);
          ctx.beginPath();
          ctx.moveTo(0, -sh.size);
          ctx.lineTo(sh.size * 0.58, 0);
          ctx.lineTo(0, sh.size * 1.15);
          ctx.lineTo(-sh.size * 0.58, 0);
          ctx.closePath();
          ctx.fillStyle = rgba(sh.gold ? tone.gold : tone.lit, alpha * 0.85);
          ctx.fill();
          ctx.restore();
        }
      }

      // Foreground Hero: Faceted Crystal DSH 大肥鱼
      const heroScale = Math.max(6.2, Math.min(9.6, Math.min(w, h) / 76));
      drawHeroWhale(ctx, cx, cy, heroScale, p, elapsed, tone);

      // Lock-ignition prismatic shockwave ring & 28-streak spark burst
      const burstP = (p - 0.38) / 0.32;
      if (burstP > 0 && burstP < 1) {
        const bEase = 1 - Math.pow(1 - burstP, 3);
        const fade = 1 - burstP;
        ctx.beginPath();
        ctx.arc(cx, cy, 56 + bEase * 210, 0, Math.PI * 2);
        ctx.strokeStyle = rgba(tone.lit, fade * 0.68);
        ctx.lineWidth = 2.4 * fade;
        ctx.stroke();

        ctx.lineWidth = 1.5;
        for (const sp of sparks) {
          const r0 = 32 + bEase * sp.dist;
          const r1 = r0 + sp.len * fade;
          ctx.beginPath();
          ctx.moveTo(cx + Math.cos(sp.ang) * r0, cy + Math.sin(sp.ang) * r0);
          ctx.lineTo(cx + Math.cos(sp.ang) * r1, cy + Math.sin(sp.ang) * r1);
          ctx.strokeStyle = rgba(sp.dist > 140 ? tone.gold : tone.lit, fade * 0.88);
          ctx.stroke();
        }
      }

      // Act III: Cipher-decode wordmark & telemetry spectrum
      const textP = Math.max(0, Math.min(1, (p - 0.34) / 0.3));
      if (textP > 0) {
        let rendered = '';
        for (let i = 0; i < titleText.length; i++) {
          const ch = titleText[i];
          if (ch === ' ') { rendered += ' '; continue; }
          const threshold = (i + 1) / titleText.length;
          rendered += textP >= threshold ? ch : CIPHER[(Math.floor(elapsed / 42) + i * 3) % CIPHER.length];
        }
        ctx.save();
        ctx.globalAlpha = Math.min(1, textP * 1.4);

        // Soft seamless ambient halo (matches bg RGB at alpha 0 to avoid dark interpolation fringe)
        ctx.save();
        ctx.translate(cx, cy + 166);
        ctx.scale(2.1, 0.72);
        const haloRgb = tone.light ? [238, 246, 255] : [10, 22, 56];
        const textHalo = ctx.createRadialGradient(0, 0, 12, 0, 0, 118);
        textHalo.addColorStop(0, rgba(haloRgb, tone.light ? 0.88 : 0.78));
        textHalo.addColorStop(0.55, rgba(haloRgb, tone.light ? 0.42 : 0.36));
        textHalo.addColorStop(1, rgba(haloRgb, 0));
        ctx.fillStyle = textHalo;
        ctx.beginPath();
        ctx.arc(0, 0, 118, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        ctx.font = '600 28px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillStyle = tone.ink;
        ctx.shadowColor = tone.light ? 'rgba(255,255,255,0.85)' : 'rgba(5,12,34,0.9)';
        ctx.shadowBlur = 12;
        ctx.fillText(rendered, cx, cy + 150);

        ctx.font = '500 11.5px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
        ctx.fillStyle = rgba(tone.lit, 0.92);
        const subLen = Math.round(subText.length * Math.min(1, Math.max(0, (p - 0.45) / 0.28)));
        ctx.fillText(subText.slice(0, subLen), cx, cy + 176);

        ctx.shadowBlur = 0;
        // 7-bar spectrum micro-HUD
        const hudY = cy + 196;
        for (let b = 0; b < 7; b++) {
          const bh = 4 + Math.abs(Math.sin(elapsed * 0.008 + b * 0.7)) * 10 * textP;
          ctx.fillStyle = rgba(b === 3 ? tone.gold : tone.lit, 0.8);
          ctx.fillRect(cx - 26 + b * 8, hudY - bh * 0.5, 4, bh);
        }
        ctx.restore();
      }
    };

    if (hasFixed) {
      const p = Math.max(0, Math.min(1, options.fixedProgress));
      drawFrame(p, p * duration);
      return;
    }

    const frame = (now) => {
      if (!overlay) return;
      const elapsed = now - startAt;
      const p = Math.min(1, elapsed / duration);
      drawFrame(p, elapsed);
      if (p >= 1) {
        cleanup(false);
        return;
      }
      rafId = requestAnimationFrame(frame);
    };
    rafId = requestAnimationFrame(frame);
  }

  function dispose() {
    cleanup(true);
  }

  return { play, dispose };
}
