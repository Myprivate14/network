/* Repository checks: run against the production build (dist/).
   `npm test` builds first (see package.json), then executes these tests. */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const dist = join(root, 'dist');
const BASE = '/network/'; // vite.config.js base

function walk(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = join(dir, e.name);
    return e.isDirectory() ? walk(p) : [p];
  });
}

test('build output exists', () => {
  assert.ok(existsSync(join(dist, 'index.html')), 'dist/index.html missing — run npm run build');
});

test('index.html keeps the strict Content-Security-Policy', () => {
  const html = readFileSync(join(dist, 'index.html'), 'utf8');
  assert.match(html, /Content-Security-Policy[^>]*default-src 'self'/);
  assert.match(html, /<meta name="referrer" content="strict-origin-when-cross-origin"/);
});

test('index.html is a single-module entry (no classic script tags)', () => {
  const html = readFileSync(join(dist, 'index.html'), 'utf8');
  const scripts = html.match(/<script\b[^>]*>/g) || [];
  assert.equal(scripts.length, 1, `expected 1 script tag, got: ${scripts.join(' | ')}`);
  assert.match(scripts[0], /type="module"/);
});

test('every local URL referenced by the built site exists on disk', () => {
  const html = readFileSync(join(dist, 'index.html'), 'utf8');
  const refs = [...html.matchAll(/(?:src|href)="([^"]+)"/g)].map((m) => m[1]);
  const missing = [];
  for (const ref of refs) {
    if (/^(https?:|mailto:|#|data:)/.test(ref)) continue;
    const rel = ref.startsWith(BASE) ? ref.slice(BASE.length) : ref.replace(/^\//, '');
    if (!existsSync(join(dist, rel))) missing.push(ref);
  }
  assert.deepEqual(missing, [], `missing files: ${missing.join(', ')}`);
});

test('all image paths embedded in the JavaScript exist in the build', () => {
  const jsFiles = walk(join(dist, 'assets')).filter((f) => f.endsWith('.js'));
  assert.ok(jsFiles.length > 0, 'no built JS found');
  const missing = [];
  for (const file of jsFiles) {
    const src = readFileSync(file, 'utf8');
    for (const m of src.matchAll(/[\x27"](assets\/[A-Za-z0-9_./-]+)[\x27"]/g)) {
      if (!existsSync(join(dist, m[1]))) missing.push(`${m[1]} (from ${file})`);
    }
  }
  assert.deepEqual(missing, [], `missing assets: ${missing.join(', ')}`);
});

test('no third-party CDNs, fonts or analytics anywhere in the build', () => {
  const forbidden = [
    'cdn.', 'unpkg.com', 'jsdelivr', 'cdnjs', 'fonts.googleapis',
    'fonts.gstatic', 'google-analytics', 'googletagmanager', 'doubleclick',
  ];
  const files = walk(dist).filter((f) => /\.(js|css|html)$/.test(f));
  const hits = [];
  for (const file of files) {
    const src = readFileSync(file, 'utf8');
    for (const token of forbidden) if (src.includes(token)) hits.push(`${token} in ${file}`);
  }
  assert.deepEqual(hits, [], hits.join('\n'));
});

test('no personal documents in the build (privacy)', () => {
  const files = walk(dist);
  assert.equal(files.filter((f) => f.endsWith('.pdf')).length, 0, 'PDF found in dist');
  const all = files.map((f) => readFileSync(f, 'utf8')).join('\n');
  assert.ok(!all.includes('certificates/originals'), 'certificate paths leaked into build');
  assert.ok(!all.includes('Sanjay_Network_Engineer.pdf'), 'resume filename leaked into build');
});

test('15 credential records, each pointing at Google Drive', () => {
  const src = readFileSync(join(root, 'src/js/certifications.js'), 'utf8');
  assert.equal((src.match(/\bdrive:/g) || []).length, 15);
  assert.equal((src.match(/\bfile:/g) || []).length, 0, 'local file paths must not remain');
});

// Optional: smoke-check the deployed site when VITE_SITE_URL is provided.
if (process.env.VITE_SITE_URL) {
  test('live site responds with the CSP', async () => {
    const res = await fetch(process.env.VITE_SITE_URL);
    assert.equal(res.status, 200);
    const html = await res.text();
    assert.match(html, /default-src 'self'/);
  });
}
