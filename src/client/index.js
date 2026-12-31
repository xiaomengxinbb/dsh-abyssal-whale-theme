const STYLE_ID = 'dsh-awt-theme-style';
const CACHE_KEY = 'dsh-awt:snapshot-v1';

const resolveAppPath = (rel) => {
  try {
    return new URL(String(rel).replace(/^\/+/, ''), document.baseURI || 'http://localhost/').pathname;
  } catch {
    return `/${String(rel).replace(/^\/+/, '')}`;
  }
};

const API_BASE = resolveAppPath('dsh-abyssal-whale-theme/api');

const DEFAULT_SNAPSHOT = {
  ok: true,
  state: {
    enabled: true,
    preset: 'crystal',
    wallpaperMode: 'auto',
    wallpaperRender: 'live',
    customFile: '',
    customKind: '',
    bgBlur: 0,
    bgDim: 0.72,
    glassOpacity: 1,
    ambientMotion: true,
    parallax: true,
    cursorSpecular: true,
    sidebarArt: true,
    cloudFont: true,
    quickOrb: true,
    quickOrbCorner: 'composer',
    splashMode: 'full',
    lang: 'auto',
    rev: 1,
  },
  wallpaper: {
    id: 'starlit-abyss',
    kind: 'video',
    url: '/dsh-abyssal-whale-theme/assets/wallpaper-starlit-abyss.mp4',
    posterUrl: '/dsh-abyssal-whale-theme/assets/wallpaper-starlit-abyss.jpg',
    previewUrl: '/dsh-abyssal-whale-theme/assets/preview-starlit-abyss.jpg',
    isCustom: false,
    mime: 'video/mp4',
    live: null,
  },
  hasCustom: false,
  gallery: [
    {
      id: 'starlit-abyss',
      tone: 'dark',
      url: '/dsh-abyssal-whale-theme/assets/wallpaper-starlit-abyss.jpg',
      videoUrl: '/dsh-abyssal-whale-theme/assets/wallpaper-starlit-abyss.mp4',
      previewUrl: '/dsh-abyssal-whale-theme/assets/preview-starlit-abyss.jpg',
      live: {
        rigUrl: '/dsh-abyssal-whale-theme/assets/rig-starlit-abyss.png',
        blinkUrl: '/dsh-abyssal-whale-theme/assets/blink-starlit-abyss.png',
        blinkRect: [0.69345, 0.18783, 0.0744, 0.07275],
        tone: 'dark',
      },
    },
    {
      id: 'azure-veranda',
      tone: 'light',
      url: '/dsh-abyssal-whale-theme/assets/wallpaper-azure-veranda.jpg',
      videoUrl: '',
      previewUrl: '/dsh-abyssal-whale-theme/assets/preview-azure-veranda.jpg',
      live: {
        rigUrl: '/dsh-abyssal-whale-theme/assets/rig-azure-veranda.png',
        blinkUrl: '/dsh-abyssal-whale-theme/assets/blink-azure-veranda.png',
        blinkRect: [0.67188, 0.19709, 0.07738, 0.07143],
        tone: 'light',
      },
    },
  ],
  logoUrl: '/dsh-abyssal-whale-theme/assets/logo.svg',
};

function readCachedSnapshot() {
  try {
    const raw = JSON.parse(localStorage.getItem(CACHE_KEY) || 'null');
    if (raw && raw.state && typeof raw.state === 'object') return raw;
  } catch {}
  return DEFAULT_SNAPSHOT;
}

function applyRootDatasets(state) {
  const html = document.documentElement;
  if (!html) return;
  if (!state.enabled) {
    html.removeAttribute('data-awt-enabled');
    html.removeAttribute('data-awt-preset');
    html.removeAttribute('data-awt-cursor');
    html.removeAttribute('data-awt-font');
    return;
  }
  html.setAttribute('data-awt-enabled', '1');
  html.setAttribute('data-awt-preset', state.preset || 'crystal');
  html.setAttribute('data-awt-cursor', state.cursorSpecular !== false ? '1' : '0');
  if (state.cloudFont !== false) html.setAttribute('data-awt-font', '1');
  else html.removeAttribute('data-awt-font');
}

function clearRootDatasets() {
  const html = document.documentElement;
  if (!html) return;
  html.removeAttribute('data-awt-enabled');
  html.removeAttribute('data-awt-preset');
  html.removeAttribute('data-awt-cursor');
  html.removeAttribute('data-awt-font');
  html.style.removeProperty('--awt-bg-blur');
  html.style.removeProperty('--awt-bg-scale');
  html.style.removeProperty('--awt-bg-dim');
  html.style.removeProperty('--awt-glass-density');
  html.style.removeProperty('--awt-mx');
  html.style.removeProperty('--awt-my');
}

return {
  inject: [],
  apply(ctx) {
    let styleEl = document.getElementById(STYLE_ID);
    if (!styleEl) {
      styleEl = document.createElement('style');
      styleEl.id = STYLE_ID;
      styleEl.textContent = buildThemeCss();
      document.head.appendChild(styleEl);
    }

    let currentSnapshot = readCachedSnapshot();
    let hostStatus = { kind: 'unknown', status: 0 };
    const listeners = new Set();

    let bc = null;
    try {
      if (typeof BroadcastChannel === 'function') {
        bc = new BroadcastChannel('dsh-abyssal-whale-theme');
      }
    } catch {
      bc = null;
    }

    const wallpaper = createWallpaperController();
    const sidebarArt = createSidebarArtController();

    const fallbackUrlFor = (st) => {
      const target = st.preset === 'daylight' ? 'azure-veranda' : 'starlit-abyss';
      const entry = (currentSnapshot.gallery || DEFAULT_SNAPSHOT.gallery).find((g) => g.id === target);
      return resolveAppPath(entry ? entry.url : DEFAULT_SNAPSHOT.gallery[0].url);
    };

    const normalizeSnapshotUrls = (snap) => {
      if (!snap || !snap.state) return snap;
      const wp = snap.wallpaper || {};
      const normLive = (lv) => (lv && lv.rigUrl && lv.blinkUrl ? {
        ...lv,
        rigUrl: resolveAppPath(lv.rigUrl),
        blinkUrl: resolveAppPath(lv.blinkUrl),
      } : null);
      return {
        ...snap,
        wallpaper: {
          ...wp,
          url: wp.url ? resolveAppPath(wp.url) : '',
          posterUrl: wp.posterUrl ? resolveAppPath(wp.posterUrl) : '',
          previewUrl: wp.previewUrl ? resolveAppPath(wp.previewUrl) : '',
          live: normLive(wp.live),
        },
        gallery: (snap.gallery || DEFAULT_SNAPSHOT.gallery).map((g) => ({
          ...g,
          url: resolveAppPath(g.url),
          videoUrl: g.videoUrl ? resolveAppPath(g.videoUrl) : '',
          previewUrl: resolveAppPath(g.previewUrl || g.url),
          live: normLive(g.live),
        })),
        logoUrl: resolveAppPath(snap.logoUrl || DEFAULT_SNAPSHOT.logoUrl),
      };
    };

    let quickOrb = null;
    let splash = null;

    const applySnapshot = (next, broadcast = false) => {
      currentSnapshot = normalizeSnapshotUrls(next);
      try { localStorage.setItem(CACHE_KEY, JSON.stringify(currentSnapshot)); } catch {}
      applyRootDatasets(currentSnapshot.state);
      wallpaper.update(currentSnapshot, fallbackUrlFor(currentSnapshot.state));
      sidebarArt.update(currentSnapshot.state);
      if (quickOrb) quickOrb.update(currentSnapshot);
      for (const fn of listeners) {
        try { fn(currentSnapshot); } catch {}
      }
      if (broadcast && bc) {
        try { bc.postMessage({ type: 'snapshot', snapshot: currentSnapshot }); } catch {}
      }
    };

    const apiPatch = async (patch) => {
      // Optimistic local preview update
      const optimisticState = { ...currentSnapshot.state, ...patch };
      const resolveOptimisticPreset = (entry) => {
        if (optimisticState.wallpaperRender !== 'static' && entry.videoUrl) {
          return {
            ...currentSnapshot.wallpaper,
            id: entry.id,
            kind: 'video',
            url: entry.videoUrl,
            posterUrl: entry.url,
            previewUrl: entry.previewUrl,
            live: null,
          };
        }
        return {
          ...currentSnapshot.wallpaper,
          id: entry.id,
          kind: 'image',
          url: entry.url,
          posterUrl: '',
          previewUrl: entry.previewUrl,
          live: entry.live || null,
        };
      };
      const optimisticWp = (() => {
        if (patch.wallpaperMode === 'off') return { ...currentSnapshot.wallpaper, id: 'off', kind: 'off', url: '', posterUrl: '', live: null };
        if (patch.wallpaperMode === 'starlit-abyss' || patch.wallpaperMode === 'azure-veranda') {
          const entry = currentSnapshot.gallery.find((g) => g.id === patch.wallpaperMode);
          if (entry) return resolveOptimisticPreset(entry);
        }
        if ((patch.wallpaperMode === 'auto' || patch.preset || patch.wallpaperRender) && optimisticState.wallpaperMode !== 'custom' && optimisticState.wallpaperMode !== 'off') {
          const id = optimisticState.wallpaperMode === 'auto'
            ? (optimisticState.preset === 'daylight' ? 'azure-veranda' : 'starlit-abyss')
            : optimisticState.wallpaperMode;
          const entry = currentSnapshot.gallery.find((g) => g.id === id);
          if (entry) return resolveOptimisticPreset(entry);
        }
        return currentSnapshot.wallpaper;
      })();
      applySnapshot({ ...currentSnapshot, state: optimisticState, wallpaper: optimisticWp }, false);

      const res = await fetch(`${API_BASE}/state`, {
        method: 'POST',
        cache: 'no-store',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ patch }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data || data.ok !== true) {
        if (res.status === 404 || res.status === 405) {
          hostStatus = { kind: 'restart-needed', status: res.status };
          for (const fn of listeners) { try { fn({ ...currentSnapshot }); } catch {} }
        }
        throw new Error(data?.error || `HTTP ${res.status}`);
      }
      hostStatus = { kind: 'ready', status: 200 };
      applySnapshot(data, true);
      return data;
    };

    const apiUpload = async (file) => {
      const res = await fetch(`${API_BASE}/upload`, {
        method: 'POST',
        cache: 'no-store',
        headers: {
          'content-type': 'application/octet-stream',
          'x-awt-filename': encodeURIComponent(file.name || 'wallpaper'),
        },
        body: file,
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data || data.ok !== true) {
        if (res.status === 404 || res.status === 405) {
          hostStatus = { kind: 'restart-needed', status: res.status };
        }
        throw new Error(data?.error || `HTTP ${res.status}`);
      }
      hostStatus = { kind: 'ready', status: 200 };
      applySnapshot(data, true);
      return data;
    };

    const apiReset = async (scope) => {
      const res = await fetch(`${API_BASE}/reset`, {
        method: 'POST',
        cache: 'no-store',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ scope }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data || data.ok !== true) {
        throw new Error(data?.error || `HTTP ${res.status}`);
      }
      hostStatus = { kind: 'ready', status: 200 };
      applySnapshot(data, true);
      return data;
    };

    splash = createSplashController({
      getCopy,
      onDisableAuto: () => {
        const copy = getCopy(currentSnapshot.state.lang);
        if (quickOrb) quickOrb.showToast(copy.toastSplashOff);
        apiPatch({ splashMode: 'off' }).catch(() => {});
      },
    });

    const restoreOriginalUi = () => {
      const prev = currentSnapshot;
      const copy = getCopy(currentSnapshot.state.lang);
      applySnapshot({ ...currentSnapshot, state: { ...currentSnapshot.state, enabled: false } }, false);
      quickOrb?.showToast(copy.toastRestoreOriginal);
      apiPatch({ enabled: false }).catch(() => {
        applySnapshot(prev, false);
        quickOrb?.showToast(getCopy(currentSnapshot.state.lang).restoreFailed || 'Unable to restore original UI');
      });
    };
    const toggleThemeUi = () => {
      if (currentSnapshot.state.enabled) {
        restoreOriginalUi();
        return;
      }
      const prev = currentSnapshot;
      const copy = getCopy(currentSnapshot.state.lang);
      applySnapshot({ ...currentSnapshot, state: { ...currentSnapshot.state, enabled: true } }, false);
      apiPatch({ enabled: true }).catch(() => {
        applySnapshot(prev, false);
        quickOrb?.showToast(copy.restoreFailed || 'Unable to update theme');
      });
    };

    quickOrb = createQuickOrbController({
      getCopy,
      onPatch: (patch) => { apiPatch(patch).catch(() => {}); },
      onPreviewSplash: () => splash.play(currentSnapshot.state, { manual: true, mode: currentSnapshot.state.splashMode === 'off' ? 'fast' : currentSnapshot.state.splashMode }),
      onRestoreOriginal: restoreOriginalUi,
      onToggleTheme: toggleThemeUi,
    });

    const syncFromHost = async () => {
      try {
        const res = await fetch(`${API_BASE}/state`, { cache: 'no-store' });
        if (!res.ok) {
          if (res.status === 404 || res.status === 405) {
            hostStatus = { kind: 'restart-needed', status: res.status };
            for (const fn of listeners) { try { fn({ ...currentSnapshot }); } catch {} }
          }
          return;
        }
        const data = await res.json().catch(() => null);
        if (data && data.ok === true && data.state) {
          hostStatus = { kind: 'ready', status: 200 };
          applySnapshot(data, false);
        }
      } catch {}
    };

    // Specular cursor tracking (throttled via rAF)
    let specRaf = 0;
    let lastPx = -999;
    let lastPy = -999;
    const onPointerMove = (e) => {
      if (!currentSnapshot.state.enabled || currentSnapshot.state.cursorSpecular === false) return;
      lastPx = e.clientX;
      lastPy = e.clientY;
      if (specRaf) return;
      specRaf = requestAnimationFrame(() => {
        specRaf = 0;
        const targets = document.querySelectorAll('[data-composer-card], [class*="userRow"] [class*="bubble"]');
        for (const el of targets) {
          const r = el.getBoundingClientRect();
          if (lastPx >= r.left - 80 && lastPx <= r.right + 80 && lastPy >= r.top - 80 && lastPy <= r.bottom + 80) {
            el.style.setProperty('--awt-mx', `${Math.round(lastPx - r.left)}px`);
            el.style.setProperty('--awt-my', `${Math.round(lastPy - r.top)}px`);
          }
        }
      });
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const onStorage = (e) => {
      if (e.key === CACHE_KEY) applySnapshot(readCachedSnapshot(), false);
    };
    const onBroadcast = (e) => {
      if (e.data?.type === 'snapshot' && e.data.snapshot) applySnapshot(e.data.snapshot, false);
    };
    window.addEventListener('storage', onStorage);
    if (bc) bc.addEventListener('message', onBroadcast);

    const onDomChange = () => {
      wallpaper.syncSidebarWidth();
      sidebarArt.ensureMounted();
      // Only reattach/reposition the UI. Do not call quickOrb.update() here:
      // an open popover is rebuilt on every update, and rebuilding it mutates
      // the DOM observed by this MutationObserver (an infinite feedback loop).
      if (quickOrb) quickOrb.syncDom();
    };
    const mo = new MutationObserver(onDomChange);
    mo.observe(document.body, { childList: true, subtree: true });

    // Initial mount & boot splash
    applySnapshot(currentSnapshot, false);
    syncFromHost().then(() => {
      if (currentSnapshot.state.enabled && currentSnapshot.state.splashMode !== 'off') {
        splash.play(currentSnapshot.state, { manual: false });
      }
    });

    let reactMod = null;
    try {
      reactMod = typeof require === 'function' ? require('react') : null;
    } catch {
      reactMod = null;
    }

    const store = {
      getSnapshot: () => currentSnapshot,
      getHostStatus: () => hostStatus,
      resolveAsset: resolveAppPath,
      subscribe: (fn) => {
        listeners.add(fn);
        fn(currentSnapshot);
        return () => listeners.delete(fn);
      },
      patchState: apiPatch,
      uploadWallpaper: apiUpload,
      resetState: apiReset,
      previewSplash: () => splash.play(currentSnapshot.state, {
        manual: true,
        mode: currentSnapshot.state.splashMode === 'off' ? 'fast' : currentSnapshot.state.splashMode,
      }),
    };

    const disposeSettings = mountSettingsSection(ctx, reactMod, store);

    const dispose = () => {
      if (specRaf) { cancelAnimationFrame(specRaf); specRaf = 0; }
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('storage', onStorage);
      if (bc) {
        bc.removeEventListener('message', onBroadcast);
        try { bc.close(); } catch {}
      }
      mo.disconnect();
      disposeSettings();
      if (quickOrb) quickOrb.dispose();
      if (splash) splash.dispose();
      sidebarArt.dispose();
      wallpaper.dispose();
      clearRootDatasets();
      if (styleEl && styleEl.parentNode) styleEl.remove();
    };

    if (ctx && typeof ctx.effect === 'function') {
      ctx.effect(() => dispose, 'dsh-abyssal-whale-theme: cleanup');
    }
  },
};
