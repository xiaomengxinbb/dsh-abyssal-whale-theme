const SETTINGS_STYLE_ID = 'dsh-awt-settings-style';
const SETTINGS_CSS = `
.dsh-awt-cfg{display:flex;flex-direction:column;gap:14px;color:var(--dsw-alias-label-primary);font-size:13px;line-height:20px}
.dsh-awt-cfg__card{display:flex;flex-direction:column;gap:10px;padding:13px 15px;border:1px solid var(--dsw-alias-border-l2);border-radius:12px;background:var(--dsw-alias-bg-layer-1)}
.dsh-awt-cfg__head{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}
.dsh-awt-cfg__brand{display:flex;align-items:center;gap:10px}
.dsh-awt-cfg__logo{width:34px;height:34px;border-radius:8px;flex:none}
.dsh-awt-cfg__title{font-size:13.5px;font-weight:600;color:var(--dsw-alias-label-primary)}
.dsh-awt-cfg__sub{font-size:12px;color:var(--dsw-alias-label-tertiary)}
.dsh-awt-cfg__row{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.dsh-awt-cfg__presets{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}
@media (max-width:720px){.dsh-awt-cfg__presets{grid-template-columns:repeat(2,minmax(0,1fr))}}
.dsh-awt-cfg__preset{display:flex;flex-direction:column;gap:4px;padding:8px 10px;border-radius:10px;border:1px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary);cursor:pointer;text-align:left;transition:border-color .15s,transform .15s}
.dsh-awt-cfg__preset:hover{border-color:var(--dsw-alias-state-business-primary);transform:translateY(-1px)}
.dsh-awt-cfg__preset.is-active{border-color:var(--dsw-alias-state-business-primary);box-shadow:0 0 0 1px var(--dsw-alias-state-business-primary)}
.dsh-awt-cfg__swatch{height:24px;border-radius:6px;width:100%;border:1px solid rgba(255,255,255,.16)}
.dsh-awt-cfg__gallery{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
@media (max-width:640px){.dsh-awt-cfg__gallery{grid-template-columns:minmax(0,1fr)}}
.dsh-awt-cfg__wpCard{position:relative;border-radius:10px;overflow:hidden;border:1.5px solid var(--dsw-alias-border-l2);background:#0c1736;cursor:pointer;transition:border-color .15s}
.dsh-awt-cfg__wpCard.is-active{border-color:var(--dsw-alias-state-business-primary);box-shadow:0 0 0 1px var(--dsw-alias-state-business-primary)}
.dsh-awt-cfg__wpThumb{width:100%;aspect-ratio:16/9;object-fit:cover;display:block}
.dsh-awt-cfg__wpFoot{display:flex;align-items:center;justify-content:space-between;padding:6px 10px;font-size:12px;background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary)}
.dsh-awt-cfg__drop{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;padding:10px 12px;border-radius:10px;border:1px dashed var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-base);transition:border-color .15s}
.dsh-awt-cfg__drop.is-drag{border-color:var(--dsw-alias-state-business-primary)}
.dsh-awt-cfg__btn{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:6px;height:30px;padding:0 12px;border-radius:8px;border:1px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);font-size:12px;font-weight:500;cursor:pointer;white-space:nowrap}
.dsh-awt-cfg__btn:hover:not(:disabled){border-color:var(--dsw-alias-state-business-primary);background:var(--dsw-alias-interactive-bg-hover)}
.dsh-awt-cfg__btn.is-primary{border-color:var(--dsw-alias-state-business-primary);background:var(--dsw-alias-state-business-primary);color:#fff}
.dsh-awt-cfg__btn.is-active{border-color:var(--dsw-alias-state-business-primary);background:var(--dsw-alias-interactive-bg-active);color:var(--dsw-alias-label-primary)}
.dsh-awt-cfg__btn:disabled{opacity:.55;cursor:default}
.dsh-awt-cfg__seg{display:flex;align-items:center;gap:6px;flex-wrap:wrap}
.dsh-awt-cfg__toggle{display:inline-flex;align-items:center;gap:7px;font-size:12.5px;color:var(--dsw-alias-label-secondary);cursor:pointer;user-select:none}
.dsh-awt-cfg__sliderRow{display:grid;grid-template-columns:110px minmax(0,1fr) 52px;align-items:center;gap:10px}
.dsh-awt-cfg__badge{font-size:11px;padding:2px 7px;border-radius:999px;background:var(--dsw-alias-interactive-bg-active);color:var(--dsw-alias-label-primary)}
.dsh-awt-cfg__select{height:30px;padding:0 8px;border-radius:8px;border:1px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary);font-size:12px}
.dsh-awt-cfg__msg{font-size:12px;padding:8px 10px;border-radius:8px;border:1px solid var(--dsw-alias-border-l2)}
.dsh-awt-cfg__msg.is-ok{border-color:rgba(46,160,67,.45);color:#3fb950}
.dsh-awt-cfg__msg.is-warn{border-color:rgba(210,153,34,.55);background:rgba(210,153,34,.1);color:#e3b341}
.dsh-awt-cfg__msg.is-err{border-color:rgba(248,81,73,.45);color:#f85149}
`;

const PRESET_SWATCHES = {
  crystal: 'linear-gradient(135deg, #0b1c48 0%, #1d4ed8 52%, #7ec8ff 100%)',
  velvet: 'linear-gradient(135deg, #0d1228 0%, #273164 56%, #e9c98a 100%)',
  aurora: 'linear-gradient(135deg, #091d4a 0%, #5b6cf9 50%, #7ce8ff 100%)',
  daylight: 'linear-gradient(135deg, #f6faff 0%, #cfe5ff 55%, #60a5fa 100%)',
};

function mountSettingsSection(ctx, React, store) {
  if (!React || typeof React.createElement !== 'function') return () => {};
  const h = React.createElement;
  const { useState, useEffect } = React;

  if (!document.getElementById(SETTINGS_STYLE_ID)) {
    const styleEl = document.createElement('style');
    styleEl.id = SETTINGS_STYLE_ID;
    styleEl.textContent = SETTINGS_CSS;
    document.head.appendChild(styleEl);
  }

  function useThemeSnapshot() {
    const [snap, setSnap] = useState(store.getSnapshot());
    useEffect(() => store.subscribe(setSnap), []);
    return snap;
  }

  function WhaleThemeSettings() {
    const snap = useThemeSnapshot();
    const st = snap.state;
    const copy = getCopy(st.lang);
    const [busy, setBusy] = useState(false);
    const [drag, setDrag] = useState(false);
    const [feedback, setFeedback] = useState({ kind: '', text: '' });

    const runPatch = async (patch) => {
      try {
        setFeedback({ kind: '', text: '' });
        await store.patchState(patch);
        setFeedback({ kind: 'ok', text: copy.saved });
      } catch (err) {
        setFeedback({ kind: 'err', text: String(err?.message || err) });
      }
    };

    const runUpload = async (file) => {
      if (!file) return;
      setBusy(true);
      setFeedback({ kind: '', text: '' });
      try {
        await store.uploadWallpaper(file);
        setFeedback({ kind: 'ok', text: copy.uploadedOk });
      } catch (err) {
        setFeedback({ kind: 'err', text: String(err?.message || err) });
      } finally {
        setBusy(false);
      }
    };

    const runReset = async (scope) => {
      setBusy(true);
      setFeedback({ kind: '', text: '' });
      try {
        await store.resetState(scope);
        setFeedback({ kind: 'ok', text: scope === 'custom' ? copy.saved : copy.resetOk });
      } catch (err) {
        setFeedback({ kind: 'err', text: String(err?.message || err) });
      } finally {
        setBusy(false);
      }
    };

    const hostStatus = store.getHostStatus();

    return h('div', { className: 'dsh-awt-cfg' },
      hostStatus.kind === 'restart-needed' && h('div', { className: 'dsh-awt-cfg__msg is-warn' },
        copy.restartWarn.replace('{status}', String(hostStatus.status || '404')),
      ),

      // Brand & master controls
      h('div', { className: 'dsh-awt-cfg__card' },
        h('div', { className: 'dsh-awt-cfg__head' },
          h('div', { className: 'dsh-awt-cfg__brand' },
            h('img', {
              src: store.resolveAsset(snap.logoUrl || '/dsh-abyssal-whale-theme/assets/logo.svg'),
              alt: '',
              className: 'dsh-awt-cfg__logo',
            }),
            h('div', null,
              h('div', { className: 'dsh-awt-cfg__title' }, copy.brandTitle),
              h('div', { className: 'dsh-awt-cfg__sub' }, copy.brandSub),
            ),
          ),
          h('div', { className: 'dsh-awt-cfg__row' },
            h('select', {
              className: 'dsh-awt-cfg__select',
              value: st.lang || 'auto',
              'aria-label': copy.langLabel,
              onChange: (e) => runPatch({ lang: e.target.value }),
            },
              h('option', { value: 'auto' }, copy.langAuto),
              h('option', { value: 'zh-CN' }, '简体中文'),
              h('option', { value: 'zh-TW' }, '繁體中文'),
              h('option', { value: 'en' }, 'English'),
              h('option', { value: 'ja' }, '日本語'),
              h('option', { value: 'ko' }, '한국어'),
            ),
            h('button', {
              type: 'button',
              className: 'dsh-awt-cfg__btn',
              disabled: busy,
              onClick: () => runReset('all'),
            }, copy.resetAll),
          ),
        ),
        h('label', { className: 'dsh-awt-cfg__toggle' },
          h('input', {
            type: 'checkbox',
            checked: st.enabled !== false,
            onChange: (e) => runPatch({ enabled: e.target.checked }),
          }),
          h('span', null, `${copy.enabledLabel} — ${copy.enabledDesc}`),
        ),
      ),

      // 4 Material presets
      h('div', { className: 'dsh-awt-cfg__card' },
        h('div', { className: 'dsh-awt-cfg__title' }, copy.presetTitle),
        h('div', { className: 'dsh-awt-cfg__sub' }, copy.presetSub),
        h('div', { className: 'dsh-awt-cfg__presets' },
          ['crystal', 'velvet', 'aurora', 'daylight'].map((k) =>
            h('button', {
              key: k,
              type: 'button',
              className: `dsh-awt-cfg__preset${st.preset === k ? ' is-active' : ''}`,
              onClick: () => runPatch({ preset: k }),
            },
              h('span', { className: 'dsh-awt-cfg__swatch', style: { background: PRESET_SWATCHES[k] } }),
              h('strong', { style: { fontSize: '12.5px' } }, copy.presets[k]?.name || k),
              h('span', { className: 'dsh-awt-cfg__sub', style: { fontSize: '11px' } }, copy.presets[k]?.desc || ''),
            ),
          ),
        ),
      ),

      // Dual-layer wallpaper gallery + upload
      h('div', { className: 'dsh-awt-cfg__card' },
        h('div', { className: 'dsh-awt-cfg__head' },
          h('div', null,
            h('div', { className: 'dsh-awt-cfg__title' }, copy.wallpaperTitle),
            h('div', { className: 'dsh-awt-cfg__sub' }, copy.wallpaperSub),
          ),
          h('div', { className: 'dsh-awt-cfg__seg' },
            ['live', 'static'].map((rm) =>
              h('button', {
                key: rm,
                type: 'button',
                className: `dsh-awt-cfg__btn${(st.wallpaperRender || 'live') === rm ? ' is-active' : ''}`,
                onClick: () => runPatch({ wallpaperRender: rm }),
              }, copy.renderModes[rm] || rm),
            ),
          ),
        ),
        h('div', { className: 'dsh-awt-cfg__seg' },
          ['auto', 'starlit-abyss', 'azure-veranda', 'custom', 'off'].map((mode) =>
            h('button', {
              key: mode,
              type: 'button',
              disabled: mode === 'custom' && !snap.hasCustom,
              className: `dsh-awt-cfg__btn${st.wallpaperMode === mode ? ' is-active' : ''}`,
              onClick: () => runPatch({ wallpaperMode: mode }),
            }, copy.wpModes[mode] || mode),
          ),
        ),
        h('div', { className: 'dsh-awt-cfg__gallery' },
          (snap.gallery || []).map((item) => {
            const active = st.wallpaperMode === item.id ||
              (st.wallpaperMode === 'auto' && snap.wallpaper?.id === item.id);
            return h('div', {
              key: item.id,
              className: `dsh-awt-cfg__wpCard${active ? ' is-active' : ''}`,
              onClick: () => runPatch({ wallpaperMode: item.id }),
            },
              h('img', {
                src: store.resolveAsset(item.previewUrl || item.url),
                alt: copy.wpModes[item.id] || item.id,
                className: 'dsh-awt-cfg__wpThumb',
              }),
              h('div', { className: 'dsh-awt-cfg__wpFoot' },
                h('span', null, copy.wpModes[item.id] || item.id),
                h('span', { style: { display: 'flex', gap: '5px', alignItems: 'center' } },
                  (item.videoUrl || item.live) && (st.wallpaperRender || 'live') === 'live' && h('span', {
                    className: 'dsh-awt-cfg__badge',
                    style: { background: 'rgba(68, 178, 255, 0.22)', color: '#7ce8ff' },
                  }, item.videoUrl ? (copy.videoBadge || 'LIVE MP4') : copy.liveBadge),
                  active && h('span', { className: 'dsh-awt-cfg__badge' }, copy.wpActiveTag),
                ),
              ),
            );
          }),
        ),
        h('div', {
          className: `dsh-awt-cfg__drop${drag ? ' is-drag' : ''}`,
          onDragOver: (e) => { e.preventDefault(); setDrag(true); },
          onDragLeave: () => setDrag(false),
          onDrop: (e) => {
            e.preventDefault();
            setDrag(false);
            const file = e.dataTransfer?.files?.[0];
            if (file) runUpload(file);
          },
        },
          h('div', null,
            h('div', { className: 'dsh-awt-cfg__sub' }, copy.dropHint),
            snap.hasCustom && h('div', { style: { marginTop: '4px', display: 'flex', gap: '6px', alignItems: 'center' } },
              h('span', { className: 'dsh-awt-cfg__badge' },
                st.customKind === 'video' ? copy.customVideoTag : copy.customImageTag,
              ),
              h('span', { className: 'dsh-awt-cfg__sub' }, st.customFile),
            ),
          ),
          h('div', { className: 'dsh-awt-cfg__row' },
            h('label', { className: 'dsh-awt-cfg__btn is-primary' },
              busy ? copy.uploading : copy.uploadBtn,
              h('input', {
                type: 'file',
                accept: 'image/png,image/webp,image/jpeg,video/mp4,video/webm',
                disabled: busy,
                style: { position: 'absolute', inset: 0, opacity: 0, cursor: 'pointer', width: '100%' },
                onChange: (e) => {
                  const file = e.target.files?.[0];
                  e.target.value = '';
                  if (file) runUpload(file);
                },
              }),
            ),
            snap.hasCustom && h('button', {
              type: 'button',
              className: 'dsh-awt-cfg__btn',
              disabled: busy,
              onClick: () => runReset('custom'),
            }, copy.clearCustom),
          ),
        ),
      ),

      // Optics & atmosphere
      h('div', { className: 'dsh-awt-cfg__card' },
        h('div', { className: 'dsh-awt-cfg__title' }, copy.opticsTitle),
        h('div', { className: 'dsh-awt-cfg__sliderRow' },
          h('span', { className: 'dsh-awt-cfg__sub' }, copy.blurLabel),
          h('div', { className: 'dsh-awt-cfg__seg' },
            [0, 6, 14, 24].map((v) =>
              h('button', {
                key: v,
                type: 'button',
                className: `dsh-awt-cfg__btn${Number(st.bgBlur) === v ? ' is-active' : ''}`,
                onClick: () => runPatch({ bgBlur: v }),
              }, copy.blurs[v] || `${v}px`),
            ),
          ),
          h('span', { className: 'dsh-awt-cfg__sub' }, `${st.bgBlur}px`),
        ),
        h('div', { className: 'dsh-awt-cfg__sliderRow' },
          h('span', { className: 'dsh-awt-cfg__sub' }, copy.dimLabel),
          h('div', { className: 'dsh-awt-cfg__seg' },
            [0.38, 0.55, 0.72, 0.88].map((v) =>
              h('button', {
                key: v,
                type: 'button',
                className: `dsh-awt-cfg__btn${Math.abs((Number(st.bgDim) || 0.72) - v) < 0.03 ? ' is-active' : ''}`,
                onClick: () => runPatch({ bgDim: v }),
              }, copy.dims[String(v)] || `${Math.round(v * 100)}%`),
            ),
          ),
          h('span', { className: 'dsh-awt-cfg__sub' }, `${Math.round((Number(st.bgDim) || 0.72) * 100)}%`),
        ),
        h('div', { className: 'dsh-awt-cfg__sliderRow' },
          h('span', { className: 'dsh-awt-cfg__sub' }, copy.glassLabel),
          h('input', {
            type: 'range',
            min: 65,
            max: 115,
            step: 5,
            value: Math.round((Number(st.glassOpacity) || 1) * 100),
            onChange: (e) => runPatch({ glassOpacity: Number(e.target.value) / 100 }),
          }),
          h('span', { className: 'dsh-awt-cfg__sub' }, `${Math.round((Number(st.glassOpacity) || 1) * 100)}%`),
        ),
        h('label', { className: 'dsh-awt-cfg__toggle' },
          h('input', {
            type: 'checkbox',
            checked: st.ambientMotion !== false,
            onChange: (e) => runPatch({ ambientMotion: e.target.checked }),
          }),
          copy.ambientMotion,
        ),
        h('label', { className: 'dsh-awt-cfg__toggle' },
          h('input', {
            type: 'checkbox',
            checked: st.parallax !== false,
            onChange: (e) => runPatch({ parallax: e.target.checked }),
          }),
          copy.parallaxLabel,
        ),
        h('label', { className: 'dsh-awt-cfg__toggle' },
          h('input', {
            type: 'checkbox',
            checked: st.cursorSpecular !== false,
            onChange: (e) => runPatch({ cursorSpecular: e.target.checked }),
          }),
          copy.cursorSpecular,
        ),
        h('label', { className: 'dsh-awt-cfg__toggle' },
          h('input', {
            type: 'checkbox',
            checked: st.sidebarArt !== false,
            onChange: (e) => runPatch({ sidebarArt: e.target.checked }),
          }),
          copy.sidebarArt,
        ),
      ),

      // Typography — Cloud Round from Sunroom ("晴空之室")
      h('div', { className: 'dsh-awt-cfg__card' },
        h('div', { className: 'dsh-awt-cfg__title' }, copy.fontTitle),
        h('label', { className: 'dsh-awt-cfg__toggle' },
          h('input', {
            type: 'checkbox',
            checked: st.cloudFont !== false,
            onChange: (e) => runPatch({ cloudFont: e.target.checked }),
          }),
          copy.cloudFont,
        ),
        h('div', { className: 'dsh-awt-cfg__sub' }, copy.cloudFontDesc),
      ),

      // Quick Orb & Splash
      h('div', { className: 'dsh-awt-cfg__card' },
        h('div', { className: 'dsh-awt-cfg__title' }, `${copy.orbTitle} · ${copy.splashTitle}`),
        h('label', { className: 'dsh-awt-cfg__toggle' },
          h('input', {
            type: 'checkbox',
            checked: st.quickOrb !== false,
            onChange: (e) => runPatch({ quickOrb: e.target.checked }),
          }),
          copy.orbVisible,
        ),
        h('div', { className: 'dsh-awt-cfg__sliderRow' },
          h('span', { className: 'dsh-awt-cfg__sub' }, copy.orbCornerLabel),
          h('div', { className: 'dsh-awt-cfg__seg' },
            ['composer', 'bottom-right'].map((corner) =>
              h('button', {
                key: corner,
                type: 'button',
                className: `dsh-awt-cfg__btn${st.quickOrbCorner === corner ? ' is-active' : ''}`,
                onClick: () => runPatch({ quickOrbCorner: corner }),
              }, copy.orbCorners[corner] || corner),
            ),
          ),
          h('span', null),
        ),
        h('div', { className: 'dsh-awt-cfg__sliderRow' },
          h('span', { className: 'dsh-awt-cfg__sub' }, copy.splashTitle),
          h('div', { className: 'dsh-awt-cfg__seg' },
            ['full', 'fast', 'off'].map((mode) =>
              h('button', {
                key: mode,
                type: 'button',
                className: `dsh-awt-cfg__btn${st.splashMode === mode ? ' is-active' : ''}`,
                onClick: () => runPatch({ splashMode: mode }),
              }, copy.splashModes[mode] || mode),
            ),
          ),
          h('button', {
            type: 'button',
            className: 'dsh-awt-cfg__btn',
            onClick: () => store.previewSplash(),
          }, copy.splashPreview),
        ),
      ),

      feedback.text && h('div', {
        className: `dsh-awt-cfg__msg ${feedback.kind === 'err' ? 'is-err' : 'is-ok'}`,
      }, feedback.text),
    );
  }

  const disposers = [];
  const registerSlots = (slotCtx) => {
    const slots = (typeof slotCtx?.get === 'function' ? slotCtx.get('slots') : null) || slotCtx?.slots;
    if (!slots || typeof slots.inject !== 'function' || typeof slots.register !== 'function') return;

    try {
      disposers.push(slots.inject('settings.section', () => slots.register({
        name: 'settings.section',
        id: 'abyssal-whale-theme',
        order: 11,
        label: () => getCopy(store.getSnapshot().state.lang).nav,
        inject: () => ({}),
      }, WhaleThemeSettings)));
    } catch {}

    try {
      disposers.push(slots.inject('settings.section.icon', () => slots.register({
        name: 'settings.section.icon',
        id: 'abyssal-whale-theme',
      }, ({ size = 16 }) => h('svg', {
        width: size, height: size, viewBox: '0 0 24 24', fill: 'none',
        stroke: 'currentColor', strokeWidth: 1.9, strokeLinecap: 'round', strokeLinejoin: 'round',
        'aria-hidden': 'true', focusable: false,
      },
        h('polygon', { points: '12 2 20 9 12 22 4 9 12 2' }),
        h('line', { x1: 4, y1: 9, x2: 20, y2: 9 }),
      ))));
    } catch {}

    try {
      disposers.push(slots.inject('plugins.bundle.config', () => slots.register({
        name: 'plugins.bundle.config',
        key: 'dsh-abyssal-whale-theme',
      }, ({ view = 'page' } = {}) => {
        const snap = store.getSnapshot();
        const st = snap.state;
        const copy = getCopy(st.lang);
        if (view === 'summary') {
          if (!st.enabled) return h('span', null, copy.summaryOff);
          const pName = copy.presets[st.preset]?.name || st.preset;
          return h('span', null, `${pName} · ${copy.wpModes[st.wallpaperMode] || st.wallpaperMode}`);
        }
        return h(WhaleThemeSettings);
      })));
    } catch {}
  };

  if (typeof ctx?.inject === 'function') {
    ctx.inject(['slots'], (injectedCtx) => registerSlots(injectedCtx || ctx));
  } else {
    registerSlots(ctx);
  }

  return () => {
    for (const stop of disposers) {
      try { if (typeof stop === 'function') stop(); } catch {}
    }
    document.getElementById(SETTINGS_STYLE_ID)?.remove();
  };
}
