function createQuickOrbController({ getCopy, onPatch, onPreviewSplash }) {
  const PRESETS = ['crystal', 'velvet', 'aurora', 'daylight'];
  const BLURS = [0, 6, 14, 24];
  const DIMS = [0.38, 0.55, 0.72, 0.88];

  let root = null;
  let cluster = null;
  let popover = null;
  let toastEl = null;
  let toastTimer = 0;
  let popoverOpen = false;
  let cardObs = null;
  let observedCard = null;
  let currentSnapshot = null;
  let outsideHandler = null;
  let escHandler = null;
  let resizeHandler = null;

  const ORB_ICON_SVG =
    '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
    '<path d="M12 2.5L19 9.5L12 21.5L5 9.5L12 2.5Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" fill="currentColor" fill-opacity="0.16"/>' +
    '<path d="M12 19C11.2 15.8 10.6 13.8 10.8 12.6C9.2 11.4 7.3 11.3 6.2 12.2C7.4 9.7 10.1 9.6 12 11.2C13.9 9.6 16.6 9.7 17.8 12.2C16.7 11.3 14.8 11.4 13.2 12.6C13.4 13.8 12.8 15.8 12 19Z" fill="currentColor"/>' +
    '<circle cx="12" cy="6.6" r="1.4" fill="#f3d89c"/></svg>';

  const SAT_DEFS = [
    {
      key: 'preset',
      sx: '-54px',
      sy: '-8px',
      svg: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 21 9 12 22 3 9 12 2"/><line x1="3" y1="9" x2="21" y2="9"/></svg>',
    },
    {
      key: 'blur',
      sx: '-44px',
      sy: '-40px',
      svg: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>',
    },
    {
      key: 'dim',
      sx: '-14px',
      sy: '-56px',
      svg: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',
    },
    {
      key: 'splash',
      sx: '20px',
      sy: '-48px',
      svg: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l2.2 6.2L20 12l-5.8 2.8L12 21l-2.2-6.2L4 12l5.8-2.8L12 3z"/></svg>',
    },
  ];

  function showToast(text) {
    if (!toastEl) {
      toastEl = document.createElement('div');
      toastEl.className = 'awt-toast';
      toastEl.setAttribute('role', 'status');
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = text;
    toastEl.classList.add('is-show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      if (toastEl) toastEl.classList.remove('is-show');
      toastTimer = 0;
    }, 1800);
  }

  function nextInCycle(arr, cur) {
    const idx = arr.findIndex((v) => Math.abs(Number(v) - Number(cur)) < 0.03 || v === cur);
    return arr[(idx + 1) % arr.length];
  }

  function positionOrb() {
    if (!root || !currentSnapshot) return;
    const st = currentSnapshot.state;
    const vw = window.innerWidth || 1280;
    const vh = window.innerHeight || 720;
    let x = vw - 60;
    let y = vh - 60;

    if (st.quickOrbCorner === 'composer') {
      const card = document.querySelector('[data-composer-card]');
      if (card) {
        const rect = card.getBoundingClientRect();
        if (rect.width > 120 && rect.height > 20) {
          x = Math.max(16, Math.min(vw - 56, Math.round(rect.right - 22)));
          y = Math.max(66, Math.min(vh - 60, Math.round(rect.top - 22)));
        }
        if (observedCard !== card && typeof ResizeObserver === 'function') {
          if (!cardObs) cardObs = new ResizeObserver(positionOrb);
          if (observedCard) cardObs.unobserve(observedCard);
          observedCard = card;
          cardObs.observe(card);
        }
      }
    }

    root.style.left = `${x}px`;
    root.style.top = `${y}px`;

    if (popover && !popover.hidden) {
      const pw = 288;
      const ph = popover.offsetHeight || 240;
      const left = Math.max(12, Math.min(vw - pw - 12, x - pw + 40));
      const top = Math.max(12, Math.min(vh - ph - 12, y - ph - 14));
      popover.style.left = `${left}px`;
      popover.style.top = `${top}px`;
    }
  }

  function renderPopover() {
    if (!popover || !currentSnapshot) return;
    popover.hidden = !popoverOpen;
    if (!popoverOpen) return;
    const st = currentSnapshot.state;
    const copy = getCopy(st.lang);

    popover.innerHTML = '';
    const head = document.createElement('div');
    head.className = 'awt-qp-head';
    head.textContent = copy.quickPanelTitle;
    popover.appendChild(head);

    const makeSegRow = (label, items, activeFn, onPick) => {
      const row = document.createElement('div');
      row.className = 'awt-qp-row';
      const lbl = document.createElement('span');
      lbl.className = 'awt-qp-label';
      lbl.textContent = label;
      const seg = document.createElement('div');
      seg.className = 'awt-qp-seg';
      for (const item of items) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `awt-qp-chip${activeFn(item.val) ? ' is-active' : ''}`;
        btn.textContent = item.label;
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          onPick(item.val);
        });
        seg.appendChild(btn);
      }
      row.append(lbl, seg);
      return row;
    };

    popover.appendChild(makeSegRow(
      copy.presetTitle,
      PRESETS.map((k) => ({ val: k, label: copy.presets[k]?.name || k })),
      (v) => st.preset === v,
      (v) => {
        onPatch({ preset: v });
        showToast(copy.toastPreset.replace('{val}', copy.presets[v]?.name || v));
      },
    ));

    popover.appendChild(makeSegRow(
      copy.blurLabel,
      BLURS.map((v) => ({ val: v, label: copy.blurs[v] || `${v}px` })),
      (v) => Number(st.bgBlur) === v,
      (v) => {
        onPatch({ bgBlur: v });
        showToast(copy.toastBlur.replace('{val}', copy.blurs[v] || `${v}px`));
      },
    ));

    popover.appendChild(makeSegRow(
      copy.dimLabel,
      DIMS.map((v) => ({ val: v, label: copy.dims[String(v)] || `${Math.round(v * 100)}%` })),
      (v) => Math.abs((Number(st.bgDim) || 0.72) - v) < 0.03,
      (v) => {
        onPatch({ bgDim: v });
        showToast(copy.toastDim.replace('{val}', copy.dims[String(v)] || `${Math.round(v * 100)}%`));
      },
    ));

    popover.appendChild(makeSegRow(
      copy.wallpaperTitle,
      [
        { val: 'auto', label: 'Auto' },
        { val: 'starlit-abyss', label: copy.wpModes['starlit-abyss'].slice(0, 4) },
        { val: 'azure-veranda', label: copy.wpModes['azure-veranda'].slice(0, 4) },
        { val: 'off', label: copy.splashModes.off },
      ],
      (v) => st.wallpaperMode === v,
      (v) => onPatch({ wallpaperMode: v }),
    ));

    const actions = document.createElement('div');
    actions.className = 'awt-qp-actions';
    const renderToggleBtn = document.createElement('button');
    renderToggleBtn.type = 'button';
    renderToggleBtn.className = 'awt-qp-btn';
    renderToggleBtn.textContent = st.wallpaperRender === 'static'
      ? copy.renderModes.live
      : copy.renderModes.static;
    renderToggleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const next = st.wallpaperRender === 'static' ? 'live' : 'static';
      onPatch({ wallpaperRender: next });
      showToast(copy.renderModes[next]);
    });
    const previewBtn = document.createElement('button');
    previewBtn.type = 'button';
    previewBtn.className = 'awt-qp-btn';
    previewBtn.textContent = copy.splashPreview;
    previewBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      popoverOpen = false;
      renderPopover();
      onPreviewSplash();
    });
    const toggleBtn = document.createElement('button');
    toggleBtn.type = 'button';
    toggleBtn.className = 'awt-qp-btn';
    toggleBtn.textContent = st.enabled ? copy.splashModes.off : copy.enabledLabel;
    toggleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      popoverOpen = false;
      renderPopover();
      onPatch({ enabled: !st.enabled });
    });
    actions.append(renderToggleBtn, previewBtn, toggleBtn);
    popover.appendChild(actions);

    positionOrb();
  }

  function ensureMounted() {
    if (root && root.isConnected) return;
    root = document.createElement('div');
    root.id = 'dsh-awt-orb-root';

    cluster = document.createElement('div');
    cluster.className = 'awt-orb-cluster';

    for (const sat of SAT_DEFS) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'awt-orb-sat';
      b.setAttribute('data-awt-sat', sat.key);
      b.style.setProperty('--sx', sat.sx);
      b.style.setProperty('--sy', sat.sy);
      b.innerHTML = sat.svg;
      b.addEventListener('click', (e) => {
        e.stopPropagation();
        if (!currentSnapshot) return;
        const st = currentSnapshot.state;
        const copy = getCopy(st.lang);
        if (sat.key === 'preset') {
          const next = nextInCycle(PRESETS, st.preset);
          onPatch({ preset: next });
          showToast(copy.toastPreset.replace('{val}', copy.presets[next]?.name || next));
        } else if (sat.key === 'blur') {
          const next = nextInCycle(BLURS, st.bgBlur);
          onPatch({ bgBlur: next });
          showToast(copy.toastBlur.replace('{val}', copy.blurs[next] || `${next}px`));
        } else if (sat.key === 'dim') {
          const next = nextInCycle(DIMS, st.bgDim);
          onPatch({ bgDim: next });
          showToast(copy.toastDim.replace('{val}', copy.dims[String(next)] || `${Math.round(next * 100)}%`));
        } else if (sat.key === 'splash') {
          popoverOpen = false;
          renderPopover();
          onPreviewSplash();
        }
      });
      cluster.appendChild(b);
    }

    const mainBtn = document.createElement('button');
    mainBtn.type = 'button';
    mainBtn.className = 'awt-orb-main';
    mainBtn.setAttribute('data-awt-orb-main', '1');
    mainBtn.innerHTML = ORB_ICON_SVG;
    mainBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      popoverOpen = !popoverOpen;
      cluster.classList.toggle('is-open', popoverOpen);
      renderPopover();
    });
    cluster.appendChild(mainBtn);
    root.appendChild(cluster);

    popover = document.createElement('div');
    popover.className = 'awt-orb-popover';
    popover.hidden = true;
    popover.addEventListener('click', (e) => e.stopPropagation());

    document.body.append(root, popover);

    outsideHandler = (e) => {
      if (!popoverOpen) return;
      if (root?.contains(e.target) || popover?.contains(e.target)) return;
      popoverOpen = false;
      cluster?.classList.remove('is-open');
      renderPopover();
    };
    escHandler = (e) => {
      if (e.key === 'Escape' && popoverOpen) {
        popoverOpen = false;
        cluster?.classList.remove('is-open');
        renderPopover();
      }
    };
    resizeHandler = () => positionOrb();
    document.addEventListener('click', outsideHandler);
    window.addEventListener('keydown', escHandler);
    window.addEventListener('resize', resizeHandler);
  }

  function update(snapshot) {
    currentSnapshot = snapshot;
    const st = snapshot.state;
    ensureMounted();
    root.hidden = !st.enabled || !st.quickOrb;
    if (root.hidden) {
      popoverOpen = false;
      cluster?.classList.remove('is-open');
      if (popover) popover.hidden = true;
      return;
    }
    const copy = getCopy(st.lang);
    const mainBtn = root.querySelector('[data-awt-orb-main]');
    if (mainBtn) {
      mainBtn.title = copy.orbTipMenu;
      mainBtn.setAttribute('aria-label', copy.orbTipMenu);
    }
    const tipMap = {
      preset: copy.orbTipPreset,
      blur: copy.orbTipBlur,
      dim: copy.orbTipDim,
      splash: copy.orbTipSplash,
    };
    for (const sat of root.querySelectorAll('[data-awt-sat]')) {
      const k = sat.getAttribute('data-awt-sat');
      sat.title = tipMap[k] || '';
      sat.setAttribute('aria-label', tipMap[k] || '');
    }
    positionOrb();
    if (popoverOpen) renderPopover();
  }

  function dispose() {
    if (toastTimer) { clearTimeout(toastTimer); toastTimer = 0; }
    if (cardObs) { cardObs.disconnect(); cardObs = null; }
    observedCard = null;
    if (outsideHandler) { document.removeEventListener('click', outsideHandler); outsideHandler = null; }
    if (escHandler) { window.removeEventListener('keydown', escHandler); escHandler = null; }
    if (resizeHandler) { window.removeEventListener('resize', resizeHandler); resizeHandler = null; }
    if (popover) { popover.remove(); popover = null; }
    if (root) { root.remove(); root = null; }
    if (toastEl) { toastEl.remove(); toastEl = null; }
    cluster = null;
    popoverOpen = false;
  }

  return { update, reposition: positionOrb, showToast, dispose };
}
