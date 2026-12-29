import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import test from 'node:test';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import {
  API_PREFIX,
  ASSET_PREFIX,
  apply,
  createApiHandler,
  DEFAULT_STATE,
  detectMediaFormat,
  sanitizeState,
} from '../index.js';

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)));

const TINY_PNG = Buffer.from(
  '89504e470d0a1a0a0000000d49484452000000010000000108060000001f15c4890000000a49444154789c63000100000500010d0a2db40000000049454e44ae426082',
  'hex',
);
const TINY_WEBP = Buffer.concat([Buffer.from('RIFF\x24\x00\x00\x00WEBPVP8 '), Buffer.alloc(16)]);
const TINY_JPEG = Buffer.concat([Buffer.from([0xff, 0xd8, 0xff, 0xe0]), Buffer.alloc(20)]);
const TINY_MP4 = Buffer.concat([
  Buffer.from([0x00, 0x00, 0x00, 0x18]),
  Buffer.from('ftypisom'),
  Buffer.from('0123456789ABCDEF'),
]);
const TINY_WEBM = Buffer.concat([Buffer.from([0x1a, 0x45, 0xdf, 0xa3]), Buffer.alloc(20)]);

test('detectMediaFormat accepts raster images and MP4/WebM, rejects SVG/HTML/short buffers', () => {
  assert.deepEqual(detectMediaFormat(TINY_PNG), { ext: 'png', mime: 'image/png', kind: 'image' });
  assert.deepEqual(detectMediaFormat(TINY_WEBP), { ext: 'webp', mime: 'image/webp', kind: 'image' });
  assert.deepEqual(detectMediaFormat(TINY_JPEG), { ext: 'jpg', mime: 'image/jpeg', kind: 'image' });
  assert.deepEqual(detectMediaFormat(TINY_MP4), { ext: 'mp4', mime: 'video/mp4', kind: 'video' });
  assert.deepEqual(detectMediaFormat(TINY_WEBM), { ext: 'webm', mime: 'video/webm', kind: 'video' });
  assert.equal(detectMediaFormat(Buffer.from('<svg xmlns="http://www.w3.org/2000/svg"></svg>')), null);
  assert.equal(detectMediaFormat(Buffer.from('<html><body>nope</body></html>')), null);
  assert.equal(detectMediaFormat(Buffer.from('tiny')), null);
});

test('sanitizeState validates enums, clamps numbers, and blocks path traversal', () => {
  const cleaned = sanitizeState({
    enabled: false,
    preset: 'bogus',
    wallpaperMode: 'custom',
    wallpaperRender: 'gif',
    customFile: '../etc/passwd',
    bgBlur: 13,
    bgDim: 99,
    glassOpacity: 0.1,
    parallax: 'nope',
    splashMode: 'invalid',
    quickOrbCorner: 'center',
    lang: 'fr',
    rev: -5,
  });
  assert.equal(cleaned.enabled, false);
  assert.equal(cleaned.preset, 'crystal');
  assert.equal(cleaned.wallpaperRender, 'live');
  assert.equal(cleaned.parallax, true);
  assert.equal(cleaned.customFile, '');
  assert.equal(cleaned.wallpaperMode, 'auto');
  assert.equal(cleaned.bgBlur, 14);
  assert.equal(cleaned.bgDim, 1);
  assert.equal(cleaned.glassOpacity, 0.65);
  assert.equal(cleaned.splashMode, 'full');
  assert.equal(cleaned.quickOrbCorner, 'composer');
  assert.equal(cleaned.lang, 'auto');
  assert.equal(cleaned.rev, 1);
  assert.equal(cleaned.cloudFont, true);
  assert.equal(sanitizeState({ cloudFont: false }).cloudFont, false);

  const svgCustom = sanitizeState({
    wallpaperMode: 'custom',
    customFile: 'custom-wallpaper.svg',
  });
  assert.equal(svgCustom.customFile, '');
  assert.equal(svgCustom.wallpaperMode, 'auto');
});

test('API handler handles state updates, JSON/binary upload, Range (206), reset, and security fences', async () => {
  const dataDir = fs.mkdtempSync(join(tmpdir(), 'dsh-awt-test-'));
  const handler = createApiHandler({ get: () => null }, dataDir);
  const server = http.createServer((req, res) => handler(req, res));
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address();
  const baseUrl = `http://127.0.0.1:${port}${API_PREFIX}`;

  try {
    // 1. Default state serves built-in seamless-loop Veo MP4 for starlit-abyss
    const initRes = await fetch(`${baseUrl}/state`);
    assert.equal(initRes.status, 200);
    const initJson = await initRes.json();
    assert.equal(initJson.state.preset, DEFAULT_STATE.preset);
    assert.equal(initJson.state.wallpaperRender, 'live');
    assert.equal(initJson.state.parallax, true);
    assert.equal(initJson.wallpaper.id, 'starlit-abyss');
    assert.equal(initJson.wallpaper.kind, 'video');
    assert.match(initJson.wallpaper.url, /wallpaper-starlit-abyss\.mp4/);
    assert.match(initJson.wallpaper.posterUrl, /wallpaper-starlit-abyss\.jpg/);
    assert.equal(initJson.hasCustom, false);
    assert.equal(initJson.gallery.length, 2);
    assert.match(initJson.gallery[0].videoUrl, /wallpaper-starlit-abyss\.mp4/);
    for (const f of ['wallpaper-starlit-abyss.mp4', 'rig-starlit-abyss.png', 'blink-starlit-abyss.png', 'rig-azure-veranda.png', 'blink-azure-veranda.png']) {
      assert.ok(fs.existsSync(join(ROOT, 'assets', f)), `missing asset ${f}`);
    }

    // 1b. Built-in MP4 supports HTTP Range 206 streaming via /wallpaper
    const builtinRange = await fetch(`${baseUrl}/wallpaper`, { headers: { Range: 'bytes=0-15' } });
    assert.equal(builtinRange.status, 206);
    assert.equal(builtinRange.headers.get('content-type'), 'video/mp4');
    assert.equal((await builtinRange.arrayBuffer()).byteLength, 16);

    // 1c. Switching starlit-abyss to static switches back to JPG image
    const staticRes = await fetch(`${baseUrl}/state`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ patch: { preset: 'crystal', wallpaperRender: 'static' } }),
    });
    assert.equal(staticRes.status, 200);
    const staticJson = await staticRes.json();
    assert.equal(staticJson.wallpaper.kind, 'image');
    assert.match(staticJson.wallpaper.url, /wallpaper-starlit-abyss\.jpg/);
    assert.ok(staticJson.wallpaper.live);

    // 1d. Daylight in live mode uses azure-veranda WebGL2 live rig metadata
    const lightLiveRes = await fetch(`${baseUrl}/state`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ patch: { preset: 'daylight', wallpaperRender: 'live' } }),
    });
    assert.equal(lightLiveRes.status, 200);
    const lightLiveJson = await lightLiveRes.json();
    assert.equal(lightLiveJson.wallpaper.id, 'azure-veranda');
    assert.equal(lightLiveJson.wallpaper.kind, 'image');
    assert.match(lightLiveJson.wallpaper.live.rigUrl, /rig-azure-veranda\.png/);
    assert.match(lightLiveJson.wallpaper.live.blinkUrl, /blink-azure-veranda\.png/);

    // 2. Security fence blocks cross-site and cross-origin
    const xsite = await fetch(`${baseUrl}/state`, { headers: { 'sec-fetch-site': 'cross-site' } });
    assert.equal(xsite.status, 403);
    const xorig = await fetch(`${baseUrl}/state`, { headers: { origin: 'https://evil.example' } });
    assert.equal(xorig.status, 403);

    // 3. Patch state to daylight auto-selects azure-veranda
    const patchRes = await fetch(`${baseUrl}/state`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        patch: { preset: 'daylight', wallpaperRender: 'static', parallax: false, bgBlur: 6, bgDim: 0.88, splashMode: 'fast', lang: 'en', sidebarArt: false, cloudFont: false },
      }),
    });
    assert.equal(patchRes.status, 200);
    const patchJson = await patchRes.json();
    assert.equal(patchJson.state.preset, 'daylight');
    assert.equal(patchJson.state.wallpaperRender, 'static');
    assert.equal(patchJson.state.parallax, false);
    assert.equal(patchJson.state.bgBlur, 6);
    assert.equal(patchJson.state.bgDim, 0.88);
    assert.equal(patchJson.state.splashMode, 'fast');
    assert.equal(patchJson.state.lang, 'en');
    assert.equal(patchJson.state.sidebarArt, false);
    assert.equal(patchJson.state.cloudFont, false);
    assert.equal(patchJson.wallpaper.id, 'azure-veranda');
    assert.ok(patchJson.state.rev > initJson.state.rev);

    // 4. Reject SVG upload
    const badUp = await fetch(`${baseUrl}/upload`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ base64: Buffer.from('<svg xmlns="http://www.w3.org/2000/svg"></svg>').toString('base64') }),
    });
    assert.equal(badUp.status, 400);

    // 5. JSON base64 PNG upload
    const pngUp = await fetch(`${baseUrl}/upload`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ base64: `data:image/png;base64,${TINY_PNG.toString('base64')}` }),
    });
    assert.equal(pngUp.status, 200);
    const pngJson = await pngUp.json();
    assert.equal(pngJson.hasCustom, true);
    assert.equal(pngJson.state.customFile, 'custom-wallpaper.png');
    assert.equal(pngJson.state.customKind, 'image');
    assert.equal(pngJson.wallpaper.kind, 'image');

    // 6. Binary MP4 upload + HTTP Range 206 streaming verification
    const mp4Up = await fetch(`${baseUrl}/upload`, {
      method: 'POST',
      headers: { 'content-type': 'application/octet-stream' },
      body: TINY_MP4,
    });
    assert.equal(mp4Up.status, 200);
    const mp4Json = await mp4Up.json();
    assert.equal(mp4Json.state.customFile, 'custom-wallpaper.mp4');
    assert.equal(mp4Json.state.customKind, 'video');
    assert.equal(mp4Json.wallpaper.kind, 'video');

    const fullWp = await fetch(`${baseUrl}/wallpaper`);
    assert.equal(fullWp.status, 200);
    assert.equal(fullWp.headers.get('content-type'), 'video/mp4');
    assert.equal(fullWp.headers.get('accept-ranges'), 'bytes');
    const fullBytes = Buffer.from(await fullWp.arrayBuffer());
    assert.deepEqual(fullBytes, TINY_MP4);

    const rangeWp = await fetch(`${baseUrl}/wallpaper`, { headers: { Range: 'bytes=0-7' } });
    assert.equal(rangeWp.status, 206);
    assert.equal(rangeWp.headers.get('content-range'), `bytes 0-7/${TINY_MP4.length}`);
    const slice = Buffer.from(await rangeWp.arrayBuffer());
    assert.deepEqual(slice, TINY_MP4.subarray(0, 8));

    // 7. Reset custom wallpaper keeps preset settings
    const resetCustom = await fetch(`${baseUrl}/reset`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ scope: 'custom' }),
    });
    assert.equal(resetCustom.status, 200);
    const rcJson = await resetCustom.json();
    assert.equal(rcJson.hasCustom, false);
    assert.equal(rcJson.state.preset, 'daylight');
    assert.equal(rcJson.state.wallpaperMode, 'auto');

    // 8. Reset all restores defaults
    const resetAll = await fetch(`${baseUrl}/reset`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ scope: 'all' }),
    });
    assert.equal(resetAll.status, 200);
    const raJson = await resetAll.json();
    assert.equal(raJson.state.preset, 'crystal');
    assert.equal(raJson.state.bgBlur, 0);
    assert.equal(raJson.state.sidebarArt, true);
    assert.equal(raJson.state.cloudFont, true);
  } finally {
    server.close();
    fs.rmSync(dataDir, { recursive: true, force: true });
  }
});

test('client.js registers module, mounts style/bg/orb/settings slots, and disposes cleanly', async () => {
  const clientSrc = fs.readFileSync(join(ROOT, 'client.js'), 'utf8');

  class MockEl {
    constructor(tag) {
      this.tagName = String(tag).toUpperCase();
      this.id = '';
      this.className = '';
      this.textContent = '';
      this.innerHTML = '';
      this.hidden = false;
      this.attrs = new Map();
      this.children = [];
      this.parentNode = null;
      this.isConnected = true;
      this.style = {
        map: new Map(),
        setProperty(k, v) { this.map.set(k, v); },
        getPropertyValue(k) { return this.map.get(k) || ''; },
        removeProperty(k) { this.map.delete(k); },
      };
      this.classList = {
        set: new Set(),
        add: (...cls) => cls.forEach((c) => this.classList.set.add(c)),
        remove: (...cls) => cls.forEach((c) => this.classList.set.delete(c)),
        toggle: (c, force) => {
          const next = force !== undefined ? Boolean(force) : !this.classList.set.has(c);
          if (next) this.classList.set.add(c); else this.classList.set.delete(c);
          return next;
        },
        contains: (c) => this.classList.set.has(c),
      };
    }
    setAttribute(k, v) {
      this.attrs.set(k, String(v));
      if (k === 'id') this.id = String(v);
      if (k === 'class') this.className = String(v);
    }
    getAttribute(k) { return this.attrs.has(k) ? this.attrs.get(k) : null; }
    removeAttribute(k) { this.attrs.delete(k); }
    addEventListener() {}
    removeEventListener() {}
    appendChild(child) {
      if (child.parentNode) child.remove();
      child.parentNode = this;
      this.children.push(child);
      return child;
    }
    append(...nodes) { nodes.forEach((n) => this.appendChild(n)); }
    prepend(child) {
      if (child.parentNode) child.remove();
      child.parentNode = this;
      this.children.unshift(child);
      return child;
    }
    insertBefore(child, ref) {
      if (child.parentNode) child.remove();
      const idx = this.children.indexOf(ref);
      child.parentNode = this;
      if (idx >= 0) this.children.splice(idx, 0, child);
      else this.children.push(child);
      return child;
    }
    remove() {
      if (this.parentNode) {
        const idx = this.parentNode.children.indexOf(this);
        if (idx >= 0) this.parentNode.children.splice(idx, 1);
        this.parentNode = null;
      }
      this.isConnected = false;
    }
    getBoundingClientRect() { return { left: 0, top: 0, right: 260, bottom: 720, width: 260, height: 720 }; }
    querySelector(sel) {
      if (sel.startsWith('#')) return findById(this, sel.slice(1));
      if (sel.startsWith('.')) return findByClass(this, sel.slice(1));
      if (sel.startsWith('[') && sel.endsWith(']')) {
        const inner = sel.slice(1, -1);
        return findByAttr(this, inner);
      }
      return null;
    }
    querySelectorAll(sel) {
      const out = [];
      const walk = (node) => {
        for (const c of node.children) {
          if (sel === 'video' && c.tagName === 'VIDEO') out.push(c);
          if (sel === '[data-awt-sat]' && c.attrs.has('data-awt-sat')) out.push(c);
          walk(c);
        }
      };
      walk(this);
      return out;
    }
    getContext() { return null; }
    contains(target) {
      if (target === this) return true;
      return this.children.some((c) => c.contains(target));
    }
  }

  function findById(node, id) {
    if (node.id === id) return node;
    for (const c of node.children) {
      const hit = findById(c, id);
      if (hit) return hit;
    }
    return null;
  }
  function findByClass(node, cls) {
    if (String(node.className || '').split(/\s+/).includes(cls)) return node;
    for (const c of node.children) {
      const hit = findByClass(c, cls);
      if (hit) return hit;
    }
    return null;
  }
  function findByAttr(node, attr) {
    if (node.attrs.has(attr)) return node;
    for (const c of node.children) {
      const hit = findByAttr(c, attr);
      if (hit) return hit;
    }
    return null;
  }

  const html = new MockEl('html');
  html.lang = 'zh-CN';
  const head = new MockEl('head');
  const body = new MockEl('body');
  html.append(head, body);

  const mockDoc = {
    documentElement: html,
    head,
    body,
    hidden: false,
    baseURI: 'http://localhost/',
    createElement: (tag) => new MockEl(tag),
    getElementById: (id) => findById(html, id),
    querySelector: () => null,
    querySelectorAll: () => [],
    addEventListener() {},
    removeEventListener() {},
  };

  let loaded = null;
  const slotsRegistered = [];
  const cleanups = [];
  const mockCtx = {
    inject(deps, fn) {
      fn({
        get: (name) => name === 'slots' ? {
          inject: (_slotName, reg) => reg(),
          register: (meta) => {
            slotsRegistered.push(`${meta.name}:${meta.id || meta.key}`);
            return () => {};
          },
        } : null,
      });
    },
    effect(fn) {
      const stop = fn();
      if (typeof stop === 'function') cleanups.push(stop);
    },
  };

  const sandbox = {
    window: {
      __ModuleLoader__: { load: (def) => { loaded = def; } },
      innerWidth: 1440,
      innerHeight: 900,
      devicePixelRatio: 2,
      addEventListener() {},
      removeEventListener() {},
      matchMedia: () => ({ matches: false }),
    },
    document: mockDoc,
    navigator: { language: 'zh-CN' },
    localStorage: { getItem: () => null, setItem() {} },
    sessionStorage: { getItem: () => '1', setItem() {} },
    URL,
    MutationObserver: class { observe() {} disconnect() {} },
    ResizeObserver: class { observe() {} unobserve() {} disconnect() {} },
    requestAnimationFrame: () => 0,
    cancelAnimationFrame() {},
    setTimeout,
    clearTimeout,
    fetch: async () => ({ ok: false, status: 404, json: async () => null }),
    performance: { now: () => 0 },
  };
  vm.runInNewContext(clientSrc, sandbox);

  assert.equal(loaded.id, 'dsh-abyssal-whale-theme');
  const mod = loaded.factory((name) => (name === 'react' ? { createElement: () => ({}), useState: (x) => [x, () => {}], useEffect() {} } : null));
  mod.apply(mockCtx);

  assert.ok(mockDoc.getElementById('dsh-awt-theme-style'));
  assert.ok(mockDoc.getElementById('dsh-awt-bg-layer'));
  assert.ok(mockDoc.getElementById('dsh-awt-orb-root'));
  assert.ok(mockDoc.getElementById('dsh-awt-settings-style'));
    assert.equal(html.getAttribute('data-awt-enabled'), '1');
    assert.equal(html.getAttribute('data-awt-preset'), 'crystal');
    assert.equal(html.getAttribute('data-awt-font'), '1');
    const themeStyle = mockDoc.getElementById('dsh-awt-theme-style');
    assert.match(themeStyle.textContent, /@font-face\s*\{/);
    assert.match(themeStyle.textContent, /font-family:\s*"AWT CloudRound"/);
    assert.match(themeStyle.textContent, /font-family:\s*"AWT CloudCompanion"/);
    assert.match(themeStyle.textContent, /\/dsh-abyssal-whale-theme\/assets\/fonts\/sunroom-cloud-round\.ttf/);
    assert.match(themeStyle.textContent, /\/dsh-abyssal-whale-theme\/assets\/fonts\/sunroom-cloud-supplement\.woff2/);
    assert.match(themeStyle.textContent, /html\[data-awt-enabled="1"\]\[data-awt-font="1"\] body/);
  assert.deepEqual(slotsRegistered.sort(), [
    'plugins.bundle.config:dsh-abyssal-whale-theme',
    'settings.section.icon:abyssal-whale-theme',
    'settings.section:abyssal-whale-theme',
  ]);

  // Verify clean disposal
  for (const stop of cleanups) stop();
  assert.equal(mockDoc.getElementById('dsh-awt-theme-style'), null);
  assert.equal(mockDoc.getElementById('dsh-awt-bg-layer'), null);
  assert.equal(mockDoc.getElementById('dsh-awt-orb-root'), null);
  assert.equal(mockDoc.getElementById('dsh-awt-settings-style'), null);
  assert.equal(html.getAttribute('data-awt-enabled'), null);
  assert.equal(html.getAttribute('data-awt-preset'), null);
  assert.equal(html.getAttribute('data-awt-font'), null);
});

test('Sunroom webfonts are bundled, licensed, and served by the static asset routes', async () => {
  const ttfPath = join(ROOT, 'assets', 'fonts', 'sunroom-cloud-round.ttf');
  const woffPath = join(ROOT, 'assets', 'fonts', 'sunroom-cloud-supplement.woff2');
  const ttf = fs.readFileSync(ttfPath);
  const woff = fs.readFileSync(woffPath);
  // TrueType sfnt version 1.0 and WOFF2 signature, plus exact bytes/fixture sizes
  assert.equal(ttf.subarray(0, 4).toString('hex'), '00010000');
  assert.equal(woff.subarray(0, 4).toString('ascii'), 'wOF2');
  assert.equal(ttf.length, 113208);
  assert.equal(woff.length, 1243880);
  for (const f of ['LICENSE-sunroom.txt', 'cloud-supplement-ofl.txt', 'NOTICE.md']) {
    assert.ok(fs.existsSync(join(ROOT, 'assets', 'fonts', f)), `missing font notice ${f}`);
  }

  const routes = new Map();
  const mockHostCtx = {
    inject(_deps, fn) {
      fn({
        get: (name) => name === 'webServer' ? {
          register: ({ path, handler }) => { routes.set(path, handler); return () => {}; },
        } : null,
      });
    },
    effect(fn) { fn(); },
  };
  apply(mockHostCtx);
  const roundRoute = `${ASSET_PREFIX}/fonts/sunroom-cloud-round.ttf`;
  const supplementRoute = `${ASSET_PREFIX}/fonts/sunroom-cloud-supplement.woff2`;
  assert.ok(routes.has(roundRoute), 'round font route not registered');
  assert.ok(routes.has(supplementRoute), 'supplement font route not registered');

  const server = http.createServer((req, res) => {
    const pathname = new URL(req.url, 'http://localhost').pathname;
    const handler = routes.get(pathname);
    if (!handler) { res.statusCode = 404; res.end(); return; }
    handler(req, res);
  });
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  const baseUrl = `http://127.0.0.1:${server.address().port}`;
  try {
    const roundRes = await fetch(baseUrl + roundRoute);
    assert.equal(roundRes.status, 200);
    assert.equal(roundRes.headers.get('content-type'), 'font/ttf');
    assert.deepEqual(Buffer.from(await roundRes.arrayBuffer()), ttf);

    const supplementRes = await fetch(baseUrl + supplementRoute, { headers: { range: 'bytes=0-3' } });
    assert.equal(supplementRes.status, 206);
    assert.equal(supplementRes.headers.get('content-type'), 'font/woff2');
    assert.equal(Buffer.from(await supplementRes.arrayBuffer()).toString('ascii'), 'wOF2');
    assert.equal(supplementRes.headers.get('accept-ranges'), 'bytes');
  } finally {
    server.close();
  }
});
