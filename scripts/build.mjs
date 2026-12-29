import fs from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)));
const SRC_DIR = join(ROOT, 'src', 'client');
const OUT_FILE = join(ROOT, 'client.js');

const PARTS = [
  'i18n.js',
  'theme-css.js',
  'live-wallpaper.js',
  'wallpaper.js',
  'sidebar-art.js',
  'splash.js',
  'quick-orb.js',
  'settings.js',
  'index.js',
];

const chunks = PARTS.map((name) => {
  const full = join(SRC_DIR, name);
  const src = fs.readFileSync(full, 'utf8').trimEnd();
  const indented = src
    .split('\n')
    .map((line) => (line.length > 0 ? `    ${line}` : ''))
    .join('\n');
  return `    // --- ${name} ---\n${indented}`;
});

const output = [
  "window.__ModuleLoader__.load({",
  "  id: 'dsh-abyssal-whale-theme',",
  "  factory(require) {",
  "    'use strict';",
  "",
  chunks.join('\n\n'),
  "  },",
  "});",
  "",
].join('\n');

fs.writeFileSync(OUT_FILE, output, 'utf8');
console.log(`Built ${OUT_FILE} (${Buffer.byteLength(output, 'utf8')} bytes) from ${PARTS.length} modules.`);
