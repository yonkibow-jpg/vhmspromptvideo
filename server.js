#!/usr/bin/env node
'use strict';
/* Cinematic Prompt Engine — server lokal (tanpa library tambahan, Node 18+).
   - Menyajikan aplikasi di http://127.0.0.1:PORT
   - Menyimpan API key di data/config.json (izin 600), tidak pernah dikirim ke browser
   - Meneruskan permintaan analisis ke penyedia AI (OpenAI-compatible, mis. Qwen)
   - Menyimpan proyek di folder data/db */
const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const PORT = parseInt(process.env.PORT || '8787', 10);
const HOST = process.env.HOST || '127.0.0.1';
const TOKEN = process.env.ACCESS_TOKEN || '';
const ROOT = __dirname;
const PUB = path.join(ROOT, 'public');
const DATA = process.env.DATA_DIR || path.join(ROOT, 'data');
const DB = path.join(DATA, 'db');
const CFG = path.join(DATA, 'config.json');
const MAX_BODY = 60 * 1024 * 1024;
const isLoop = h => h === '127.0.0.1' || h === 'localhost' || h === '::1';

if (!isLoop(HOST) && !TOKEN) {
  console.error('HOST bukan localhost, jadi ACCESS_TOKEN wajib diisi (minimal 12 karakter), supaya key kamu tidak terbuka untuk orang lain di jaringan.\nContoh: HOST=0.0.0.0 ACCESS_TOKEN=rahasia-panjang node server.js');
  process.exit(1);
}
if (TOKEN && TOKEN.length < 12) { console.error('ACCESS_TOKEN minimal 12 karakter.'); process.exit(1); }
fs.mkdirSync(DB, { recursive: true, mode: 0o700 });

/* ---------- config ---------- */
const DEFAULTS = {
  active: 'qwen',
  providers: {
    qwen: { name: 'Qwen (Alibaba Model Studio)', key: '', model: 'qwen4-max', baseUrl: 'https://dashscope-intl.aliyuncs.com/compatible-mode/v1', maxImages: 8 },
    custom: { name: 'Lainnya (OpenAI-compatible)', key: '', model: '', baseUrl: '', maxImages: 8 }
  }
};
function loadCfg() {
  let c = {};
  try { c = JSON.parse(fs.readFileSync(CFG, 'utf8')); } catch (e) { }
  const out = { active: c.active || DEFAULTS.active, providers: {} };
  Object.keys(DEFAULTS.providers).forEach(id => { out.providers[id] = Object.assign({}, DEFAULTS.providers[id], (c.providers || {})[id] || {}); });
  return out;
}
function saveCfg(c) {
  const tmp = CFG + '.tmp';
  fs.writeFileSync(tmp, JSON.stringify(c, null, 2), { mode: 0o600 });
  fs.renameSync(tmp, CFG);
  try { fs.chmodSync(CFG, 0o600); } catch (e) { }
}
function publicCfg(c) {
  return {
    active: c.active,
    providers: Object.keys(c.providers).map(id => { const p = c.providers[id]; return { id, name: p.name, hasKey: !!p.key, model: p.model, baseUrl: p.baseUrl, maxImages: p.maxImages }; })
  };
}
function validBase(u) { return /^https:\/\/[^\s]+$/.test(u) || /^http:\/\/(127\.0\.0\.1|localhost)(:\d+)?(\/|$)/.test(u); }

/* ---------- provider call ---------- */
class ApiErr extends Error { constructor(code, message) { super(message); this.code = code; } }
function extractJson(text) {
  let t = String(text).trim().replace(/^```(?:json)?\s*/, '').replace(/\s*```$/, '');
  const a = t.indexOf('{'), b = t.lastIndexOf('}');
  if (a < 0 || b <= a) throw new ApiErr('invalid_json', 'Balasan AI tidak berisi JSON.');
  try { return JSON.parse(t.slice(a, b + 1)); } catch (e) { throw new ApiErr('invalid_json', 'JSON dari AI rusak.'); }
}
async function callProvider(p, prompt, images) {
  if (!p.key) throw new ApiErr('not_granted', 'Belum ada API key untuk ' + p.name + '.');
  if (!p.model) throw new ApiErr('upstream_error', 'Nama model belum diisi.');
  if (!validBase(p.baseUrl || '')) throw new ApiErr('upstream_error', 'Alamat server harus diawali https://');
  const content = [{ type: 'text', text: prompt }];
  (images || []).forEach(u => content.push({ type: 'image_url', image_url: { url: u } }));
  let res;
  try {
    res = await fetch(p.baseUrl.replace(/\/+$/, '') + '/chat/completions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + p.key },
      body: JSON.stringify({ model: p.model, messages: [{ role: 'user', content }], temperature: 0.2, max_tokens: 8000 }),
      signal: AbortSignal.timeout(300000)
    });
  } catch (e) {
    const m = String(e && e.message || e).split(p.key).join('***');
    throw new ApiErr('upstream_error', 'Tidak bisa menghubungi ' + p.name + ': ' + m);
  }
  const raw = await res.text();
  if (!res.ok) {
    const detail = raw.slice(0, 300).split(p.key).join('***');
    if (res.status === 401 || res.status === 403) throw new ApiErr('not_granted', p.name + ' menolak key (HTTP ' + res.status + '). ' + detail);
    if (res.status === 429) throw new ApiErr('rate_limited', p.name + ': batas pemakaian tercapai. ' + detail);
    if (res.status === 400 && /image/i.test(detail)) throw new ApiErr('image_rejected', p.name + ' menolak gambar. ' + detail);
    throw new ApiErr('upstream_error', p.name + ' error HTTP ' + res.status + '. ' + detail);
  }
  let data; try { data = JSON.parse(raw); } catch (e) { throw new ApiErr('upstream_error', 'Balasan bukan JSON.'); }
  const text = data && data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content;
  if (!text) throw new ApiErr('upstream_error', 'Format balasan tak terduga.');
  return { text: typeof text === 'string' ? text : JSON.stringify(text), usage: data.usage || null };
}
async function sampleWithFallback(prompt, images, wantJson) {
  const cfg = loadCfg();
  const order = [cfg.active].concat(Object.keys(cfg.providers).filter(id => id !== cfg.active)).filter(id => cfg.providers[id] && cfg.providers[id].key);
  if (!order.length) throw new ApiErr('sampling_disabled', 'Belum ada API key. Isi dulu di Pengaturan → Penyedia AI.');
  let lastErr = null;
  for (const id of order) {
    const p = cfg.providers[id];
    const imgs = (images || []).slice(0, p.maxImages || 8);
    try {
      const r = await callProvider(p, prompt, imgs);
      if (!wantJson) return { text: r.text, provider: id, usage: r.usage };
      return { json: extractJson(r.text), provider: id, usage: r.usage };
    } catch (e) {
      lastErr = e;
      if (!(e instanceof ApiErr) || !['rate_limited', 'upstream_error'].includes(e.code)) throw e;
    }
  }
  throw lastErr;
}

/* ---------- db (file) ---------- */
const okPath = p => typeof p === 'string' && p.length < 300 && /^[A-Za-z0-9_\-\/.]+$/.test(p) && !p.includes('..');
const fileOf = p => path.join(DB, encodeURIComponent(p) + '.json');
function dbList(prefix) {
  const out = [];
  for (const f of fs.readdirSync(DB)) {
    if (!f.endsWith('.json')) continue;
    const p = decodeURIComponent(f.slice(0, -5));
    if (p.startsWith(prefix + '/')) { try { out.push({ id: p.split('/').pop(), data: JSON.parse(fs.readFileSync(path.join(DB, f), 'utf8')) }); } catch (e) { } }
  }
  return out;
}

/* ---------- http ---------- */
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'application/javascript; charset=utf-8', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.svg': 'image/svg+xml' };
function send(res, code, obj, headers) {
  const body = typeof obj === 'string' || Buffer.isBuffer(obj) ? obj : JSON.stringify(obj);
  res.writeHead(code, Object.assign({ 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' }, headers || {}));
  res.end(body);
}
function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = []; let n = 0;
    req.on('data', c => { n += c.length; if (n > MAX_BODY) { reject(new ApiErr('upstream_error', 'Permintaan terlalu besar.')); req.destroy(); } else chunks.push(c); });
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
    req.on('error', reject);
  });
}
function parseCookies(h) { const o = {}; String(h || '').split(';').forEach(x => { const i = x.indexOf('='); if (i > 0) o[x.slice(0, i).trim()] = x.slice(i + 1).trim(); }); return o; }
const tokOk = a => { const x = Buffer.from(String(a)), y = Buffer.from(TOKEN); return x.length === y.length && crypto.timingSafeEqual(x, y); };

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, 'http://x');
    const host = String(req.headers.host || '').replace(/:\d+$/, '').replace(/^\[|\]$/g, '');
    if (isLoop(HOST) && !isLoop(host)) return send(res, 403, { error: 'Host tidak diizinkan.' });
    if (TOKEN) {
      const q = url.searchParams.get('token');
      if (q && tokOk(q)) { return send(res, 302, '', { Location: '/', 'Set-Cookie': 'cpe_t=' + encodeURIComponent(TOKEN) + '; HttpOnly; SameSite=Strict; Path=/' }); }
      const ck = parseCookies(req.headers.cookie).cpe_t;
      let ckv = ''; try { ckv = decodeURIComponent(ck || ''); } catch (e) { }
      if (!ckv || !tokOk(ckv)) return send(res, 401, 'Buka alamat ini dengan ?token=ACCESS_TOKEN kamu satu kali.', { 'Content-Type': 'text/plain; charset=utf-8' });
    }
    if (url.pathname.startsWith('/api/')) {
      if (req.headers['x-cpe'] !== '1') return send(res, 403, { error: 'Permintaan tidak valid.' });
      const origin = req.headers.origin;
      if (origin && new URL(origin).host !== req.headers.host) return send(res, 403, { error: 'Origin tidak diizinkan.' });
      return await api(req, res, url);
    }
    // static
    let rel = url.pathname === '/' ? '/index.html' : url.pathname;
    rel = path.normalize(decodeURIComponent(rel)).replace(/^(\.\.[\/\\])+/, '');
    const file = path.join(PUB, rel);
    if (!file.startsWith(PUB + path.sep) || !fs.existsSync(file) || !fs.statSync(file).isFile()) return send(res, 404, 'Tidak ketemu', { 'Content-Type': 'text/plain; charset=utf-8' });
    res.writeHead(200, { 'Content-Type': MIME[path.extname(file)] || 'application/octet-stream', 'Cache-Control': 'no-cache', 'X-Content-Type-Options': 'nosniff' });
    fs.createReadStream(file).pipe(res);
  } catch (e) {
    send(res, 500, { error: 'Server error' });
  }
});

async function api(req, res, url) {
  const route = req.method + ' ' + url.pathname;
  try {
    if (route === 'GET /api/config') return send(res, 200, publicCfg(loadCfg()));
    if (route === 'POST /api/config') {
      const b = JSON.parse(await readBody(req) || '{}'); const c = loadCfg();
      if (b.active != null) { if (!c.providers[b.active]) throw new ApiErr('upstream_error', 'Penyedia tidak dikenal.'); c.active = b.active; }
      for (const id of Object.keys(b.providers || {})) {
        if (!c.providers[id]) continue; const s = b.providers[id] || {}, p = c.providers[id];
        if (typeof s.key === 'string' && s.key.trim()) p.key = s.key.trim().slice(0, 400);
        if (typeof s.model === 'string') p.model = s.model.trim().slice(0, 100);
        if (typeof s.name === 'string' && id === 'custom' && s.name.trim()) p.name = s.name.trim().slice(0, 60);
        if (typeof s.baseUrl === 'string') { const u = s.baseUrl.trim(); if (u && !validBase(u)) throw new ApiErr('upstream_error', 'Alamat server harus diawali https://'); p.baseUrl = u; }
        if (s.maxImages != null && s.maxImages !== '') { const n = parseInt(s.maxImages, 10); if (!(n >= 1 && n <= 40)) throw new ApiErr('upstream_error', 'Jumlah gambar harus 1–40.'); p.maxImages = n; }
      }
      saveCfg(c); return send(res, 200, publicCfg(c));
    }
    if (route === 'POST /api/test') {
      const b = JSON.parse(await readBody(req) || '{}'); const c = loadCfg(); const p = c.providers[b.provider];
      if (!p) throw new ApiErr('upstream_error', 'Penyedia tidak dikenal.');
      const r = await callProvider(p, 'Reply with the single word OK.', []);
      return send(res, 200, { reply: r.text, usage: r.usage });
    }
    if (route === 'POST /api/sample') {
      const b = JSON.parse(await readBody(req) || '{}');
      if (typeof b.prompt !== 'string' || !b.prompt) throw new ApiErr('upstream_error', 'Prompt kosong.');
      const imgs = Array.isArray(b.images) ? b.images : [];
      if (!imgs.every(u => typeof u === 'string' && /^data:image\/(jpeg|png);base64,[A-Za-z0-9+\/=]+$/.test(u))) throw new ApiErr('image_rejected', 'Format gambar tidak didukung (hanya JPEG/PNG).');
      return send(res, 200, await sampleWithFallback(b.prompt, imgs, !!b.json));
    }
    if (route === 'GET /api/db') { const col = url.searchParams.get('col'); if (!okPath(col)) throw new ApiErr('upstream_error', 'Path salah.'); return send(res, 200, { docs: dbList(col) }); }
    if (route === 'PUT /api/db') {
      const p = url.searchParams.get('path'); if (!okPath(p)) throw new ApiErr('upstream_error', 'Path salah.');
      const body = await readBody(req); JSON.parse(body);
      const f = fileOf(p), tmp = f + '.tmp'; fs.writeFileSync(tmp, body, { mode: 0o600 }); fs.renameSync(tmp, f); return send(res, 200, { ok: true });
    }
    if (route === 'DELETE /api/db') { const p = url.searchParams.get('path'); if (!okPath(p)) throw new ApiErr('upstream_error', 'Path salah.'); try { fs.unlinkSync(fileOf(p)); } catch (e) { } return send(res, 200, { ok: true }); }
    return send(res, 404, { error: 'Tidak ada.' });
  } catch (e) {
    const code = e instanceof ApiErr ? e.code : 'upstream_error';
    const status = code === 'rate_limited' ? 429 : code === 'not_granted' ? 401 : 400;
    return send(res, status, { error: e instanceof ApiErr ? e.message : 'Permintaan tidak valid.', code });
  }
}

server.listen(PORT, HOST, () => {
  console.log('Cinematic Prompt Engine jalan di http://' + (isLoop(HOST) ? '127.0.0.1' : HOST) + ':' + PORT + (TOKEN ? '/?token=ACCESS_TOKEN_KAMU' : ''));
  console.log('Data disimpan di: ' + DATA + '  (tekan Ctrl+C untuk berhenti)');
});
