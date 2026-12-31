function createSidebarArtController() {
  let canvas = null;
  let hostEl = null;
  let rafId = 0;
  let enabled = false;
  let preset = 'crystal';
  let mouseX = 0.5;
  let mouseY = 0.45;
  let targetX = 0.5;
  let targetY = 0.45;
  let moveHandler = null;
  let leaveHandler = null;
  let hiddenHandler = null;

  const PALETTES = {
    crystal: {
      lit: [122, 198, 255],
      mid: [62, 118, 224],
      dark: [16, 34, 82],
      gold: [242, 212, 152],
      line: [176, 222, 255],
      alpha: 0.24,
    },
    velvet: {
      lit: [166, 186, 238],
      mid: [72, 92, 168],
      dark: [18, 24, 58],
      gold: [244, 210, 146],
      line: [236, 214, 174],
      alpha: 0.22,
    },
    aurora: {
      lit: [112, 232, 255],
      mid: [142, 134, 246],
      dark: [18, 30, 82],
      gold: [236, 176, 234],
      line: [158, 232, 255],
      alpha: 0.28,
    },
    daylight: {
      lit: [72, 152, 248],
      mid: [124, 168, 242],
      dark: [212, 230, 252],
      gold: [222, 176, 86],
      line: [58, 122, 216],
      alpha: 0.22,
    },
  };

  function rgba(rgb, a) {
    return `rgba(${rgb[0]},${rgb[1]},${rgb[2]},${a.toFixed(3)})`;
  }

  // Precomputed abstract deep-sea crystal monolith shards (normalized coordinates)
  const SHARDS = [
    { pts: [[0.18, 0.14], [0.56, 0.28], [0.42, 0.56], [0.06, 0.42]], z: 0.7, tone: 'lit' },
    { pts: [[0.56, 0.28], [0.92, 0.18], [0.84, 0.62], [0.42, 0.56]], z: 0.45, tone: 'mid' },
    { pts: [[0.06, 0.42], [0.42, 0.56], [0.28, 0.86], [-0.04, 0.74]], z: 0.55, tone: 'dark' },
    { pts: [[0.42, 0.56], [0.84, 0.62], [0.76, 0.94], [0.28, 0.86]], z: 0.9, tone: 'lit' },
    { pts: [[0.66, 0.04], [0.98, 0.10], [0.88, 0.34], [0.58, 0.24]], z: 0.35, tone: 'gold' },
    { pts: [[0.10, 0.68], [0.52, 0.72], [0.36, 0.98], [0.02, 0.92]], z: 0.8, tone: 'mid' },
  ];

  const STARS = Array.from({ length: 14 }, (_, i) => ({
    x: ((i * 73) % 94 + 3) / 100,
    y: ((i * 41 + 17) % 90 + 5) / 100,
    r: 1.0 + (i % 3) * 0.6,
    p: i * 0.9,
  }));

  function stopLoop() {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
  }

  function detachHostListeners() {
    if (hostEl && moveHandler) hostEl.removeEventListener('pointermove', moveHandler);
    if (hostEl && leaveHandler) hostEl.removeEventListener('pointerleave', leaveHandler);
    moveHandler = null;
    leaveHandler = null;
  }

  function reducedMotion() {
    try {
      return typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    } catch {
      return false;
    }
  }

  function drawFrame(now) {
    if (!canvas || !canvas.isConnected || !enabled || document.hidden) {
      rafId = 0;
      return;
    }
    const rect = canvas.getBoundingClientRect();
    const w = rect.width;
    const h = rect.height;
    if (w < 60 || h < 80) {
      rafId = requestAnimationFrame(drawFrame);
      return;
    }
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const pw = Math.round(w * dpr);
    const ph = Math.round(h * dpr);
    if (canvas.width !== pw || canvas.height !== ph) {
      canvas.width = pw;
      canvas.height = ph;
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    mouseX += (targetX - mouseX) * 0.08;
    mouseY += (targetY - mouseY) * 0.08;
    const t = (now || performance.now()) * 0.00055;
    const pal = PALETTES[preset] || PALETTES.crystal;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    // Subtle whale-constellation oblique fault rails
    ctx.save();
    ctx.strokeStyle = rgba(pal.line, preset === 'daylight' ? 0.14 : 0.12);
    ctx.lineWidth = 1;
    const shiftX = (mouseX - 0.5) * 14;
    const shiftY = (mouseY - 0.5) * 14;
    ctx.beginPath();
    ctx.moveTo(w * 0.08 + shiftX * 0.4, h * 0.0);
    ctx.lineTo(w * 0.88 - shiftX * 0.2, h * 1.0);
    ctx.moveTo(w * 0.82 + shiftX * 0.3, h * 0.0);
    ctx.lineTo(w * 0.14 - shiftX * 0.3, h * 1.0);
    ctx.stroke();

    // Draw crystal monolith shards with slow harmonic drift & mouse parallax
    for (let i = 0; i < SHARDS.length; i++) {
      const sh = SHARDS[i];
      const bob = Math.sin(t * (1.1 + i * 0.18) + i * 1.3) * 6 * sh.z;
      const px = shiftX * sh.z;
      const py = shiftY * sh.z + bob;
      const rgb = pal[sh.tone] || pal.mid;

      const pts = sh.pts.map(([nx, ny]) => [nx * w + px, ny * h + py]);
      ctx.beginPath();
      ctx.moveTo(pts[0][0], pts[0][1]);
      for (let k = 1; k < pts.length; k++) ctx.lineTo(pts[k][0], pts[k][1]);
      ctx.closePath();

      const grad = ctx.createLinearGradient(pts[0][0], pts[0][1], pts[2][0], pts[2][1]);
      grad.addColorStop(0, rgba(rgb, pal.alpha * (0.85 + 0.2 * Math.sin(t + i))));
      grad.addColorStop(1, rgba(pal.dark, pal.alpha * 0.25));
      ctx.fillStyle = grad;
      ctx.fill();

      ctx.strokeStyle = rgba(sh.tone === 'gold' ? pal.gold : pal.line, 0.24);
      ctx.lineWidth = 0.85;
      ctx.stroke();

      // Internal facet crease
      ctx.beginPath();
      ctx.moveTo(pts[0][0], pts[0][1]);
      ctx.lineTo(pts[2][0], pts[2][1]);
      ctx.strokeStyle = rgba(pal.line, 0.11);
      ctx.stroke();
    }

    // Constellation points & delicate connecting arcs
    ctx.beginPath();
    for (let i = 0; i < STARS.length; i++) {
      const s = STARS[i];
      const sx = s.x * w + shiftX * 0.55;
      const sy = s.y * h + Math.sin(t * 1.4 + s.p) * 3 + shiftY * 0.55;
      if (i > 0 && i % 4 !== 0) {
        const prev = STARS[i - 1];
        ctx.moveTo(prev.x * w + shiftX * 0.55, prev.y * h + Math.sin(t * 1.4 + prev.p) * 3 + shiftY * 0.55);
        ctx.lineTo(sx, sy);
      }
    }
    ctx.strokeStyle = rgba(pal.line, 0.10);
    ctx.lineWidth = 0.7;
    ctx.stroke();

    for (const s of STARS) {
      const sx = s.x * w + shiftX * 0.55;
      const sy = s.y * h + Math.sin(t * 1.4 + s.p) * 3 + shiftY * 0.55;
      const glow = 0.26 + 0.45 * (0.5 + 0.5 * Math.sin(t * 2.1 + s.p));
      ctx.beginPath();
      ctx.arc(sx, sy, s.r, 0, Math.PI * 2);
      ctx.fillStyle = rgba(s.p % 2 > 1 ? pal.gold : pal.line, glow * 0.75);
      ctx.fill();
    }
    ctx.restore();

    if (!reducedMotion()) {
      rafId = requestAnimationFrame(drawFrame);
    } else {
      rafId = 0;
    }
  }

  function mountIfNeeded() {
    if (!enabled) {
      stopLoop();
      detachHostListeners();
      if (canvas) { canvas.remove(); canvas = null; }
      hostEl = null;
      return;
    }

    const sidebarEl = document.querySelector(':is([data-pane="sidebar"], [class*="sidebarCol"])') || document.querySelector('[data-awt-sidebar]');
    if (sidebarEl) sidebarEl.setAttribute('data-awt-sidebar', '1');
    const childNodes = sidebarEl && Array.isArray(sidebarEl.children) ? sidebarEl.children : [];
    const host = sidebarEl ? (typeof sidebarEl.querySelector === 'function' ? (sidebarEl.querySelector(':scope > div') || childNodes.find((el) => el.tagName === 'DIV')) : childNodes.find((el) => el.tagName === 'DIV')) : null;
    if (!host) return;
    if (hostEl !== host || !canvas || !canvas.isConnected) {
      detachHostListeners();
      if (canvas) canvas.remove();
      hostEl = host;
      canvas = document.createElement('canvas');
      canvas.setAttribute('data-awt-sidebar-art', '1');
      canvas.setAttribute('aria-hidden', 'true');
      host.prepend(canvas);

      moveHandler = (e) => {
        const r = host.getBoundingClientRect();
        if (r.width > 0 && r.height > 0) {
          targetX = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
          targetY = Math.max(0, Math.min(1, (e.clientY - r.top) / r.height));
        }
      };
      leaveHandler = () => {
        targetX = 0.5;
        targetY = 0.45;
      };
      host.addEventListener('pointermove', moveHandler, { passive: true });
      host.addEventListener('pointerleave', leaveHandler, { passive: true });
    }
    if (!hiddenHandler) {
      hiddenHandler = () => {
        if (document.hidden) stopLoop();
        else if (enabled && !rafId) rafId = requestAnimationFrame(drawFrame);
      };
      document.addEventListener('visibilitychange', hiddenHandler);
    }
    if (!rafId && !document.hidden) {
      rafId = requestAnimationFrame(drawFrame);
    }
  }

  function update(state) {
    preset = state.preset || 'crystal';
    enabled = Boolean(state.enabled && state.sidebarArt);
    mountIfNeeded();
  }

  function dispose() {
    enabled = false;
    stopLoop();
    detachHostListeners();
    if (hiddenHandler) {
      document.removeEventListener('visibilitychange', hiddenHandler);
      hiddenHandler = null;
    }
    if (canvas) {
      canvas.remove();
      canvas = null;
    }
    hostEl = null;
  }

  return { update, ensureMounted: mountIfNeeded, dispose };
}
