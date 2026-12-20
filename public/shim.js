/* Menggantikan runtime Claude dengan server lokal. Dimuat sebelum app.js. */
(function () {
  window.CPE_SELFHOST = true;
  var H = { 'x-cpe': '1' };
  function blobToDataUrl(b) { return new Promise(function (res, rej) { var r = new FileReader(); r.onload = function () { res(r.result); }; r.onerror = function () { rej(r.error); }; r.readAsDataURL(b); }); }
  async function api(method, url, body, signal) {
    var opt = { method: method, headers: Object.assign({}, H), signal: signal };
    if (body !== undefined) { opt.headers['Content-Type'] = 'application/json'; opt.body = typeof body === 'string' ? body : JSON.stringify(body); }
    var r;
    try { r = await fetch(url, opt); } catch (e) { if (e && e.name === 'AbortError') throw { code: 'cancelled', message: 'Dibatalkan' }; throw { code: 'upstream_error', message: 'Server lokal tidak menjawab. Pastikan "node server.js" masih jalan.' }; }
    var txt = await r.text(), d = null; try { d = JSON.parse(txt); } catch (e) { }
    if (!r.ok) throw { code: (d && d.code) || 'upstream_error', message: (d && d.error) || ('HTTP ' + r.status) };
    return d;
  }
  var cache = null;
  async function getConfig() { cache = await api('GET', '/api/config'); return cache; }
  function maxImages() { var p = cache && cache.providers.find(function (x) { return x.id === cache.active; }); return (p && p.maxImages) || 8; }
  var sample = async function () { throw { code: 'upstream_error', message: 'Gunakan sample.json' }; };
  sample.limits = async function () { await getConfig().catch(function () { }); return { maxPromptBytes: 262144, images: { maxCount: maxImages(), maxInputBytes: 2e7, mediaTypes: ['image/jpeg', 'image/png'] } }; };
  sample.json = async function (prompt, opts) {
    opts = opts || {};
    var imgs = [];
    for (var i = 0; i < (opts.images || []).length; i++) imgs.push(await blobToDataUrl(opts.images[i]));
    var r = await api('POST', '/api/sample', { prompt: String(prompt), images: imgs, json: true }, opts.signal);
    return r.json;
  };
  var db = {
    collection: function (col) { return { get: async function () { var r = await api('GET', '/api/db?col=' + encodeURIComponent(col)); return { docs: r.docs.map(function (d) { return { id: d.id, data: function () { return d.data; } }; }) }; } }; },
    doc: function (p) { return { set: function (v) { return api('PUT', '/api/db?path=' + encodeURIComponent(p), v); }, delete: function () { return api('DELETE', '/api/db?path=' + encodeURIComponent(p)); } }; }
  };
  var downloads = { save: async function (o) {
    var blob = o.data instanceof Blob ? o.data : new Blob([o.data], { type: 'application/octet-stream' });
    var url = URL.createObjectURL(blob), a = document.createElement('a');
    a.href = url; a.download = String(o.filename || 'file').replace(/[\\\/]/g, '_'); document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 5000);
  } };
  var caps = { sample: sample, db: db, user: { id: async function () { return 'selfhost'; } }, downloads: downloads };
  window.claude = { use: async function (n) { return caps[n] || null; } };
  window.CPE_SELFHOST = {
    getConfig: getConfig,
    saveConfig: async function (patch) { cache = await api('POST', '/api/config', patch); return cache; },
    test: function (id) { return api('POST', '/api/test', { provider: id }); }
  };
})();
