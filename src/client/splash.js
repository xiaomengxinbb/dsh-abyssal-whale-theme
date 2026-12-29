function createSplashController({ getCopy, onDisableAuto }) {
  let overlay = null;
  let rafId = 0;
  let hardTimer = 0;
  let leaveTimer = 0;
  let escHandler = null;
  const SESSION_KEY = 'dsh-awt:splash-played-v1';

  const TONES = {
    crystal: { bg0: '#050a1d', bg1: '#0c1b44', bg2: '#122960', lit: [132, 206, 255], gold: [242, 212, 152], ink: '#eef6ff', light: false },
    velvet: { bg0: '#060916', bg1: '#0f1636', bg2: '#1a234e', lit: [176, 194, 240], gold: [246, 214, 152], ink: '#f6efe2', light: false },
    aurora: { bg0: '#050b22', bg1: '#0e1d4a', bg2: '#201f62', lit: [118, 232, 255], gold: [212, 182, 255], ink: '#effaff', light: false },
    daylight: { bg0: '#f4f9ff', bg1: '#e6f1fe', bg2: '#d9ebff', lit: [37, 99, 235], gold: [204, 146, 48], ink: '#142447', light: true },
  };

  function rgba(rgb, a) {
    return `rgba(${rgb[0]},${rgb[1]},${rgb[2]},${Math.max(0, Math.min(1, a)).toFixed(3)})`;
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

  function drawWhaleFluke(ctx, cx, cy, scale, alpha, color, strokeColor) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(scale, scale);
    ctx.beginPath();
    ctx.moveTo(0, 32);
    ctx.bezierCurveTo(-3, 20, -4, 9, -3, 2);
    ctx.bezierCurveTo(-11, -3, -24, -4, -32, 2);
    ctx.bezierCurveTo(-35, 4, -36, 2, -34, -2);
    ctx.bezierCurveTo(-28, -14, -12, -16, -2, -7);
    ctx.bezierCurveTo(-1, -6, 1, -6, 2, -7);
    ctx.bezierCurveTo(12, -16, 28, -14, 34, -2);
    ctx.bezierCurveTo(36, 2, 35, 4, 32, 2);
    ctx.bezierCurveTo(24, -4, 11, -3, 3, 2);
    ctx.bezierCurveTo(4, 9, 3, 20, 0, 32);
    ctx.closePath();
    ctx.fillStyle = rgba(color, alpha * 0.92);
    ctx.fill();
    ctx.strokeStyle = rgba(strokeColor, alpha);
    ctx.lineWidth = 1.4;
    ctx.stroke();
    ctx.restore();
  }

  function play(state, options = {}) {
    const manual = Boolean(options.manual);
    const mode = options.mode || state.splashMode || 'full';
    if (!state.enabled && !manual) return;
    if (mode === 'off' && !manual) return;
    if (!manual) {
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

    // Hard safety timeout so splash can never lock out the app
    hardTimer = setTimeout(() => cleanup(false), Math.min(6500, duration + 900));

    const stars = Array.from({ length: 64 }, (_, i) => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.7 + (i % 4) * 0.5,
      s: 0.25 + (i % 5) * 0.14,
      p: Math.random() * Math.PI * 2,
    }));
    const sparks = Array.from({ length: 28 }, (_, i) => {
      const ang = (Math.PI * 2 * i) / 28 + (Math.random() - 0.5) * 0.14;
      return { ang, dist: 54 + Math.random() * 140, len: 10 + Math.random() * 24 };
    });
    const CIPHER = 'ABCDEF0123456789✦◇';
    const titleText = 'ABYSSAL WHALE';
    const subText = 'STARLIGHT CRYSTAL · DEEPSEEK HARNESS';
    const startAt = performance.now();

    const frame = (now) => {
      if (!overlay) return;
      const elapsed = now - startAt;
      const p = Math.min(1, elapsed / duration);
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const w = Math.max(320, window.innerWidth || 1280);
      const h = Math.max(240, window.innerHeight || 720);
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
      }
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Background gradient
      const bg = ctx.createRadialGradient(w * 0.5, h * 0.44, 18, w * 0.5, h * 0.5, Math.max(w, h) * 0.72);
      bg.addColorStop(0, tone.bg2);
      bg.addColorStop(0.55, tone.bg1);
      bg.addColorStop(1, tone.bg0);
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // Parallax deep starfield
      for (const st of stars) {
        const sx = st.x * w;
        const sy = ((st.y - p * 0.08 * st.s) % 1 + 1) % 1 * h;
        const tw = 0.25 + 0.65 * (0.5 + 0.5 * Math.sin(elapsed * 0.004 + st.p));
        ctx.beginPath();
        ctx.arc(sx, sy, st.r, 0, Math.PI * 2);
        ctx.fillStyle = rgba(st.p > 4 ? tone.gold : tone.lit, tw * (tone.light ? 0.35 : 0.7));
        ctx.fill();
      }

      const cx = w * 0.5;
      const cy = h * 0.43;

      // Act I: Focus-lock brackets & scanning datum lines (0 .. 0.36)
      const lockIn = Math.min(1, p / 0.28);
      const easeLock = 1 - Math.pow(1 - lockIn, 3);
      const lockSize = 152 - easeLock * 46;
      const lockAlpha = p < 0.72 ? easeLock * 0.7 : Math.max(0, (1 - (p - 0.72) / 0.2) * 0.7);
      if (lockAlpha > 0.01) {
        ctx.strokeStyle = rgba(tone.lit, lockAlpha);
        ctx.lineWidth = 1.4;
        const arm = 18;
        for (const sx of [-1, 1]) {
          for (const sy of [-1, 1]) {
            ctx.beginPath();
            ctx.moveTo(cx + sx * lockSize, cy + sy * (lockSize - arm));
            ctx.lineTo(cx + sx * lockSize, cy + sy * lockSize);
            ctx.lineTo(cx + sx * (lockSize - arm), cy + sy * lockSize);
            ctx.stroke();
          }
        }
      }

      // Act I horizontal scan line
      if (p < 0.48) {
        const scanY = cy - 110 + (p / 0.48) * 220;
        const scanG = ctx.createLinearGradient(cx - 220, scanY, cx + 220, scanY);
        scanG.addColorStop(0, rgba(tone.lit, 0));
        scanG.addColorStop(0.5, rgba(tone.lit, 0.55));
        scanG.addColorStop(1, rgba(tone.lit, 0));
        ctx.fillStyle = scanG;
        ctx.fillRect(cx - 220, scanY, 440, 1.5);
      }

      // Act II: Tilted equatorial orbit halo
      const haloP = Math.max(0, Math.min(1, (p - 0.14) / 0.36));
      if (haloP > 0) {
        const hEase = 1 - Math.pow(1 - haloP, 3);
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(-0.28 + p * 0.12);
        ctx.beginPath();
        ctx.ellipse(0, 0, 118 * hEase, 36 * hEase, 0, 0, Math.PI * 2);
        ctx.strokeStyle = rgba(tone.lit, 0.48 * hEase);
        ctx.lineWidth = 1.4;
        ctx.setLineDash([8, 6]);
        ctx.stroke();
        ctx.setLineDash([]);

        // Counter-orbiting diamond satellites
        for (let k = 0; k < 2; k++) {
          const ang = elapsed * 0.0022 * (k === 0 ? 1 : -1) + k * Math.PI;
          const ox = Math.cos(ang) * 118 * hEase;
          const oy = Math.sin(ang) * 36 * hEase;
          ctx.save();
          ctx.translate(ox, oy);
          ctx.rotate(Math.PI / 4);
          ctx.fillStyle = rgba(k === 0 ? tone.gold : tone.lit, 0.92 * hEase);
          ctx.fillRect(-4, -4, 8, 8);
          ctx.restore();
        }
        ctx.restore();
      }

      // Act II: Faceted crystal monolith assembly
      const monoP = Math.max(0, Math.min(1, (p - 0.1) / 0.34));
      const mEase = 1 - Math.pow(1 - monoP, 3);
      const lift = (1 - mEase) * 26 - Math.max(0, (p - 0.78) / 0.22) * 16;
      const monoCy = cy + lift;
      const monoScale = 0.65 + 0.35 * mEase;
      if (monoP > 0) {
        ctx.save();
        ctx.translate(cx, monoCy);
        ctx.scale(monoScale, monoScale);
        const top = [0, -76];
        const midR = [54, -14];
        const botR = [30, 68];
        const bot = [0, 82];
        const botL = [-30, 68];
        const midL = [-54, -14];

        // Left lit facet
        ctx.beginPath();
        ctx.moveTo(...top); ctx.lineTo(...midL); ctx.lineTo(0, 6); ctx.closePath();
        ctx.fillStyle = rgba(tone.lit, (tone.light ? 0.28 : 0.42) * mEase);
        ctx.fill();

        // Right crystal facet
        ctx.beginPath();
        ctx.moveTo(...top); ctx.lineTo(...midR); ctx.lineTo(0, 6); ctx.closePath();
        ctx.fillStyle = rgba(tone.gold, (tone.light ? 0.22 : 0.26) * mEase);
        ctx.fill();

        // Lower body shards
        ctx.beginPath();
        ctx.moveTo(...midL); ctx.lineTo(...botL); ctx.lineTo(...bot); ctx.lineTo(0, 6); ctx.closePath();
        ctx.fillStyle = rgba(tone.lit, (tone.light ? 0.16 : 0.22) * mEase);
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(...midR); ctx.lineTo(...botR); ctx.lineTo(...bot); ctx.lineTo(0, 6); ctx.closePath();
        ctx.fillStyle = rgba(tone.lit, (tone.light ? 0.12 : 0.14) * mEase);
        ctx.fill();

        // Crisp bevel wireframe
        ctx.beginPath();
        ctx.moveTo(...top); ctx.lineTo(...midR); ctx.lineTo(...botR); ctx.lineTo(...bot); ctx.lineTo(...botL); ctx.lineTo(...midL); ctx.closePath();
        ctx.moveTo(...top); ctx.lineTo(...bot);
        ctx.moveTo(...midL); ctx.lineTo(0, 6); ctx.lineTo(...midR);
        ctx.strokeStyle = rgba(tone.light ? tone.lit : [230, 245, 255], 0.78 * mEase);
        ctx.lineWidth = 1.3;
        ctx.stroke();

        // Central whale-fluke emblem
        drawWhaleFluke(ctx, 0, 14, 1.05, mEase, tone.light ? [37, 99, 235] : [220, 242, 255], tone.gold);
        ctx.restore();
      }

      // Lock-ignition prismatic shockwave ring & 28-streak spark burst
      const burstP = (p - 0.38) / 0.32;
      if (burstP > 0 && burstP < 1) {
        const bEase = 1 - Math.pow(1 - burstP, 3);
        const fade = 1 - burstP;
        ctx.beginPath();
        ctx.arc(cx, cy, 48 + bEase * 190, 0, Math.PI * 2);
        ctx.strokeStyle = rgba(tone.lit, fade * 0.65);
        ctx.lineWidth = 2.2 * fade;
        ctx.stroke();

        ctx.lineWidth = 1.5;
        for (const sp of sparks) {
          const r0 = 26 + bEase * sp.dist;
          const r1 = r0 + sp.len * fade;
          ctx.beginPath();
          ctx.moveTo(cx + Math.cos(sp.ang) * r0, cy + Math.sin(sp.ang) * r0);
          ctx.lineTo(cx + Math.cos(sp.ang) * r1, cy + Math.sin(sp.ang) * r1);
          ctx.strokeStyle = rgba(sp.dist > 130 ? tone.gold : tone.lit, fade * 0.85);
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
        ctx.font = '600 28px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillStyle = tone.ink;
        ctx.fillText(rendered, cx, cy + 128);

        ctx.font = '500 11.5px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
        ctx.fillStyle = rgba(tone.lit, 0.82);
        const subLen = Math.round(subText.length * Math.min(1, Math.max(0, (p - 0.45) / 0.28)));
        ctx.fillText(subText.slice(0, subLen), cx, cy + 154);

        // 7-bar spectrum micro-HUD
        const hudY = cy + 174;
        for (let b = 0; b < 7; b++) {
          const bh = 4 + Math.abs(Math.sin(elapsed * 0.008 + b * 0.7)) * 10 * textP;
          ctx.fillStyle = rgba(b === 3 ? tone.gold : tone.lit, 0.72);
          ctx.fillRect(cx - 26 + b * 8, hudY - bh * 0.5, 4, bh);
        }
        ctx.restore();
      }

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
