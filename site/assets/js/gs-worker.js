/*
 * Ghostscript (WASM) in a Web Worker so the page stays responsive while a PDF
 * is processed. Message in: { id, args, files: {name: Uint8Array}, output }.
 * Message out: { id, out: Uint8Array|null, log: string[] } or { id, error }.
 */
var CDN = 'https://cdn.jsdelivr.net/npm/@jspawn/ghostscript-wasm@0.0.2/';
importScripts(CDN + 'browser.js', CDN + 'gs.js');
var factory = self.exports.Module;
var inst = null;
var log = [];

// Ghostscript writes its diagnostics through console.*; keep them so the page
// can tell e.g. a wrong password from a damaged file.
['log', 'error', 'warn', 'info'].forEach(function (k) {
  var orig = console[k];
  console[k] = function () {
    log.push(Array.prototype.join.call(arguments, ' '));
    if (k === 'error') orig.apply(console, arguments);
  };
});

self.onmessage = function (e) {
  var m = e.data;
  var ready = inst ? Promise.resolve(inst) : factory({
    locateFile: function (f) { return CDN + f; },
    print: function (t) { log.push(t); },
    printErr: function (t) { log.push(t); }
  });
  ready.then(function (gs) {
    inst = gs;
    log = [];
    var FS = gs.FS, n;
    for (n in m.files) FS.writeFile(n, m.files[n]);
    var crashed = false;
    try { gs.callMain(m.args); } catch (err) { crashed = true; log.push('exit: ' + (err && (err.message || err.status))); }
    var out = null;
    try { out = FS.readFile(m.output); } catch (_) {}
    for (n in m.files) { try { FS.unlink(n); } catch (_) {} }
    try { FS.unlink(m.output); } catch (_) {}
    if (crashed) inst = null; // start from a fresh instance next time
    self.postMessage({ id: m.id, out: out, log: log }, out ? [out.buffer] : []);
  }).catch(function (err) {
    inst = null;
    self.postMessage({ id: m.id, error: 'Ghostscript failed to start: ' + (err && err.message || err), log: log });
  });
};
