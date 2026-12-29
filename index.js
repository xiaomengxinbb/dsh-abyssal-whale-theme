import fs from 'node:fs';
import { homedir } from 'node:os';
import { extname, join, resolve } from 'node:path';

export const API_PREFIX = '/dsh-abyssal-whale-theme/api';
export const ASSET_PREFIX = '/dsh-abyssal-whale-theme/assets';
export const MAX_MEDIA_BYTES = 64 * 1024 * 1024;
export const MAX_JSON_BODY_BYTES = 90 * 1024 * 1024;

export const VALID_PRESETS = Object.freeze(['crystal', 'velvet', 'aurora', 'daylight']);
export const VALID_WALLPAPER_MODES = Object.freeze(['auto', 'starlit-abyss', 'azure-veranda', 'custom', 'off']);
export const VALID_WALLPAPER_RENDERS = Object.freeze(['live', 'static']);
export const VALID_BLUR_STEPS = Object.freeze([0, 6, 14, 24]);
export const VALID_DIM_STEPS = Object.freeze([0.38, 0.55, 0.72, 0.88]);
export const VALID_SPLASH_MODES = Object.freeze(['full', 'fast', 'off']);
export const VALID_ORB_CORNERS = Object.freeze(['composer', 'bottom-right']);
export const VALID_LANGS = Object.freeze(['auto', 'zh-CN', 'zh-TW', 'en', 'ja', 'ko']);

export const PRESET_WALLPAPERS = {
  'starlit-abyss': {
    id: 'starlit-abyss',
    route: `${ASSET_PREFIX}/wallpaper-starlit-abyss.jpg`,
    file: './assets/wallpaper-starlit-abyss.jpg',
    videoRoute: `${ASSET_PREFIX}/wallpaper-starlit-abyss.mp4`,
    videoFile: './assets/wallpaper-starlit-abyss.mp4',
    previewRoute: `${ASSET_PREFIX}/preview-starlit-abyss.jpg`,
    previewFile: './assets/preview-starlit-abyss.jpg',
    rigRoute: `${ASSET_PREFIX}/rig-starlit-abyss.png`,
    rigFile: './assets/rig-starlit-abyss.png',
    blinkRoute: `${ASSET_PREFIX}/blink-starlit-abyss.png`,
    blinkFile: './assets/blink-starlit-abyss.png',
    blinkRect: [0.69345, 0.18783, 0.0744, 0.07275],
    mime: 'image/jpeg',
    tone: 'dark',
  },
  'azure-veranda': {
    id: 'azure-veranda',
    route: `${ASSET_PREFIX}/wallpaper-azure-veranda.jpg`,
    file: './assets/wallpaper-azure-veranda.jpg',
    previewRoute: `${ASSET_PREFIX}/preview-azure-veranda.jpg`,
    previewFile: './assets/preview-azure-veranda.jpg',
    rigRoute: `${ASSET_PREFIX}/rig-azure-veranda.png`,
    rigFile: './assets/rig-azure-veranda.png',
    blinkRoute: `${ASSET_PREFIX}/blink-azure-veranda.png`,
    blinkFile: './assets/blink-azure-veranda.png',
    blinkRect: [0.67188, 0.19709, 0.07738, 0.07143],
    mime: 'image/jpeg',
    tone: 'light',
  },
};

const STATIC_ASSETS = [
  {
    route: PRESET_WALLPAPERS['starlit-abyss'].route,
    file: PRESET_WALLPAPERS['starlit-abyss'].file,
    mime: 'image/jpeg',
  },
  {
    route: PRESET_WALLPAPERS['starlit-abyss'].videoRoute,
    file: PRESET_WALLPAPERS['starlit-abyss'].videoFile,
    mime: 'video/mp4',
  },
  {
    route: PRESET_WALLPAPERS['azure-veranda'].route,
    file: PRESET_WALLPAPERS['azure-veranda'].file,
    mime: 'image/jpeg',
  },
  {
    route: PRESET_WALLPAPERS['starlit-abyss'].previewRoute,
    file: PRESET_WALLPAPERS['starlit-abyss'].previewFile,
    mime: 'image/jpeg',
  },
  {
    route: PRESET_WALLPAPERS['azure-veranda'].previewRoute,
    file: PRESET_WALLPAPERS['azure-veranda'].previewFile,
    mime: 'image/jpeg',
  },
  {
    route: PRESET_WALLPAPERS['starlit-abyss'].rigRoute,
    file: PRESET_WALLPAPERS['starlit-abyss'].rigFile,
    mime: 'image/png',
  },
  {
    route: PRESET_WALLPAPERS['azure-veranda'].rigRoute,
    file: PRESET_WALLPAPERS['azure-veranda'].rigFile,
    mime: 'image/png',
  },
  {
    route: PRESET_WALLPAPERS['starlit-abyss'].blinkRoute,
    file: PRESET_WALLPAPERS['starlit-abyss'].blinkFile,
    mime: 'image/png',
  },
  {
    route: PRESET_WALLPAPERS['azure-veranda'].blinkRoute,
    file: PRESET_WALLPAPERS['azure-veranda'].blinkFile,
    mime: 'image/png',
  },
  {
    route: `${ASSET_PREFIX}/logo.svg`,
    file: './assets/logo.svg',
    mime: 'image/svg+xml; charset=utf-8',
  },
  {
    route: `${ASSET_PREFIX}/fonts/sunroom-cloud-round.ttf`,
    file: './assets/fonts/sunroom-cloud-round.ttf',
    mime: 'font/ttf',
  },
  {
    route: `${ASSET_PREFIX}/fonts/sunroom-cloud-supplement.woff2`,
    file: './assets/fonts/sunroom-cloud-supplement.woff2',
    mime: 'font/woff2',
  },
];

export const DEFAULT_STATE = Object.freeze({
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
});

const MIME_BY_EXT = new Map([
  ['.png', 'image/png'],
  ['.webp', 'image/webp'],
  ['.jpg', 'image/jpeg'],
  ['.jpeg', 'image/jpeg'],
  ['.mp4', 'video/mp4'],
  ['.webm', 'video/webm'],
]);

const CUSTOM_FILE_RE = /^custom-wallpaper\.(png|webp|jpg|mp4|webm)$/;
const ROUTE_REGISTRY = Symbol.for('dsh-abyssal-whale-theme.registered-routes');

/**
 * Resolves the persistent storage folder under `$DSH_HOME/abyssal-whale-theme`.
 * @returns {string}
 */
export function resolveDataDir() {
  const home = process.env.DSH_HOME && process.env.DSH_HOME.length > 0
    ? process.env.DSH_HOME
    : join(homedir(), '.dsh');
  return join(home, 'abyssal-whale-theme');
}

/**
 * Validates raw image/video magic bytes and rejects SVG/HTML/unknown payloads.
 * @param {Buffer} buf
 * @returns {{ ext: string, mime: string, kind: 'image' | 'video' } | null}
 */
export function detectMediaFormat(buf) {
  if (!Buffer.isBuffer(buf) || buf.length < 12) return null;

  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47 &&
    buf[4] === 0x0d && buf[5] === 0x0a && buf[6] === 0x1a && buf[7] === 0x0a
  ) {
    return { ext: 'png', mime: 'image/png', kind: 'image' };
  }

  // WebP: RIFF....WEBP
  if (
    buf.subarray(0, 4).toString('ascii') === 'RIFF' &&
    buf.subarray(8, 12).toString('ascii') === 'WEBP'
  ) {
    return { ext: 'webp', mime: 'image/webp', kind: 'image' };
  }

  // JPEG: FF D8 FF
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) {
    return { ext: 'jpg', mime: 'image/jpeg', kind: 'image' };
  }

  // MP4 / ISO BMFF: bytes 4..7 === 'ftyp'
  if (buf.subarray(4, 8).toString('ascii') === 'ftyp') {
    return { ext: 'mp4', mime: 'video/mp4', kind: 'video' };
  }

  // WebM / Matroska EBML header: 1A 45 DF A3
  if (buf[0] === 0x1a && buf[1] === 0x45 && buf[2] === 0xdf && buf[3] === 0xa3) {
    return { ext: 'webm', mime: 'video/webm', kind: 'video' };
  }

  return null;
}

function clampNum(value, min, max, fallback) {
  const n = Number(value);
  if (!Number.isFinite(n)) return fallback;
  return Math.min(max, Math.max(min, n));
}

function pickNearest(value, allowed, fallback) {
  const n = Number(value);
  if (!Number.isFinite(n)) return fallback;
  let best = allowed[0];
  let bestDiff = Math.abs(n - best);
  for (let i = 1; i < allowed.length; i++) {
    const diff = Math.abs(n - allowed[i]);
    if (diff < bestDiff) {
      best = allowed[i];
      bestDiff = diff;
    }
  }
  return best;
}

/**
 * Normalizes untrusted persisted or patched state into strict bounded fields.
 * @param {unknown} raw
 * @returns {object}
 */
export function sanitizeState(raw) {
  const src = raw && typeof raw === 'object' && !Array.isArray(raw) ? raw : {};
  const preset = VALID_PRESETS.includes(src.preset) ? src.preset : DEFAULT_STATE.preset;
  const customFile = typeof src.customFile === 'string' && CUSTOM_FILE_RE.test(src.customFile)
    ? src.customFile
    : '';
  const inferredKind = customFile
    ? (/\.(mp4|webm)$/i.test(customFile) ? 'video' : 'image')
    : '';
  const customKind = customFile
    ? (src.customKind === 'video' || src.customKind === 'image' ? src.customKind : inferredKind)
    : '';
  let wallpaperMode = VALID_WALLPAPER_MODES.includes(src.wallpaperMode)
    ? src.wallpaperMode
    : DEFAULT_STATE.wallpaperMode;
  if (wallpaperMode === 'custom' && !customFile) {
    wallpaperMode = 'auto';
  }
  const bgBlur = VALID_BLUR_STEPS.includes(Number(src.bgBlur))
    ? Number(src.bgBlur)
    : pickNearest(src.bgBlur, VALID_BLUR_STEPS, DEFAULT_STATE.bgBlur);
  const bgDim = Math.round(clampNum(src.bgDim, 0.25, 1, DEFAULT_STATE.bgDim) * 100) / 100;
  const glassOpacity = Math.round(clampNum(src.glassOpacity, 0.65, 1.15, DEFAULT_STATE.glassOpacity) * 100) / 100;
  const splashMode = VALID_SPLASH_MODES.includes(src.splashMode) ? src.splashMode : DEFAULT_STATE.splashMode;
  const wallpaperRender = VALID_WALLPAPER_RENDERS.includes(src.wallpaperRender)
    ? src.wallpaperRender
    : DEFAULT_STATE.wallpaperRender;
  const quickOrbCorner = VALID_ORB_CORNERS.includes(src.quickOrbCorner)
    ? src.quickOrbCorner
    : DEFAULT_STATE.quickOrbCorner;
  const lang = VALID_LANGS.includes(src.lang) ? src.lang : DEFAULT_STATE.lang;

  return {
    enabled: src.enabled !== false,
    preset,
    wallpaperMode,
    wallpaperRender,
    customFile,
    customKind,
    bgBlur,
    bgDim,
    glassOpacity,
    ambientMotion: src.ambientMotion !== false,
    parallax: src.parallax !== false,
    cursorSpecular: src.cursorSpecular !== false,
    sidebarArt: src.sidebarArt !== false,
    cloudFont: src.cloudFont !== false,
    quickOrb: src.quickOrb !== false,
    quickOrbCorner,
    splashMode,
    lang,
    rev: Math.max(1, Math.floor(clampNum(src.rev, 1, 1e9, DEFAULT_STATE.rev))),
  };
}

function stateFilePath(dataDir) {
  return join(dataDir, 'state.json');
}

export function readState(dataDir) {
  try {
    const parsed = JSON.parse(fs.readFileSync(stateFilePath(dataDir), 'utf8'));
    return sanitizeState(parsed);
  } catch {
    return { ...DEFAULT_STATE };
  }
}

export function writeStateAtomic(dataDir, nextState) {
  const clean = sanitizeState(nextState);
  fs.mkdirSync(dataDir, { recursive: true });
  const target = stateFilePath(dataDir);
  const tmp = `${target}.${process.pid}.${Date.now()}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(clean, null, 2), { encoding: 'utf8', mode: 0o600 });
  fs.renameSync(tmp, target);
  return clean;
}

function removeCustomWallpaperFiles(dataDir) {
  try {
    for (const entry of fs.readdirSync(dataDir)) {
      if (CUSTOM_FILE_RE.test(entry)) {
        fs.unlinkSync(join(dataDir, entry));
      }
    }
  } catch {
    // ignore missing directory
  }
}

/**
 * Resolves the active wallpaper file, MIME type, kind, and browser URL.
 */
export function resolveActiveWallpaper(dataDir, state) {
  if (state.wallpaperMode === 'off') {
    return {
      id: 'off',
      kind: 'off',
      url: '',
      previewUrl: '',
      isCustom: false,
      filePath: null,
      mime: '',
    };
  }

  if (state.wallpaperMode === 'custom' && state.customFile && CUSTOM_FILE_RE.test(state.customFile)) {
    const root = resolve(dataDir);
    const full = resolve(root, state.customFile);
    if (full.startsWith(`${root}/`) && fs.existsSync(full)) {
      const ext = extname(state.customFile).toLowerCase();
      const mime = MIME_BY_EXT.get(ext) || 'image/jpeg';
      const kind = mime.startsWith('video/') ? 'video' : 'image';
      return {
        id: 'custom',
        kind,
        url: `${API_PREFIX}/wallpaper?v=${state.rev}`,
        previewUrl: kind === 'image' ? `${API_PREFIX}/wallpaper?v=${state.rev}` : '',
        isCustom: true,
        filePath: full,
        mime,
      };
    }
  }

  const targetId = state.wallpaperMode === 'azure-veranda'
    ? 'azure-veranda'
    : state.wallpaperMode === 'starlit-abyss'
      ? 'starlit-abyss'
      : (state.preset === 'daylight' ? 'azure-veranda' : 'starlit-abyss');
  const entry = PRESET_WALLPAPERS[targetId];
  if (state.wallpaperRender !== 'static' && entry.videoRoute && entry.videoFile) {
    return {
      id: entry.id,
      kind: 'video',
      url: `${entry.videoRoute}?v=${state.rev}`,
      posterUrl: entry.route,
      previewUrl: entry.previewRoute,
      isCustom: false,
      filePath: new URL(entry.videoFile, import.meta.url),
      mime: 'video/mp4',
      live: null,
    };
  }
  return {
    id: entry.id,
    kind: 'image',
    url: `${entry.route}?v=${state.rev}`,
    posterUrl: '',
    previewUrl: entry.previewRoute,
    isCustom: false,
    filePath: new URL(entry.file, import.meta.url),
    mime: entry.mime,
    live: {
      rigUrl: `${entry.rigRoute}?v=${state.rev}`,
      blinkUrl: `${entry.blinkRoute}?v=${state.rev}`,
      blinkRect: entry.blinkRect,
      tone: entry.tone,
    },
  };
}

export function buildClientSnapshot(dataDir, state) {
  const active = resolveActiveWallpaper(dataDir, state);
  const customRoot = resolve(dataDir);
  const customFull = state.customFile && CUSTOM_FILE_RE.test(state.customFile)
    ? resolve(customRoot, state.customFile)
    : '';
  const hasCustom = Boolean(customFull && customFull.startsWith(`${customRoot}/`) && fs.existsSync(customFull));
  const effectiveState = {
    ...state,
    customFile: hasCustom ? state.customFile : '',
    customKind: hasCustom ? state.customKind : '',
    wallpaperMode: state.wallpaperMode === 'custom' && !hasCustom ? 'auto' : state.wallpaperMode,
  };

  return {
    ok: true,
    state: effectiveState,
    wallpaper: {
      id: active.id,
      kind: active.kind,
      url: active.url,
      posterUrl: active.posterUrl || '',
      previewUrl: active.previewUrl,
      isCustom: active.isCustom,
      mime: active.mime,
      live: active.live || null,
    },
    hasCustom,
    gallery: [
      {
        id: 'starlit-abyss',
        tone: 'dark',
        url: PRESET_WALLPAPERS['starlit-abyss'].route,
        videoUrl: PRESET_WALLPAPERS['starlit-abyss'].videoRoute || '',
        previewUrl: PRESET_WALLPAPERS['starlit-abyss'].previewRoute,
        live: {
          rigUrl: PRESET_WALLPAPERS['starlit-abyss'].rigRoute,
          blinkUrl: PRESET_WALLPAPERS['starlit-abyss'].blinkRoute,
          blinkRect: PRESET_WALLPAPERS['starlit-abyss'].blinkRect,
          tone: 'dark',
        },
      },
      {
        id: 'azure-veranda',
        tone: 'light',
        url: PRESET_WALLPAPERS['azure-veranda'].route,
        videoUrl: PRESET_WALLPAPERS['azure-veranda'].videoRoute || '',
        previewUrl: PRESET_WALLPAPERS['azure-veranda'].previewRoute,
        live: {
          rigUrl: PRESET_WALLPAPERS['azure-veranda'].rigRoute,
          blinkUrl: PRESET_WALLPAPERS['azure-veranda'].blinkRoute,
          blinkRect: PRESET_WALLPAPERS['azure-veranda'].blinkRect,
          tone: 'light',
        },
      },
    ],
    logoUrl: `${ASSET_PREFIX}/logo.svg`,
  };
}

function trustedAuthorities(ctx) {
  try {
    const startup = typeof ctx?.get === 'function' ? ctx.get('webStartup') : undefined;
    if (startup && Array.isArray(startup.trustedHosts)) return startup.trustedHosts;
    const runtime = typeof ctx?.get === 'function' ? ctx.get('webRuntime') : undefined;
    if (runtime && Array.isArray(runtime.trustedHosts)) return runtime.trustedHosts;
  } catch {
    // ignore missing runtime host service
  }
  return [];
}

function isLoopbackHostname(hostname) {
  if (hostname === 'localhost' || hostname === '[::1]') return true;
  const parts = hostname.split('.');
  return parts.length === 4 && parts[0] === '127' && parts.every((p) => /^\d{1,3}$/.test(p) && Number(p) <= 255);
}

function isTrustedApiRequest(req, trustedHosts) {
  const host = typeof req?.headers?.host === 'string' ? req.headers.host : '';
  if (!host) return false;
  let hostUrl;
  try {
    hostUrl = new URL(`http://${host}`);
  } catch {
    return false;
  }
  const hostTrusted = isLoopbackHostname(hostUrl.hostname) || trustedHosts.some((entry) => {
    try {
      const parsed = new URL(`http://${entry}`);
      return parsed.port ? parsed.host === hostUrl.host : parsed.hostname === hostUrl.hostname;
    } catch {
      return false;
    }
  });
  if (!hostTrusted) return false;
  if (req.headers['sec-fetch-site'] === 'cross-site') return false;
  const origin = req.headers.origin;
  if (origin === undefined) return true;
  try {
    return new URL(origin).host === hostUrl.host;
  } catch {
    return false;
  }
}

function writeJson(res, status, value) {
  res.writeHead(status, {
    'content-type': 'application/json; charset=utf-8',
    'cache-control': 'no-store',
  });
  res.end(JSON.stringify(value));
}

function readRawBody(req, maxBytes) {
  return new Promise((resolveBody) => {
    const chunks = [];
    let size = 0;
    let done = false;
    req.on('data', (chunk) => {
      if (done) return;
      size += chunk.length;
      if (size > maxBytes) {
        done = true;
        req.destroy();
        resolveBody('TOO_LARGE');
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      if (done) return;
      resolveBody(Buffer.concat(chunks));
    });
    req.on('error', () => {
      if (!done) resolveBody(null);
    });
  });
}

async function readJsonBody(req) {
  const buf = await readRawBody(req, MAX_JSON_BODY_BYTES);
  if (buf === 'TOO_LARGE' || buf === null) return buf;
  try {
    return JSON.parse(buf.toString('utf8'));
  } catch {
    return null;
  }
}

function parseRangeHeader(rangeHeader, totalSize) {
  if (typeof rangeHeader !== 'string' || !rangeHeader.startsWith('bytes=')) return null;
  const spec = rangeHeader.slice(6).split(',')[0].trim();
  const match = /^(\d*)-(\d*)$/.exec(spec);
  if (!match) return 'INVALID';
  const [, startStr, endStr] = match;
  if (!startStr && !endStr) return 'INVALID';
  let start = 0;
  let end = totalSize - 1;
  if (!startStr && endStr) {
    const suffix = Number(endStr);
    if (!Number.isFinite(suffix) || suffix <= 0) return 'INVALID';
    start = Math.max(0, totalSize - suffix);
  } else {
    start = Number(startStr);
    if (!Number.isFinite(start) || start < 0 || start >= totalSize) return 'INVALID';
    if (endStr) {
      end = Number(endStr);
      if (!Number.isFinite(end) || end < start) return 'INVALID';
      end = Math.min(end, totalSize - 1);
    }
  }
  return { start, end };
}

/**
 * Serves an image or video file with ETag, HEAD, Cache-Control, and HTTP Range (206) support.
 */
export function serveMediaFile(req, res, filePath, mime, options = {}) {
  const method = String((req && req.method) || 'GET').toUpperCase();
  if (method !== 'GET' && method !== 'HEAD') {
    res.writeHead(405, { allow: 'GET, HEAD' });
    res.end();
    return;
  }
  const cacheControl = options.cacheControl || 'public, max-age=31536000, immutable';
  const etagPrefix = options.etagPrefix || 'awt';

  try {
    const st = fs.statSync(filePath);
    if (!st.isFile()) {
      res.writeHead(404);
      res.end();
      return;
    }
    const etag = `"${etagPrefix}-${st.size.toString(16)}-${Math.floor(st.mtimeMs).toString(16)}"`;
    const baseHeaders = {
      'content-type': mime,
      'cache-control': cacheControl,
      'accept-ranges': 'bytes',
      'x-content-type-options': 'nosniff',
      etag,
    };

    const inm = req?.headers?.['if-none-match'];
    if (typeof inm === 'string' && inm.split(',').some((v) => v.trim().replace(/^W\//, '') === etag || v.trim() === '*')) {
      res.writeHead(304, baseHeaders);
      res.end();
      return;
    }

    const range = parseRangeHeader(req?.headers?.range, st.size);
    if (range === 'INVALID') {
      res.writeHead(416, {
        ...baseHeaders,
        'content-range': `bytes */${st.size}`,
      });
      res.end();
      return;
    }

    if (range) {
      const len = range.end - range.start + 1;
      const headers = {
        ...baseHeaders,
        'content-range': `bytes ${range.start}-${range.end}/${st.size}`,
        'content-length': String(len),
      };
      if (method === 'HEAD') {
        res.writeHead(206, headers);
        res.end();
        return;
      }
      res.writeHead(206, headers);
      const stream = fs.createReadStream(filePath, { start: range.start, end: range.end });
      stream.on('error', () => {
        try { res.destroy(); } catch {}
      });
      stream.pipe(res);
      return;
    }

    const headers = { ...baseHeaders, 'content-length': String(st.size) };
    if (method === 'HEAD') {
      res.writeHead(200, headers);
      res.end();
      return;
    }
    res.writeHead(200, headers);
    const stream = fs.createReadStream(filePath);
    stream.on('error', () => {
      try { res.destroy(); } catch {}
    });
    stream.pipe(res);
  } catch {
    try {
      res.writeHead(404);
      res.end();
    } catch {
      // ignore disconnected socket
    }
  }
}

function makeStaticAssetHandler(asset) {
  return (req, res) => {
    serveMediaFile(req, res, asset.filePath, asset.mime, { etagPrefix: 'awt-static' });
  };
}

function applyPatchToState(cur, patch) {
  const next = { ...cur };
  if (typeof patch.enabled === 'boolean') next.enabled = patch.enabled;
  if (typeof patch.preset === 'string' && VALID_PRESETS.includes(patch.preset)) {
    next.preset = patch.preset;
  }
  if (typeof patch.wallpaperMode === 'string' && VALID_WALLPAPER_MODES.includes(patch.wallpaperMode)) {
    next.wallpaperMode = patch.wallpaperMode;
  }
  if (typeof patch.wallpaperRender === 'string' && VALID_WALLPAPER_RENDERS.includes(patch.wallpaperRender)) {
    next.wallpaperRender = patch.wallpaperRender;
  }
  if (patch.bgBlur !== undefined) next.bgBlur = patch.bgBlur;
  if (patch.bgDim !== undefined) next.bgDim = patch.bgDim;
  if (patch.glassOpacity !== undefined) next.glassOpacity = patch.glassOpacity;
  for (const key of ['ambientMotion', 'parallax', 'cursorSpecular', 'sidebarArt', 'cloudFont', 'quickOrb']) {
    if (typeof patch[key] === 'boolean') next[key] = patch[key];
  }
  if (typeof patch.quickOrbCorner === 'string' && VALID_ORB_CORNERS.includes(patch.quickOrbCorner)) {
    next.quickOrbCorner = patch.quickOrbCorner;
  }
  if (typeof patch.splashMode === 'string' && VALID_SPLASH_MODES.includes(patch.splashMode)) {
    next.splashMode = patch.splashMode;
  }
  if (typeof patch.lang === 'string' && VALID_LANGS.includes(patch.lang)) {
    next.lang = patch.lang;
  }
  next.rev = cur.rev + 1;
  return next;
}

/**
 * Handles state sync, custom image/video wallpaper upload, Range streaming, and reset.
 */
export function createApiHandler(ctx, dataDir = resolveDataDir()) {
  return async (req, res) => {
    if (!isTrustedApiRequest(req, trustedAuthorities(ctx))) {
      writeJson(res, 403, { ok: false, error: 'forbidden' });
      return;
    }

    const reqUrl = new URL(String(req.url || '/'), 'http://localhost');
    const method = String(req.method || 'GET').toUpperCase();
    const pathname = reqUrl.pathname;

    if ((method === 'GET' || method === 'HEAD') && pathname === `${API_PREFIX}/state`) {
      const state = readState(dataDir);
      if (method === 'HEAD') {
        res.writeHead(200, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' });
        res.end();
        return;
      }
      writeJson(res, 200, buildClientSnapshot(dataDir, state));
      return;
    }

    if ((method === 'GET' || method === 'HEAD') && pathname === `${API_PREFIX}/wallpaper`) {
      const state = readState(dataDir);
      const active = resolveActiveWallpaper(dataDir, state);
      if (!active.filePath) {
        res.writeHead(404);
        res.end();
        return;
      }
      serveMediaFile(req, res, active.filePath, active.mime, {
        etagPrefix: active.isCustom ? 'awt-custom' : 'awt-preset',
        cacheControl: active.isCustom ? 'private, max-age=3600' : 'public, max-age=31536000, immutable',
      });
      return;
    }

    if (method !== 'POST') {
      writeJson(res, 405, { ok: false, error: 'method not allowed' });
      return;
    }

    const ct = String(req.headers['content-type'] || '').toLowerCase();

    if (pathname === `${API_PREFIX}/upload`) {
      let buf = null;
      if (ct.startsWith('application/octet-stream') || ct.startsWith('image/') || ct.startsWith('video/')) {
        const raw = await readRawBody(req, MAX_MEDIA_BYTES);
        if (raw === 'TOO_LARGE') {
          writeJson(res, 413, { ok: false, error: 'media file exceeds 64 MiB limit' });
          return;
        }
        buf = raw;
      } else if (ct.startsWith('application/json')) {
        const body = await readJsonBody(req);
        if (body === 'TOO_LARGE') {
          writeJson(res, 413, { ok: false, error: 'payload too large' });
          return;
        }
        if (!body || typeof body !== 'object' || typeof body.base64 !== 'string' || body.base64.length === 0) {
          writeJson(res, 400, { ok: false, error: 'missing media data' });
          return;
        }
        const cleanB64 = body.base64
          .replace(/^data:(?:image|video)\/[a-z0-9.+-]+;base64,/i, '')
          .replace(/\s+/g, '');
        buf = Buffer.from(cleanB64, 'base64');
      } else {
        writeJson(res, 415, { ok: false, error: 'unsupported content-type' });
        return;
      }

      if (!Buffer.isBuffer(buf) || buf.length === 0 || buf.length > MAX_MEDIA_BYTES) {
        writeJson(res, 413, { ok: false, error: 'media size must be between 1 byte and 64 MiB' });
        return;
      }
      const fmt = detectMediaFormat(buf);
      if (!fmt) {
        writeJson(res, 400, { ok: false, error: 'unsupported media format (PNG, WebP, JPEG, MP4, WebM only)' });
        return;
      }
      fs.mkdirSync(dataDir, { recursive: true });
      removeCustomWallpaperFiles(dataDir);
      const fileName = `custom-wallpaper.${fmt.ext}`;
      const dest = join(dataDir, fileName);
      const tmp = `${dest}.${process.pid}.${Date.now()}.tmp`;
      fs.writeFileSync(tmp, buf, { mode: 0o600 });
      fs.renameSync(tmp, dest);

      const cur = readState(dataDir);
      const saved = writeStateAtomic(dataDir, {
        ...cur,
        wallpaperMode: 'custom',
        customFile: fileName,
        customKind: fmt.kind,
        rev: cur.rev + 1,
      });
      writeJson(res, 200, buildClientSnapshot(dataDir, saved));
      return;
    }

    if (!ct.startsWith('application/json')) {
      writeJson(res, 415, { ok: false, error: 'content-type must be application/json' });
      return;
    }

    const body = await readJsonBody(req);
    if (body === 'TOO_LARGE') {
      writeJson(res, 413, { ok: false, error: 'payload too large' });
      return;
    }
    if (!body || typeof body !== 'object') {
      writeJson(res, 400, { ok: false, error: 'invalid JSON body' });
      return;
    }

    if (pathname === `${API_PREFIX}/state`) {
      const patch = body.patch && typeof body.patch === 'object' ? body.patch : body;
      const cur = readState(dataDir);
      const next = applyPatchToState(cur, patch);
      const saved = writeStateAtomic(dataDir, next);
      writeJson(res, 200, buildClientSnapshot(dataDir, saved));
      return;
    }

    if (pathname === `${API_PREFIX}/reset`) {
      const cur = readState(dataDir);
      const scope = body.scope === 'custom' ? 'custom' : 'all';
      removeCustomWallpaperFiles(dataDir);
      const next = scope === 'custom'
        ? { ...cur, wallpaperMode: 'auto', customFile: '', customKind: '', rev: cur.rev + 1 }
        : { ...DEFAULT_STATE, rev: cur.rev + 1 };
      const saved = writeStateAtomic(dataDir, next);
      writeJson(res, 200, buildClientSnapshot(dataDir, saved));
      return;
    }

    writeJson(res, 404, { ok: false, error: 'unknown route' });
  };
}

/** Register static theme assets and persistence API routes on DSH webServer. */
export function apply(ctx) {
  if (!ctx || typeof ctx.inject !== 'function') return;
  const dataDir = resolveDataDir();
  const bind = () => ctx.inject(['webServer'], (injected) => {
    let ws = null;
    try { ws = injected.get('webServer'); } catch { ws = null; }
    if (!ws || typeof ws.register !== 'function') return;
    const registered = globalThis[ROUTE_REGISTRY] || (globalThis[ROUTE_REGISTRY] = new Set());
    const disposers = [];

    for (const item of STATIC_ASSETS) {
      if (registered.has(item.route)) continue;
      try {
        const stop = ws.register({
          kind: 'exact',
          path: item.route,
          handler: makeStaticAssetHandler({
            filePath: new URL(item.file, import.meta.url),
            mime: item.mime,
          }),
        });
        registered.add(item.route);
        if (typeof stop === 'function') disposers.push({ path: item.route, stop });
      } catch {
        // skip duplicate registration across live reloads
      }
    }

    if (!registered.has(API_PREFIX)) {
      try {
        const stop = ws.register({
          kind: 'prefix',
          path: API_PREFIX,
          handler: createApiHandler(ctx, dataDir),
        });
        registered.add(API_PREFIX);
        if (typeof stop === 'function') disposers.push({ path: API_PREFIX, stop });
      } catch {
        // skip duplicate registration across live reloads
      }
    }

    return () => {
      for (const item of disposers) {
        registered.delete(item.path);
        try { item.stop(); } catch {}
      }
    };
  });
  if (typeof ctx.effect === 'function') ctx.effect(bind);
  else bind();
}
