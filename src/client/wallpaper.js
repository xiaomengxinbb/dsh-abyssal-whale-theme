function createWallpaperController() {
  let layerEl = null;
  let ambientCanvas = null;
  let activeStage = null;
  let activeLive = null;
  let activeKey = '';
  let currentUrl = '';
  let currentKind = '';
  let sidebarObs = null;
  let observedSidebar = null;
  let animRaf = 0;
  let motionEnabled = true;
  let parallaxEnabled = true;
  let presetTone = 'dark';
  let particles = [];
  let hiddenHandler = null;

  function ensureLayer() {
    if (layerEl && layerEl.isConnected) return layerEl;
    layerEl = document.getElementById('dsh-awt-bg-layer');
    if (!layerEl) {
      layerEl = document.createElement('div');
      layerEl.id = 'dsh-awt-bg-layer';
      layerEl.setAttribute('aria-hidden', 'true');
      const scrim = document.createElement('div');
      scrim.className = 'awt-bg-scrim';
      ambientCanvas = document.createElement('canvas');
      ambientCanvas.id = 'dsh-awt-ambient-canvas';
      layerEl.append(scrim, ambientCanvas);
      document.body.prepend(layerEl);
    } else {
      ambientCanvas = layerEl.querySelector('#dsh-awt-ambient-canvas');
    }
    if (!hiddenHandler) {
      hiddenHandler = () => {
        syncPlayback();
        if (document.hidden) stopAmbient();
        else if (motionEnabled && !activeLive && currentKind !== 'video' && layerEl && !layerEl.hidden) startAmbient();
      };
      document.addEventListener('visibilitychange', hiddenHandler);
    }
    return layerEl;
  }

  function syncSidebarWidth() {
    const sb = document.querySelector(':is([data-pane="sidebar"], [class*="sidebarCol"])');
    if (sb && layerEl) {
      const rect = sb.getBoundingClientRect();
      const w = Math.max(0, Math.min(420, Math.round(rect.width)));
      layerEl.style.setProperty('--awt-sidebar-w', `${w}px`);
      if (observedSidebar !== sb && typeof ResizeObserver === 'function') {
        if (!sidebarObs) sidebarObs = new ResizeObserver(syncSidebarWidth);
        if (observedSidebar) sidebarObs.unobserve(observedSidebar);
        observedSidebar = sb;
        sidebarObs.observe(sb);
      }
    } else if (layerEl) {
      layerEl.style.setProperty('--awt-sidebar-w', '0px');
    }
  }

  function syncPlayback() {
    if (activeLive) {
      activeLive.setPaused(Boolean(document.hidden || !layerEl || layerEl.hidden));
    }
    if (!layerEl) return;
    const vids = layerEl.querySelectorAll('video');
    for (const v of vids) {
      try {
        if (document.hidden || layerEl.hidden) v.pause();
        else {
          const p = v.play();
          if (p && typeof p.catch === 'function') p.catch(() => {});
        }
      } catch {}
    }
  }

  function initParticles(w, h) {
    const count = Math.min(46, Math.max(18, Math.round((w * h) / 42000)));
    particles = [];
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: 0.7 + Math.random() * 2.1,
        vx: -0.06 + Math.random() * 0.14,
        vy: -0.18 - Math.random() * 0.24,
        phase: Math.random() * Math.PI * 2,
        speed: 0.01 + Math.random() * 0.022,
        gold: Math.random() < 0.26,
      });
    }
  }

  function stopAmbient() {
    if (animRaf) {
      cancelAnimationFrame(animRaf);
      animRaf = 0;
    }
    if (ambientCanvas && typeof ambientCanvas.getContext === 'function') {
      const c = ambientCanvas.getContext('2d');
      if (c) c.clearRect(0, 0, ambientCanvas.width, ambientCanvas.height);
    }
  }

  function reducedMotion() {
    try {
      return typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    } catch {
      return false;
    }
  }

  function startAmbient() {
    // Rich video & Live WebGL2 stages already include cinematic motion; avoid redundant dots
    if (activeLive || currentKind === 'video') {
      stopAmbient();
      return;
    }
    if (!ambientCanvas || typeof ambientCanvas.getContext !== 'function') return;
    if (animRaf || !motionEnabled || document.hidden || reducedMotion()) return;
    const ctx = ambientCanvas.getContext('2d');
    if (!ctx) return;

    const tick = () => {
      if (activeLive || !motionEnabled || !layerEl || layerEl.hidden || document.hidden) {
        animRaf = 0;
        return;
      }
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const w = Math.max(320, window.innerWidth || 1280);
      const h = Math.max(240, window.innerHeight || 720);
      const pw = Math.round(w * dpr);
      const ph = Math.round(h * dpr);
      if (ambientCanvas.width !== pw || ambientCanvas.height !== ph) {
        ambientCanvas.width = pw;
        ambientCanvas.height = ph;
        initParticles(w, h);
      } else if (!particles.length) {
        initParticles(w, h);
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.phase += p.speed;
        if (p.y < -10) { p.y = h + 10; p.x = Math.random() * w; }
        if (p.x < -10) p.x = w + 10;
        if (p.x > w + 10) p.x = -10;
        const alpha = (0.28 + 0.42 * (0.5 + 0.5 * Math.sin(p.phase))) * (presetTone === 'light' ? 0.55 : 0.85);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        if (presetTone === 'light') {
          ctx.fillStyle = p.gold
            ? `rgba(228, 186, 98, ${alpha * 0.65})`
            : `rgba(110, 178, 255, ${alpha * 0.7})`;
        } else {
          ctx.fillStyle = p.gold
            ? `rgba(248, 222, 158, ${alpha})`
            : `rgba(148, 214, 255, ${alpha})`;
        }
        ctx.fill();
      }
      animRaf = requestAnimationFrame(tick);
    };
    animRaf = requestAnimationFrame(tick);
  }

  function applyOptics(state) {
    const blur = Math.max(0, Math.min(24, Number(state.bgBlur) || 0));
    const scale = blur <= 0 ? 1 : blur <= 6 ? 1.03 : blur <= 14 ? 1.06 : 1.09;
    const dim = Math.max(0.25, Math.min(1, Number(state.bgDim) || 0.72));
    const root = document.documentElement;
    root.style.setProperty('--awt-bg-blur', `${blur}px`);
    root.style.setProperty('--awt-bg-scale', String(scale));
    root.style.setProperty('--awt-bg-dim', String(dim));
    root.style.setProperty('--awt-glass-density', String(state.glassOpacity ?? 1));
  }

  function buildStaticOrVideoStage(kind, url, fallbackUrl) {
    const stage = document.createElement('div');
    stage.className = 'awt-bg-stage';
    if (kind === 'video') {
      const under = document.createElement('img');
      under.className = 'awt-bg-underfill';
      under.alt = '';
      under.src = fallbackUrl;
      const vid = document.createElement('video');
      vid.className = 'awt-bg-media';
      vid.src = url;
      if (fallbackUrl) vid.poster = fallbackUrl;
      vid.autoplay = true;
      vid.loop = true;
      vid.muted = true;
      vid.playsInline = true;
      vid.preload = 'auto';
      vid.addEventListener('canplay', () => {
        if (stage.isConnected && !document.hidden) {
          const p = vid.play();
          if (p && typeof p.catch === 'function') p.catch(() => {});
        }
      });
      vid.addEventListener('error', () => {
        if (stage.isConnected && fallbackUrl) {
          const img = document.createElement('img');
          img.className = 'awt-bg-media';
          img.alt = '';
          img.src = fallbackUrl;
          vid.replaceWith(img);
        }
      });
      stage.append(under, vid);
    } else {
      const under = document.createElement('img');
      under.className = 'awt-bg-underfill';
      under.alt = '';
      under.src = url;
      const img = document.createElement('img');
      img.className = 'awt-bg-media';
      img.alt = '';
      img.decoding = 'async';
      img.src = url;
      stage.append(under, img);
    }
    return stage;
  }

  function disposeLive(liveObj) {
    if (!liveObj) return;
    try { liveObj.dispose(); } catch {}
  }

  function update(snapshot, fallbackStaticUrl) {
    const st = snapshot.state;
    presetTone = st.preset === 'daylight' ? 'light' : 'dark';
    motionEnabled = Boolean(st.enabled && st.ambientMotion);
    parallaxEnabled = st.parallax !== false;
    applyOptics(st);

    if (!st.enabled) {
      if (layerEl) layerEl.hidden = true;
      stopAmbient();
      syncPlayback();
      return;
    }

    const layer = ensureLayer();
    layer.hidden = false;
    syncSidebarWidth();

    const wp = snapshot.wallpaper || { kind: 'off', url: '', live: null };
    const nextKind = wp.kind || 'off';
    const nextUrl = wp.url || '';
    const wantsLive = Boolean(
      nextKind === 'image' &&
      st.wallpaperRender !== 'static' &&
      wp.live &&
      wp.live.rigUrl &&
      wp.live.blinkUrl &&
      Array.isArray(wp.live.blinkRect) &&
      typeof createLiveWallpaperStage === 'function' &&
      !reducedMotion()
    );
    const modeTag = wantsLive ? 'live' : nextKind;
    const key = `${modeTag}|${nextUrl}`;

    if (key !== activeKey) {
      activeKey = key;
      currentKind = modeTag;
      currentUrl = nextUrl;

      const prevStage = activeStage;
      const prevLive = activeLive;
      activeLive = null;

      if (nextKind === 'off' || !nextUrl) {
        activeStage = null;
        if (prevStage) {
          prevStage.classList.remove('is-active');
          setTimeout(() => {
            if (prevLive) disposeLive(prevLive);
            else prevStage.remove();
          }, 500);
        }
      } else {
        const scrim = layer.querySelector('.awt-bg-scrim');
        let nextStage = null;
        if (wantsLive) {
          const liveObj = createLiveWallpaperStage({
            baseUrl: nextUrl,
            rigUrl: wp.live.rigUrl,
            blinkUrl: wp.live.blinkUrl,
            blinkRect: wp.live.blinkRect,
            tone: wp.live.tone || (wp.id === 'azure-veranda' ? 'light' : 'dark'),
            getParallaxEnabled: () => parallaxEnabled,
            getMotionEnabled: () => motionEnabled,
            onFallback: () => {
              if (activeLive !== liveObj) return;
              // Graceful fallback to static image on WebGL context loss or unsupported GPU
              const staticStage = buildStaticOrVideoStage('image', nextUrl, fallbackStaticUrl);
              staticStage.classList.add('is-active');
              layer.insertBefore(staticStage, scrim);
              activeStage = staticStage;
              activeLive = null;
              disposeLive(liveObj);
              if (motionEnabled) startAmbient();
            },
          });
          activeLive = liveObj;
          nextStage = liveObj.element;
        } else {
          nextStage = buildStaticOrVideoStage(nextKind, nextUrl, wp.posterUrl || fallbackStaticUrl);
        }

        layer.insertBefore(nextStage, scrim);
        activeStage = nextStage;
        requestAnimationFrame(() => {
          requestAnimationFrame(() => nextStage.classList.add('is-active'));
        });
        if (prevStage) {
          prevStage.classList.remove('is-active');
          setTimeout(() => {
            if (prevStage !== activeStage) {
              if (prevLive) disposeLive(prevLive);
              else prevStage.remove();
            }
          }, 520);
        }
        syncPlayback();
      }
    }

    if (motionEnabled && !activeLive && currentKind !== 'video') startAmbient();
    else stopAmbient();
  }

  function dispose() {
    stopAmbient();
    if (activeLive) {
      disposeLive(activeLive);
      activeLive = null;
    }
    if (sidebarObs) {
      sidebarObs.disconnect();
      sidebarObs = null;
    }
    observedSidebar = null;
    if (hiddenHandler) {
      document.removeEventListener('visibilitychange', hiddenHandler);
      hiddenHandler = null;
    }
    if (layerEl) {
      layerEl.remove();
      layerEl = null;
    }
    ambientCanvas = null;
    activeStage = null;
    activeKey = '';
  }

  return { update, syncSidebarWidth, dispose, getCurrentMedia: () => ({ kind: currentKind, url: currentUrl }) };
}
