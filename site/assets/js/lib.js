/*
 * Shared helpers for every tool page. All PDF work happens in the visitor's
 * browser: libraries are fetched from jsDelivr (pinned versions) the first time
 * a tool needs them, and files are never sent anywhere.
 */
const JSD = 'https://cdn.jsdelivr.net/npm/';
export const CDN = {
  pdfLib: JSD + 'pdf-lib@1.17.1/dist/pdf-lib.esm.min.js',
  pdfjs: JSD + 'pdfjs-dist@4.10.38/build/pdf.min.mjs',
  pdfjsWorker: JSD + 'pdfjs-dist@4.10.38/build/pdf.worker.min.mjs',
  jszip: JSD + 'jszip@3.10.1/+esm',
  tesseract: JSD + 'tesseract.js@5.1.1/dist/tesseract.min.js',
  gs: JSD + '@jspawn/ghostscript-wasm@0.0.2/',
};

const once = (fn) => { let p; return () => (p ??= fn().catch((e) => { p = null; throw e; })); };

export const loadPdfLib = once(() => import(CDN.pdfLib));
export const loadJSZip = once(() => import(CDN.jszip).then((m) => m.default || m));
export const loadPdfjs = once(async () => {
  const m = await import(CDN.pdfjs);
  m.GlobalWorkerOptions.workerSrc = CDN.pdfjsWorker;
  return m;
});
export const loadTesseract = once(() => new Promise((resolve, reject) => {
  if (window.Tesseract) return resolve(window.Tesseract);
  const s = document.createElement('script');
  s.src = CDN.tesseract;
  s.onload = () => resolve(window.Tesseract);
  s.onerror = () => reject(new Error('Could not load the OCR engine. Check your connection and try again.'));
  document.head.appendChild(s);
}));

/* ---------- formatting / files ---------- */
export const fmtBytes = (b) => b < 1024 ? `${b} B` : b < 1048576 ? `${(b / 1024).toFixed(1)} KB` : `${(b / 1048576).toFixed(2)} MB`;
export const baseName = (name) => name.replace(/\.[^.]+$/, '');
export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
export const readBytes = async (file) => new Uint8Array(await file.arrayBuffer());
export const pdfBlob = (bytes) => new Blob([bytes], { type: 'application/pdf' });
export const isPdf = (f) => f.type === 'application/pdf' || /\.pdf$/i.test(f.name);
export const isImage = (f) => /^image\//.test(f.type) || /\.(jpe?g|png|webp|gif|bmp|avif)$/i.test(f.name);

export function download(blob, name) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 60000);
}

export async function zipBlob(files) {
  const JSZip = await loadJSZip();
  const zip = new JSZip();
  const used = new Set();
  for (const f of files) {
    let n = f.name, k = 1;
    while (used.has(n)) n = f.name.replace(/(\.[^.]+)?$/, (ext) => `-${k++}${ext || ''}`);
    used.add(n);
    zip.file(n, f.blob);
  }
  return zip.generateAsync({ type: 'blob' });
}

/*
 * Page selections such as "1-3, 5, 8-10" or "7-" (to the end). Returns an array
 * of groups (one per comma-separated part) of 0-based page indexes. Throws a
 * readable error for anything out of range.
 */
export function parseRanges(str, total) {
  const groups = [];
  for (const raw of String(str).split(',')) {
    const part = raw.trim();
    if (!part) continue;
    const m = part.match(/^(\d*)\s*(?:-\s*(\d*))?$/);
    if (!m || (m[1] === '' && m[2] === undefined)) throw new Error(`"${part}" is not a valid page range.`);
    const a = m[1] === '' ? 1 : +m[1];
    const b = m[2] === undefined ? a : m[2] === '' ? total : +m[2];
    if (a < 1 || b < 1 || a > total || b > total) throw new Error(`Page range "${part}" is outside 1–${total}.`);
    const g = [];
    if (a <= b) for (let i = a; i <= b; i++) g.push(i - 1);
    else for (let i = a; i >= b; i--) g.push(i - 1);
    groups.push(g);
  }
  if (!groups.length) throw new Error('Enter at least one page or range, e.g. 1-3,5.');
  return groups;
}

/* Compact text form of a set of 0-based indexes: [0,1,2,4] -> "1-3,5". */
export function rangesText(indexes) {
  const s = [...new Set(indexes)].sort((x, y) => x - y);
  const out = [];
  for (let i = 0; i < s.length; i++) {
    let j = i;
    while (j + 1 < s.length && s[j + 1] === s[j] + 1) j++;
    out.push(i === j ? `${s[i] + 1}` : `${s[i] + 1}-${s[j] + 1}`);
    i = j;
  }
  return out.join(',');
}

/* ---------- PDF helpers ---------- */
export class UserError extends Error {}

export async function openPdf(bytes, opts = {}) {
  const { PDFDocument } = await loadPdfLib();
  try {
    return await PDFDocument.load(bytes, { updateMetadata: false, ...opts });
  } catch (e) {
    if (/encrypt/i.test(e.message)) throw new UserError('This PDF is password-protected. Remove the password with the Unlock PDF tool first.');
    throw new UserError('This file could not be read as a PDF. Try the Repair PDF tool.');
  }
}

/* pdf.js takes ownership of the buffer it is given, so always pass a copy. */
export async function pdfjsDoc(bytes, password) {
  const pdfjs = await loadPdfjs();
  try {
    return await pdfjs.getDocument({ data: bytes.slice(), password, isEvalSupported: false }).promise;
  } catch (e) {
    if (e && e.name === 'PasswordException') throw new UserError('This PDF is password-protected. Remove the password with the Unlock PDF tool first.');
    throw new UserError('This file could not be read as a PDF. Try the Repair PDF tool.');
  }
}

export async function renderPage(page, scale, rotation = 0) {
  const vp = page.getViewport({ scale, rotation: (page.rotate + rotation) % 360 });
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.floor(vp.width));
  canvas.height = Math.max(1, Math.floor(vp.height));
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#fff';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  await page.render({ canvasContext: ctx, viewport: vp }).promise;
  return canvas;
}

export const canvasBlob = (canvas, type = 'image/png', quality) =>
  new Promise((r) => canvas.toBlob(r, type, quality));

export function hexToRgb(hex) {
  const n = parseInt(hex.replace('#', ''), 16);
  return [(n >> 16 & 255) / 255, (n >> 8 & 255) / 255, (n & 255) / 255];
}

/* ---------- Ghostscript (WASM) in a Web Worker ---------- */
let gsWorker = null, gsSeq = 0, gsMain = null;
const gsPending = new Map();

function gsWorkerGet() {
  if (gsWorker) return gsWorker;
  gsWorker = new Worker('/assets/js/gs-worker.js');
  gsWorker.onmessage = (e) => {
    const p = gsPending.get(e.data.id);
    if (!p) return;
    gsPending.delete(e.data.id);
    e.data.error ? p.reject(new Error(e.data.error)) : p.resolve(e.data);
  };
  gsWorker.onerror = (e) => {
    e.preventDefault();
    const err = new Error('worker-failed');
    gsPending.forEach((p) => p.reject(err));
    gsPending.clear();
    gsWorker.terminate();
    gsWorker = 'failed';
  };
  return gsWorker;
}

/* Fallback when Workers are unavailable: run on the main thread (blocks the UI). */
async function gsMainRun(args, files, output) {
  if (!gsMain) {
    const mod = await import(CDN.gs + 'gs.mjs');
    gsMain = await mod.default({ locateFile: (f) => CDN.gs + f });
  }
  const log = [];
  const orig = [console.log, console.error, console.warn];
  console.log = console.error = console.warn = (...a) => log.push(a.join(' '));
  try {
    await sleep(60);
    for (const n in files) gsMain.FS.writeFile(n, files[n]);
    try { gsMain.callMain(args); } catch (e) { log.push(String(e && e.message)); }
    let out = null;
    try { out = gsMain.FS.readFile(output); } catch (_) {}
    for (const n in files) { try { gsMain.FS.unlink(n); } catch (_) {} }
    try { gsMain.FS.unlink(output); } catch (_) {}
    return { out, log };
  } finally {
    [console.log, console.error, console.warn] = orig;
  }
}

/*
 * Run Ghostscript with `args`. `files` maps virtual file names to bytes. Resolves
 * to { out: Uint8Array|null, log: string[] } where log holds Ghostscript's own
 * messages (used to detect e.g. a wrong password).
 */
export async function runGS(args, files, output = 'out.pdf') {
  const w = gsWorkerGet();
  if (w !== 'failed') {
    try {
      return await new Promise((resolve, reject) => {
        const id = ++gsSeq;
        gsPending.set(id, { resolve, reject });
        w.postMessage({ id, args, files, output });
      });
    } catch (e) {
      if (e.message !== 'worker-failed') throw e;
    }
  }
  return gsMainRun(args, files, output);
}

export const GS_BASE = ['-sDEVICE=pdfwrite', '-dNOPAUSE', '-dQUIET', '-dBATCH', '-dSAFER'];

/* Convenience: run a pdfwrite job on one PDF and return the output bytes. */
export async function gsPdf(bytes, extraArgs, { password } = {}) {
  const args = [...GS_BASE, ...extraArgs];
  if (password) args.push('-sPDFPassword=' + password);
  args.push('-sOutputFile=out.pdf', 'in.pdf');
  const { out, log } = await runGS(args, { 'in.pdf': bytes });
  const text = log.join('\n');
  if (/Password did not work|Cannot decrypt PDF/i.test(text)) {
    throw new UserError(password ? 'That password is not correct for this PDF.' : 'This PDF is password-protected. Remove the password with the Unlock PDF tool first.');
  }
  if (!out || out.byteLength < 200 || /No pages will be processed/i.test(text)) {
    throw new UserError('Ghostscript could not process this file. It may be damaged or use an unsupported feature.');
  }
  return { out, log };
}

/*
 * Where to draw something that should appear at `rect` (viewport units at
 * scale 1: {x, y, w, h} from the top-left of the page as displayed) on a page
 * that may carry /Rotate. Returns pdf-lib draw options {x, y, width, height, rotate}.
 */
export async function placeOnPage(viewport, rect) {
  const { degrees } = await loadPdfLib();
  const [x, y] = viewport.convertToPdfPoint(rect.x, rect.y + rect.h);
  return { x, y, width: rect.w, height: rect.h, rotate: degrees(viewport.rotation % 360) };
}

/*
 * The page as the reader sees it (after /Rotate): visual width/height, a map from
 * visual coordinates (origin bottom-left of the displayed page) to PDF user
 * space, and the angle at which upright text/images must be drawn.
 */
export function visualFrame(page) {
  const { x: bx, y: by, width: pw, height: ph } = page.getCropBox();
  const r = ((page.getRotation().angle % 360) + 360) % 360;
  const swap = r === 90 || r === 270;
  const map = (vx, vy) => {
    if (r === 90) return [bx + pw - vy, by + vx];
    if (r === 180) return [bx + pw - vx, by + ph - vy];
    if (r === 270) return [bx + vy, by + ph - vx];
    return [bx + vx, by + vy];
  };
  return { W: swap ? ph : pw, H: swap ? pw : ph, map, angle: r };
}
