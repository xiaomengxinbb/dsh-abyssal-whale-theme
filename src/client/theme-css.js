const GRAIN_SVG =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.82' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='120' height='120' filter='url(%23n)' opacity='0.055'/%3E%3C/svg%3E";

function buildThemeCss() {
  return `
/* --- Bundled webfonts: Cloud Round from Sunroom ("晴空之室") + Cloud Companion CN --- */
@font-face {
  font-family: "AWT CloudRound";
  src: url("/dsh-abyssal-whale-theme/assets/fonts/sunroom-cloud-round.ttf") format("truetype");
  font-weight: 400;
  font-style: normal;
  font-display: swap;
}
@font-face {
  font-family: "AWT CloudCompanion";
  src: url("/dsh-abyssal-whale-theme/assets/fonts/sunroom-cloud-supplement.woff2") format("woff2");
  font-weight: 400;
  font-style: normal;
  font-display: swap;
}
/* Text & UI only — code, terminal, icons and the Latin brand font keep their own families.
   body needs !important because DSH's ThemePresenter writes user font families inline on body. */
html[data-awt-enabled="1"][data-awt-font="1"] body {
  --dsh-font-family-text: "AWT CloudRound", "AWT CloudCompanion", -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Helvetica Neue", Helvetica, Arial, sans-serif !important;
  --dsw-font-family: "AWT CloudRound", "AWT CloudCompanion", -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Helvetica Neue", Helvetica, Arial, sans-serif !important;
}

/* ============================================================================
   dsh-abyssal-whale-theme — Four-Material Crystal Glassmorphic Stylesheet
   Strictly scoped under html[data-awt-enabled="1"] for instant zero-residue restore.
   ============================================================================ */

/* --- Preset 1: Crystal (晶曜 · Deep Sapphire Starlit Prism) --- */
html[data-awt-enabled="1"],
html[data-awt-enabled="1"][data-awt-preset="crystal"] {
  color-scheme: dark;
  --awt-grain-img: url("${GRAIN_SVG}");
  --awt-grain-size: 120px 120px;
  --awt-blur-panel: 28px;
  --awt-sat-panel: 178%;
  --awt-blur-card: 22px;
  --awt-sat-card: 162%;
  --awt-spec-core: rgba(196, 232, 255, 0.16);
  --awt-spec-mid: rgba(108, 174, 255, 0.06);
  --awt-rim-cool: rgba(132, 206, 255, 0.62);
  --awt-rim-gold: rgba(242, 212, 152, 0.50);
  --awt-rim-warm: rgba(146, 176, 255, 0.52);
  --awt-bevel: rgba(196, 224, 255, 0.24);
  --awt-bg-fallback: #060d24;
  --awt-scrim-a: rgba(6, 14, 38, 0.56);
  --awt-scrim-b: rgba(10, 20, 52, 0.44);
  --awt-scrim-c: rgba(5, 11, 30, 0.62);
  --awt-glass-a: rgba(10, 22, 56, 0.66);
  --awt-glass-b: rgba(16, 30, 72, 0.58);
  --awt-glass-c: rgba(9, 18, 46, 0.66);
  --awt-sidebar-a: rgba(8, 18, 48, 0.72);
  --awt-sidebar-b: rgba(13, 25, 62, 0.64);
  --awt-sidebar-c: rgba(7, 15, 40, 0.74);
  --awt-bubble-a: rgba(22, 46, 102, 0.70);
  --awt-bubble-b: rgba(16, 34, 80, 0.66);
  --awt-composer-a: rgba(10, 22, 56, 0.78);
  --awt-composer-b: rgba(18, 34, 78, 0.72);
  --awt-code-bg: rgba(5, 12, 32, 0.78);
  --awt-modal-solid: rgba(10, 19, 46, 0.95);
  --awt-modal-card: rgba(18, 32, 70, 0.88);
  --awt-menu-solid: rgba(11, 21, 50, 0.94);
  --awt-accent: #7ec8ff;
  --awt-accent-gold: #f0d090;
  --awt-accent-soft: rgba(126, 200, 255, 0.16);
  --awt-accent-active: rgba(126, 200, 255, 0.24);
  --awt-ink-1: #eef5ff;
  --awt-ink-2: #c5d6f4;
  --awt-ink-3: #95add8;
  --awt-ink-4: #6f89b8;
  --awt-orb-bg: linear-gradient(145deg, rgba(24, 52, 118, 0.9), rgba(10, 22, 54, 0.94));
}

/* --- Preset 2: Velvet (丝绒 · Midnight Indigo & Warm Champagne Gold) --- */
html[data-awt-enabled="1"][data-awt-preset="velvet"] {
  color-scheme: dark;
  --awt-grain-img: url("${GRAIN_SVG}");
  --awt-grain-size: 96px 96px;
  --awt-blur-panel: 34px;
  --awt-sat-panel: 146%;
  --awt-blur-card: 26px;
  --awt-sat-card: 140%;
  --awt-spec-core: rgba(250, 226, 178, 0.13);
  --awt-spec-mid: rgba(164, 184, 240, 0.05);
  --awt-rim-cool: rgba(158, 182, 238, 0.48);
  --awt-rim-gold: rgba(242, 210, 146, 0.64);
  --awt-rim-warm: rgba(212, 176, 198, 0.45);
  --awt-bevel: rgba(232, 212, 174, 0.24);
  --awt-bg-fallback: #080c1f;
  --awt-scrim-a: rgba(8, 11, 28, 0.66);
  --awt-scrim-b: rgba(12, 16, 38, 0.56);
  --awt-scrim-c: rgba(7, 9, 24, 0.72);
  --awt-glass-a: rgba(12, 18, 42, 0.76);
  --awt-glass-b: rgba(18, 22, 50, 0.72);
  --awt-glass-c: rgba(11, 15, 36, 0.78);
  --awt-sidebar-a: rgba(10, 15, 36, 0.80);
  --awt-sidebar-b: rgba(15, 20, 44, 0.76);
  --awt-sidebar-c: rgba(9, 13, 32, 0.82);
  --awt-bubble-a: rgba(26, 34, 68, 0.78);
  --awt-bubble-b: rgba(19, 25, 54, 0.75);
  --awt-composer-a: rgba(12, 18, 40, 0.84);
  --awt-composer-b: rgba(20, 26, 54, 0.80);
  --awt-code-bg: rgba(6, 9, 22, 0.85);
  --awt-modal-solid: rgba(12, 16, 36, 0.96);
  --awt-modal-card: rgba(22, 28, 56, 0.90);
  --awt-menu-solid: rgba(13, 17, 38, 0.95);
  --awt-accent: #e9c98a;
  --awt-accent-gold: #f6dfb0;
  --awt-accent-soft: rgba(233, 201, 138, 0.14);
  --awt-accent-active: rgba(233, 201, 138, 0.22);
  --awt-ink-1: #f5efe2;
  --awt-ink-2: #d2d8ea;
  --awt-ink-3: #a2acc8;
  --awt-ink-4: #7986a8;
  --awt-orb-bg: linear-gradient(145deg, rgba(36, 42, 82, 0.92), rgba(14, 18, 42, 0.96));
}

/* --- Preset 3: Aurora (极光 · Starlit Ice-Cyan & Periwinkle) --- */
html[data-awt-enabled="1"][data-awt-preset="aurora"] {
  color-scheme: dark;
  --awt-grain-img: url("${GRAIN_SVG}");
  --awt-grain-size: 128px 128px;
  --awt-blur-panel: 26px;
  --awt-sat-panel: 196%;
  --awt-blur-card: 20px;
  --awt-sat-card: 178%;
  --awt-spec-core: rgba(164, 240, 255, 0.18);
  --awt-spec-mid: rgba(182, 152, 255, 0.08);
  --awt-rim-cool: rgba(114, 230, 255, 0.68);
  --awt-rim-gold: rgba(196, 176, 255, 0.56);
  --awt-rim-warm: rgba(238, 172, 232, 0.48);
  --awt-bevel: rgba(176, 228, 255, 0.28);
  --awt-bg-fallback: #060e28;
  --awt-scrim-a: rgba(6, 16, 44, 0.50);
  --awt-scrim-b: rgba(18, 18, 56, 0.40);
  --awt-scrim-c: rgba(8, 18, 48, 0.58);
  --awt-glass-a: rgba(10, 28, 66, 0.62);
  --awt-glass-b: rgba(24, 24, 72, 0.56);
  --awt-glass-c: rgba(14, 30, 68, 0.62);
  --awt-sidebar-a: rgba(8, 22, 54, 0.68);
  --awt-sidebar-b: rgba(22, 22, 64, 0.62);
  --awt-sidebar-c: rgba(10, 24, 56, 0.70);
  --awt-bubble-a: rgba(16, 52, 102, 0.66);
  --awt-bubble-b: rgba(34, 32, 92, 0.62);
  --awt-composer-a: rgba(10, 26, 62, 0.74);
  --awt-composer-b: rgba(28, 26, 78, 0.68);
  --awt-code-bg: rgba(5, 14, 36, 0.76);
  --awt-modal-solid: rgba(10, 20, 50, 0.94);
  --awt-modal-card: rgba(20, 32, 74, 0.86);
  --awt-menu-solid: rgba(12, 22, 54, 0.94);
  --awt-accent: #7ce8ff;
  --awt-accent-gold: #c7b8ff;
  --awt-accent-soft: rgba(124, 232, 255, 0.16);
  --awt-accent-active: rgba(154, 184, 255, 0.25);
  --awt-ink-1: #eef9ff;
  --awt-ink-2: #c6defa;
  --awt-ink-3: #96b4e2;
  --awt-ink-4: #7090c4;
  --awt-orb-bg: linear-gradient(145deg, rgba(16, 68, 128, 0.9), rgba(32, 24, 88, 0.94));
}

/* --- Preset 4: Daylight (星昼浅瓷 · Airy Porcelain Glacier Glass) --- */
html[data-awt-enabled="1"][data-awt-preset="daylight"] {
  color-scheme: light;
  --awt-grain-img: linear-gradient(125deg, rgba(255, 255, 255, 0.38) 0%, rgba(255, 255, 255, 0) 45%, rgba(164, 214, 255, 0.10) 75%, rgba(255, 255, 255, 0.28) 100%);
  --awt-grain-size: 100% 100%;
  --awt-blur-panel: 26px;
  --awt-sat-panel: 176%;
  --awt-blur-card: 20px;
  --awt-sat-card: 164%;
  --awt-spec-core: rgba(255, 255, 255, 0.80);
  --awt-spec-mid: rgba(132, 194, 255, 0.18);
  --awt-rim-cool: rgba(66, 146, 244, 0.56);
  --awt-rim-gold: rgba(226, 178, 86, 0.44);
  --awt-rim-warm: rgba(140, 148, 238, 0.46);
  --awt-bevel: rgba(92, 134, 210, 0.26);
  --awt-bg-fallback: #e7f1fc;
  --awt-scrim-a: rgba(242, 248, 255, 0.46);
  --awt-scrim-b: rgba(236, 245, 255, 0.36);
  --awt-scrim-c: rgba(228, 240, 252, 0.48);
  --awt-glass-a: rgba(248, 252, 255, 0.74);
  --awt-glass-b: rgba(242, 248, 255, 0.68);
  --awt-glass-c: rgba(246, 250, 255, 0.74);
  --awt-sidebar-a: rgba(242, 248, 255, 0.78);
  --awt-sidebar-b: rgba(236, 244, 255, 0.72);
  --awt-sidebar-c: rgba(244, 248, 255, 0.78);
  --awt-bubble-a: rgba(226, 241, 255, 0.82);
  --awt-bubble-b: rgba(240, 246, 255, 0.78);
  --awt-composer-a: rgba(250, 253, 255, 0.84);
  --awt-composer-b: rgba(242, 248, 255, 0.78);
  --awt-code-bg: rgba(234, 242, 252, 0.86);
  --awt-modal-solid: rgba(248, 252, 255, 0.96);
  --awt-modal-card: rgba(238, 245, 254, 0.90);
  --awt-menu-solid: rgba(250, 253, 255, 0.96);
  --awt-accent: #2563eb;
  --awt-accent-gold: #c9963e;
  --awt-accent-soft: rgba(59, 130, 246, 0.12);
  --awt-accent-active: rgba(59, 130, 246, 0.18);
  --awt-ink-1: #13203d;
  --awt-ink-2: #2d426c;
  --awt-ink-3: #526a96;
  --awt-ink-4: #768cb4;
  --awt-orb-bg: linear-gradient(145deg, rgba(238, 247, 255, 0.94), rgba(212, 232, 255, 0.92));
}

/* --- Map theme palette to DSH native CSS design tokens (overrides both light/dark DSH body attr) --- */
html[data-awt-enabled="1"],
html[data-awt-enabled="1"] body,
html[data-awt-enabled="1"] body[data-ds-dark-theme],
html[data-awt-enabled="1"][data-awt-preset="daylight"] body,
html[data-awt-enabled="1"][data-awt-preset="daylight"] body[data-ds-dark-theme] {
  --dsw-alias-bg-base: transparent;
  --dsw-alias-bg-layer-1: var(--awt-glass-a);
  --dsw-alias-bg-layer-2: var(--awt-glass-b);
  --dsw-alias-bg-layer-3: var(--awt-modal-card);
  --dsw-alias-bg-overlay: var(--awt-modal-solid);
  --dsw-alias-border-l1: var(--awt-bevel);
  --dsw-alias-border-l2: var(--awt-bevel);
  --dsw-alias-border-l2-darkmode-thin: var(--awt-bevel);
  --dsw-alias-border-l3: var(--awt-rim-gold);
  --dsw-alias-label-primary: var(--awt-ink-1);
  --dsw-alias-label-primary-bluish: var(--awt-ink-1);
  --dsw-alias-label-secondary: var(--awt-ink-2);
  --dsw-alias-label-tertiary: var(--awt-ink-3);
  --dsw-alias-label-caption: var(--awt-ink-4);
  --dsw-alias-brand-primary: var(--awt-accent);
  --dsw-alias-brand-primary-soft: var(--awt-accent-soft);
  --dsw-alias-brand-text: var(--awt-ink-1);
  --dsw-alias-state-business-primary: var(--awt-accent);
  --dsw-alias-state-business-tertiary: var(--awt-accent-soft);
  --dsw-alias-button-primary-fill: var(--awt-accent);
  --dsw-alias-button-primary-hover: var(--awt-accent-gold);
  --dsw-alias-button-elevated-fill: var(--awt-glass-a);
  --dsw-alias-button-floating-fill: var(--awt-modal-card);
  --dsw-alias-button-floating-hover: var(--awt-accent-active);
  --dsw-alias-interactive-bg-hover: var(--awt-accent-soft);
  --dsw-alias-interactive-bg-active: var(--awt-accent-active);
  --dsw-focus-ring-color: var(--awt-accent);
  --dsw-alias-markdown-code-block: var(--awt-code-bg);
  --dsw-alias-markdown-inline-code: var(--awt-accent-soft);
  --dsw-alias-markdown-tag: var(--awt-accent-active);
  --dsw-specific-sidebar-fill: transparent;
  --dsw-specific-sidebar-nav-item-hover: var(--awt-accent-soft);
  --dsw-specific-sidebar-nav-item-active: var(--awt-accent-active);
  --dsw-specific-input-major: var(--awt-composer-a);
  --dsw-specific-bubble: var(--awt-bubble-a);
  --dsw-specific-bubble-highlight: var(--awt-accent-active);
  --dsw-specific-selector: var(--awt-modal-card);
  --dsw-specific-menu: var(--awt-menu-solid);
  --dsw-menu-surface-fill: var(--awt-menu-solid);
  --dsw-alias-scrollbar-bg-l1: rgba(132, 184, 255, 0.22);
  --dsw-alias-scrollbar-bg-l2: rgba(132, 184, 255, 0.36);
  --dsw-alias-scrollbar-hover-l1: rgba(154, 206, 255, 0.42);
  --dsw-alias-scrollbar-hover-l2: rgba(154, 206, 255, 0.56);
  color: var(--awt-ink-1);
}

html[data-awt-enabled="1"][data-awt-preset="daylight"] body,
html[data-awt-enabled="1"][data-awt-preset="daylight"] body[data-ds-dark-theme] {
  --dsw-alias-button-primary-fill: #2563eb;
  --dsw-alias-button-primary-hover: #1d4ed8;
  --dsw-alias-brand-text: #ffffff;
  --dsw-alias-scrollbar-bg-l1: rgba(56, 108, 194, 0.22);
  --dsw-alias-scrollbar-bg-l2: rgba(56, 108, 194, 0.36);
  --dsw-alias-scrollbar-hover-l1: rgba(37, 99, 235, 0.45);
  --dsw-alias-scrollbar-hover-l2: rgba(37, 99, 235, 0.58);
}

/* --- Stacking context & transparent structural shells (dsh-maid-overlay compatible) --- */
html[data-awt-enabled="1"] body {
  isolation: isolate;
  background: transparent !important;
  background-color: var(--awt-bg-fallback) !important;
}

html[data-awt-enabled="1"] #root,
html[data-awt-enabled="1"] [class*="_frame"],
html[data-awt-enabled="1"] :is([data-pane="conversation"], [data-slot="conversation"], [data-dsh-surface="conversation"], [data-dsh-part="scrollport"], [data-conversation-scroll], [class*="centerCol"]) {
  background: transparent !important;
  background-color: transparent !important;
}

html[data-awt-enabled="1"] [data-maid-overlay-active="1"],
html[data-awt-enabled="1"] [data-maid-overlay-active="1"] > [class*="_root"],
html[data-awt-enabled="1"] [data-maid-overlay-active="1"] > [data-slot="main"] > [class*="_root"],
html[data-awt-enabled="1"] [data-composer-seat] {
  background: transparent !important;
  background-color: transparent !important;
  background-image: none !important;
}

/* --- Background wallpaper layer (z-index: -2 sits behind dsh-maid-overlay stage at z-index: -1) --- */
#dsh-awt-bg-layer {
  position: fixed;
  inset: 0;
  z-index: -2;
  pointer-events: none;
  overflow: hidden;
  background: var(--awt-bg-fallback, #060d24);
  user-select: none;
}

#dsh-awt-bg-layer .awt-bg-stage {
  position: absolute;
  top: 0;
  bottom: 0;
  left: calc(var(--awt-sidebar-w, 0px) * 0.22);
  right: 0;
  overflow: hidden;
  opacity: 0;
  transition: opacity 480ms cubic-bezier(0.22, 0.78, 0.2, 1);
  will-change: opacity;
}

#dsh-awt-bg-layer .awt-bg-stage.is-active {
  opacity: 1;
}

#dsh-awt-bg-layer .awt-bg-media {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: right center;
  transform: scale(var(--awt-bg-scale, 1));
  filter: blur(var(--awt-bg-blur, 0px)) brightness(var(--awt-bg-dim, 0.72));
  transition: filter 220ms ease, transform 280ms ease;
}

#dsh-awt-bg-layer .awt-live-gl {
  z-index: 0;
}

#dsh-awt-bg-layer .awt-live-fx {
  z-index: 1;
  pointer-events: none;
  filter: brightness(var(--awt-bg-dim, 0.72));
}

/* Fallback left fill when shifted right for sidebar framing */
#dsh-awt-bg-layer .awt-bg-underfill {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center center;
  filter: blur(28px) brightness(calc(var(--awt-bg-dim, 0.72) * 0.72));
  transform: scale(1.08);
  opacity: 0.75;
}

#dsh-awt-bg-layer .awt-bg-scrim {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(ellipse 68% 64% at 18% 12%, var(--awt-spec-mid), transparent 68%),
    linear-gradient(108deg, var(--awt-scrim-a) 0%, var(--awt-scrim-b) 48%, rgba(0, 0, 0, 0.08) 82%, var(--awt-scrim-c) 100%);
}

html[data-awt-enabled="1"][data-awt-preset="daylight"] #dsh-awt-bg-layer .awt-bg-scrim {
  background:
    radial-gradient(ellipse 64% 58% at 18% 14%, rgba(255, 255, 255, 0.42), transparent 68%),
    linear-gradient(108deg, var(--awt-scrim-a) 0%, var(--awt-scrim-b) 50%, rgba(255, 255, 255, 0.06) 84%, var(--awt-scrim-c) 100%);
}

#dsh-awt-ambient-canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  opacity: 0.85;
}

/* --- Left Sidebar: Crystal Glass Panel + Abstract Art Host --- */
html[data-awt-enabled="1"] :is([data-pane="sidebar"], [class*="sidebarCol"]) {
  position: relative;
  border-right: 1px solid var(--awt-bevel) !important;
  background: transparent !important;
  box-shadow: 6px 0 32px rgba(4, 10, 32, 0.28), inset -1px 0 0 var(--awt-rim-cool);
}

html[data-awt-enabled="1"][data-awt-preset="daylight"] :is([data-pane="sidebar"], [class*="sidebarCol"]) {
  box-shadow: 6px 0 28px rgba(34, 72, 138, 0.10), inset -1px 0 0 rgba(255, 255, 255, 0.85);
}

html[data-awt-enabled="1"] :is([data-pane="sidebar"], [class*="sidebarCol"]) > div {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  background-color: transparent !important;
  background-image:
    var(--awt-grain-img),
    linear-gradient(180deg, var(--awt-sidebar-a) 0%, var(--awt-sidebar-b) 52%, var(--awt-sidebar-c) 100%) !important;
  background-size: var(--awt-grain-size), 100% 100% !important;
  background-repeat: repeat, no-repeat !important;
  -webkit-backdrop-filter: blur(var(--awt-blur-panel)) saturate(var(--awt-sat-panel));
  backdrop-filter: blur(var(--awt-blur-panel)) saturate(var(--awt-sat-panel));
}

html[data-awt-enabled="1"] :is([data-pane="sidebar"], [class*="sidebarCol"]) > div > :not([data-awt-sidebar-art]):not([role="tooltip"]) {
  position: relative;
  z-index: 2;
}

html[data-awt-enabled="1"] :is([data-pane="sidebar"], [class*="sidebarCol"]) [class*="fade"] {
  background: none !important;
}

html[data-awt-enabled="1"] :is([data-pane="sidebar"], [class*="sidebarCol"]) [data-active="true"] {
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.18), inset 2px 0 0 var(--awt-accent), 0 4px 12px rgba(4, 10, 32, 0.22);
}

[data-awt-sidebar-art] {
  position: absolute !important;
  inset: 0 !important;
  width: 100% !important;
  height: 100% !important;
  z-index: 0 !important;
  pointer-events: none !important;
  opacity: 0.72;
}

/* --- Right Details Pane --- */
html[data-awt-enabled="1"] :is([data-pane="details"], [class*="detailsCol"]) {
  background-color: transparent !important;
  background-image:
    var(--awt-grain-img),
    linear-gradient(180deg, var(--awt-sidebar-a) 0%, var(--awt-sidebar-b) 55%, var(--awt-sidebar-c) 100%) !important;
  border-left: 1px solid var(--awt-bevel) !important;
  -webkit-backdrop-filter: blur(var(--awt-blur-panel)) saturate(var(--awt-sat-panel));
  backdrop-filter: blur(var(--awt-blur-panel)) saturate(var(--awt-sat-panel));
}

/* --- Top Header & Tabs --- */
html[data-awt-enabled="1"] :is([data-pane="conversation"], [class*="centerCol"]) header[class*="header"] {
  background: linear-gradient(180deg, var(--awt-glass-a) 0%, rgba(0, 0, 0, 0) 100%) !important;
  border-bottom: 1px solid var(--awt-bevel);
  -webkit-backdrop-filter: blur(16px) saturate(145%);
  backdrop-filter: blur(16px) saturate(145%);
}

html[data-awt-enabled="1"] :is([data-pane="conversation"], [class*="centerCol"]) button[class*="tabActive"] {
  color: var(--awt-ink-1) !important;
  border-bottom-color: var(--awt-accent) !important;
  text-shadow: 0 0 12px var(--awt-spec-core);
}

/* --- Composer Card: Signature Crystal Bevel + Cursor Specular Sheen --- */
html[data-awt-enabled="1"] [data-composer-card] {
  background-color: transparent !important;
  background-image:
    radial-gradient(280px circle at var(--awt-mx, -999px) var(--awt-my, -999px), var(--awt-spec-core), var(--awt-spec-mid) 46%, transparent 74%),
    var(--awt-grain-img),
    linear-gradient(90deg, transparent 8%, var(--awt-rim-cool) 34%, var(--awt-rim-gold) 50%, var(--awt-rim-warm) 68%, transparent 92%),
    linear-gradient(155deg, var(--awt-composer-a) 0%, var(--awt-composer-b) 100%) !important;
  background-size: 100% 100%, var(--awt-grain-size), 100% 1px, 100% 100% !important;
  background-repeat: no-repeat, repeat, no-repeat, no-repeat !important;
  background-position: 0 0, 0 0, top center, 0 0 !important;
  border: 1px solid var(--awt-bevel) !important;
  -webkit-backdrop-filter: blur(var(--awt-blur-card)) saturate(var(--awt-sat-card));
  backdrop-filter: blur(var(--awt-blur-card)) saturate(var(--awt-sat-card));
  box-shadow:
    0 8px 30px rgba(4, 10, 32, 0.34),
    inset 0 1px 0 rgba(255, 255, 255, 0.22),
    inset 0 -1px 0 rgba(126, 200, 255, 0.14) !important;
  transition: border-color 180ms ease, box-shadow 200ms ease;
}

html[data-awt-enabled="1"][data-awt-preset="daylight"] [data-composer-card] {
  box-shadow:
    0 10px 30px rgba(32, 72, 138, 0.14),
    inset 0 1px 0 rgba(255, 255, 255, 0.92),
    inset 0 -1px 0 rgba(88, 148, 240, 0.16) !important;
}

html[data-awt-enabled="1"] [data-composer-card]:focus-within {
  border-color: var(--awt-rim-cool) !important;
  box-shadow:
    0 10px 34px rgba(4, 10, 32, 0.42),
    0 0 0 1px var(--awt-accent-soft),
    0 0 22px var(--awt-accent-soft),
    inset 0 1px 0 rgba(255, 255, 255, 0.28) !important;
}

/* --- User Message Bubbles --- */
html[data-awt-enabled="1"] [class*="userRow"] [class*="bubble"] {
  background-color: transparent !important;
  background-image:
    radial-gradient(220px circle at var(--awt-mx, -999px) var(--awt-my, -999px), var(--awt-spec-core), transparent 72%),
    linear-gradient(145deg, var(--awt-bubble-a) 0%, var(--awt-bubble-b) 100%) !important;
  border: 1px solid var(--awt-bevel) !important;
  -webkit-backdrop-filter: blur(var(--awt-blur-card)) saturate(var(--awt-sat-card));
  backdrop-filter: blur(var(--awt-blur-card)) saturate(var(--awt-sat-card));
  box-shadow: 0 6px 20px rgba(4, 10, 32, 0.24), inset 0 1px 0 rgba(255, 255, 255, 0.22);
}

html[data-awt-enabled="1"][data-awt-preset="daylight"] [class*="userRow"] [class*="bubble"] {
  box-shadow: 0 6px 18px rgba(32, 72, 138, 0.10), inset 0 1px 0 rgba(255, 255, 255, 0.90);
}

/* --- Markdown Readability Halo & Code Blocks --- */
html[data-awt-enabled="1"] [class*="markdown"] pre {
  background: var(--awt-code-bg) !important;
  border: 1px solid var(--awt-bevel) !important;
  border-radius: 10px;
  -webkit-backdrop-filter: blur(14px) saturate(135%);
  backdrop-filter: blur(14px) saturate(135%);
}

html[data-awt-enabled="1"] [class*="markdown"] :not(pre) > code {
  background: var(--awt-accent-soft) !important;
  border: 1px solid var(--awt-bevel);
  border-radius: 5px;
}

html[data-awt-enabled="1"][data-awt-cursor="0"] [data-composer-card],
html[data-awt-enabled="1"][data-awt-cursor="0"] [class*="userRow"] [class*="bubble"] {
  --awt-mx: -9999px !important;
  --awt-my: -9999px !important;
}

/* --- High-opacity Frosted Dialogs, Menus, Popovers & Cordis Panel (ZERO bleed-through) --- */
html[data-awt-enabled="1"] :is([role="dialog"], [role="alertdialog"], [data-cordis-panel]) {
  --dsw-alias-bg-base: var(--awt-modal-solid);
  --dsw-alias-bg-layer-1: var(--awt-modal-card);
  --dsw-alias-bg-layer-2: var(--awt-modal-solid);
  --dsw-alias-bg-overlay: var(--awt-modal-solid);
  --dsw-specific-input-major: var(--awt-modal-card);
  background-color: var(--awt-modal-solid) !important;
  background-image:
    var(--awt-grain-img),
    linear-gradient(90deg, transparent 10%, var(--awt-rim-cool) 38%, var(--awt-rim-gold) 52%, var(--awt-rim-warm) 68%, transparent 90%),
    linear-gradient(160deg, var(--awt-modal-solid) 0%, var(--awt-modal-card) 100%) !important;
  background-size: var(--awt-grain-size), 100% 1px, 100% 100% !important;
  background-repeat: repeat, no-repeat, no-repeat !important;
  background-position: 0 0, top center, 0 0 !important;
  border: 1px solid var(--awt-bevel) !important;
  -webkit-backdrop-filter: blur(40px) saturate(165%) !important;
  backdrop-filter: blur(40px) saturate(165%) !important;
  box-shadow: 0 22px 64px rgba(3, 8, 28, 0.56), inset 0 1px 0 rgba(255, 255, 255, 0.22) !important;
}

html[data-awt-enabled="1"] :is([role="menu"], [role="listbox"], [data-radix-popper-content-wrapper] > div) {
  --dsw-alias-bg-base: var(--awt-menu-solid);
  --dsw-specific-menu: var(--awt-menu-solid);
  --dsw-specific-input-major: var(--awt-modal-card);
  background-color: var(--awt-menu-solid) !important;
  border: 1px solid var(--awt-bevel) !important;
  -webkit-backdrop-filter: blur(30px) saturate(160%) !important;
  backdrop-filter: blur(30px) saturate(160%) !important;
  box-shadow: 0 14px 40px rgba(3, 8, 28, 0.44), inset 0 1px 0 rgba(255, 255, 255, 0.20) !important;
}

html[data-awt-enabled="1"][data-awt-preset="daylight"] :is([role="dialog"], [role="alertdialog"], [data-cordis-panel], [role="menu"], [role="listbox"]) {
  box-shadow: 0 20px 52px rgba(24, 58, 118, 0.18), inset 0 1px 0 rgba(255, 255, 255, 0.94) !important;
}

/* Subtle glass scrollbars */
html[data-awt-enabled="1"] ::-webkit-scrollbar {
  width: 7px;
  height: 7px;
}
html[data-awt-enabled="1"] ::-webkit-scrollbar-track {
  background: transparent;
}
html[data-awt-enabled="1"] ::-webkit-scrollbar-thumb {
  background: var(--dsw-alias-scrollbar-bg-l1);
  border-radius: 999px;
}
html[data-awt-enabled="1"] ::-webkit-scrollbar-thumb:hover {
  background: var(--dsw-alias-scrollbar-hover-l2);
}

/* --- Quick Orb & Satellite Arc --- */
#dsh-awt-orb-root {
  position: fixed;
  z-index: 9400;
  pointer-events: none;
  font-family: var(--dsw-font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB", sans-serif);
}
#dsh-awt-orb-root[hidden] {
  display: none !important;
}
.awt-orb-cluster {
  position: relative;
  width: 40px;
  height: 40px;
  pointer-events: auto;
}
.awt-orb-main {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: 1px solid var(--awt-rim-cool, rgba(132, 206, 255, 0.65));
  background: var(--awt-orb-bg, linear-gradient(145deg, rgba(24, 52, 118, 0.9), rgba(10, 22, 54, 0.94)));
  color: var(--awt-ink-1, #eef5ff);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  padding: 0;
  box-shadow:
    0 6px 20px rgba(4, 10, 32, 0.42),
    0 0 18px var(--awt-accent-soft, rgba(126, 200, 255, 0.2)),
    inset 0 1px 0 rgba(255, 255, 255, 0.34);
  -webkit-backdrop-filter: blur(18px) saturate(165%);
  backdrop-filter: blur(18px) saturate(165%);
  transition: transform 200ms cubic-bezier(0.22, 1.25, 0.36, 1), box-shadow 180ms ease;
}
.awt-orb-main:hover {
  transform: scale(1.08);
  box-shadow:
    0 8px 24px rgba(4, 10, 32, 0.5),
    0 0 24px var(--awt-rim-cool, rgba(132, 206, 255, 0.4)),
    inset 0 1px 0 rgba(255, 255, 255, 0.48);
}
.awt-orb-main:focus-visible {
  outline: 2px solid var(--awt-accent, #7ec8ff);
  outline-offset: 2px;
}
.awt-orb-sat {
  position: absolute;
  left: 5px;
  top: 5px;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  border: 1px solid var(--awt-bevel, rgba(196, 224, 255, 0.3));
  background: var(--awt-modal-solid, rgba(10, 19, 46, 0.94));
  color: var(--awt-ink-1, #eef5ff);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  padding: 0;
  opacity: 0;
  transform: translate(0px, 0px) scale(0.45);
  pointer-events: none;
  box-shadow: 0 6px 16px rgba(4, 10, 32, 0.38), inset 0 1px 0 rgba(255, 255, 255, 0.25);
  -webkit-backdrop-filter: blur(16px) saturate(160%);
  backdrop-filter: blur(16px) saturate(160%);
  transition: transform 240ms cubic-bezier(0.22, 1.25, 0.36, 1), opacity 180ms ease, border-color 150ms ease;
}
.awt-orb-cluster.is-open .awt-orb-sat,
.awt-orb-cluster:hover .awt-orb-sat,
.awt-orb-cluster:focus-within .awt-orb-sat {
  opacity: 1;
  pointer-events: auto;
  transform: translate(var(--sx, 0px), var(--sy, 0px)) scale(1);
}
.awt-orb-sat:hover {
  border-color: var(--awt-rim-cool, #7ec8ff);
  transform: translate(var(--sx, 0px), var(--sy, 0px)) scale(1.14) !important;
}
#dsh-awt-orb-root[hidden] + .awt-orb-popover { display: none !important; }
.awt-orb-popover .awt-qp-actions {
  flex-wrap: wrap;
}
.awt-orb-popover .awt-qp-actions .awt-qp-btn {
  min-width: 76px;
}
.awt-qp-btn.is-original {
  border-color: var(--awt-rim-cool, rgba(132, 206, 255, 0.65));
}
.awt-qp-btn.is-original { display: inline-flex; align-items: center; justify-content: center; gap: 5px; }
.awt-sidebar-restore[hidden] { display: none !important; }
.awt-sidebar-restore:hover {
  background: var(--awt-accent-soft, rgba(126, 200, 255, 0.14)) !important;
  color: var(--awt-accent, #7ec8ff) !important;
  opacity: 1 !important;
}
.awt-sidebar-restore:focus-visible {
  outline: 2px solid var(--awt-accent, #7ec8ff);
  outline-offset: 1px;
}
.awt-orb-popover {
  position: fixed;
  z-index: 9410;
  width: 288px;
  padding: 12px 14px;
  border-radius: 14px;
  border: 1px solid var(--awt-bevel, rgba(196, 224, 255, 0.28));
  background: var(--awt-modal-solid, rgba(10, 19, 46, 0.95));
  color: var(--awt-ink-1, #eef5ff);
  box-shadow: 0 18px 48px rgba(3, 8, 28, 0.56), inset 0 1px 0 rgba(255, 255, 255, 0.22);
  -webkit-backdrop-filter: blur(32px) saturate(170%);
  backdrop-filter: blur(32px) saturate(170%);
  display: flex;
  flex-direction: column;
  gap: 10px;
  font-size: 12px;
  pointer-events: auto;
}
.awt-orb-popover[hidden] {
  display: none !important;
}
.awt-qp-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-weight: 600;
  font-size: 12.5px;
  color: var(--awt-ink-1, #eef5ff);
}
.awt-qp-row {
  display: flex;
  flex-direction: column;
  gap: 5px;
}
.awt-qp-label {
  font-size: 11px;
  color: var(--awt-ink-3, #95add8);
}
.awt-qp-seg {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 5px;
}
.awt-qp-chip {
  height: 26px;
  border-radius: 7px;
  border: 1px solid var(--awt-bevel, rgba(196, 224, 255, 0.22));
  background: transparent;
  color: var(--awt-ink-2, #c5d6f4);
  font-size: 11px;
  cursor: pointer;
  padding: 0 4px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  transition: all 140ms ease;
}
.awt-qp-chip:hover {
  border-color: var(--awt-rim-cool, #7ec8ff);
  background: var(--awt-accent-soft, rgba(126, 200, 255, 0.14));
}
.awt-qp-chip.is-active {
  border-color: var(--awt-accent, #7ec8ff);
  background: var(--awt-accent-active, rgba(126, 200, 255, 0.24));
  color: var(--awt-ink-1, #eef5ff);
  font-weight: 600;
}
.awt-qp-actions {
  display: flex;
  gap: 6px;
  padding-top: 2px;
}
.awt-qp-btn {
  flex: 1;
  height: 28px;
  border-radius: 8px;
  border: 1px solid var(--awt-bevel, rgba(196, 224, 255, 0.25));
  background: var(--awt-accent-soft, rgba(126, 200, 255, 0.14));
  color: var(--awt-ink-1, #eef5ff);
  font-size: 11.5px;
  font-weight: 500;
  cursor: pointer;
}
.awt-qp-btn:hover {
  border-color: var(--awt-accent, #7ec8ff);
  background: var(--awt-accent-active, rgba(126, 200, 255, 0.24));
}
.awt-toast {
  position: fixed;
  z-index: 9420;
  left: 50%;
  bottom: 24px;
  transform: translateX(-50%) translateY(8px);
  padding: 7px 14px;
  border-radius: 999px;
  border: 1px solid var(--awt-rim-cool, rgba(132, 206, 255, 0.45));
  background: var(--awt-modal-solid, rgba(10, 19, 46, 0.94));
  color: var(--awt-ink-1, #eef5ff);
  font-size: 12px;
  box-shadow: 0 10px 28px rgba(3, 8, 28, 0.42);
  opacity: 0;
  pointer-events: none;
  transition: opacity 180ms ease, transform 180ms ease;
}
.awt-toast.is-show {
  opacity: 1;
  transform: translateX(-50%) translateY(0);
}

/* --- Crystal Splash Overlay --- */
#dsh-awt-splash {
  position: fixed;
  inset: 0;
  z-index: 2147483600;
  background: #060b1d;
  overflow: hidden;
  transition: opacity 420ms ease, transform 520ms cubic-bezier(0.22, 0.78, 0.2, 1);
  user-select: none;
  cursor: pointer;
}
#dsh-awt-splash[data-tone="light"] {
  background: #edf5ff;
}
#dsh-awt-splash.is-leaving {
  opacity: 0;
  transform: translateY(-18px) scale(1.02);
  pointer-events: none;
}
#dsh-awt-splash canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  display: block;
}
.awt-splash-controls {
  position: absolute;
  right: 24px;
  bottom: 22px;
  display: flex;
  align-items: center;
  gap: 10px;
  z-index: 2;
  font-family: var(--dsw-font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", sans-serif);
}
.awt-splash-hint {
  font-size: 12px;
  color: rgba(214, 232, 255, 0.76);
  letter-spacing: 0.02em;
}
#dsh-awt-splash[data-tone="light"] .awt-splash-hint {
  color: rgba(28, 48, 92, 0.76);
}
.awt-splash-btn {
  height: 28px;
  padding: 0 12px;
  border-radius: 999px;
  border: 1px solid rgba(152, 206, 255, 0.42);
  background: rgba(12, 24, 58, 0.68);
  color: #e8f3ff;
  font-size: 11.5px;
  cursor: pointer;
  -webkit-backdrop-filter: blur(12px);
  backdrop-filter: blur(12px);
}
#dsh-awt-splash[data-tone="light"] .awt-splash-btn {
  border-color: rgba(48, 108, 212, 0.35);
  background: rgba(246, 251, 255, 0.82);
  color: #162952;
}
.awt-splash-btn:hover {
  border-color: rgba(242, 212, 152, 0.75);
}
`;
}
