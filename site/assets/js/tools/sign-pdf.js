// Sign PDF: create a signature (draw / type / upload), place it — plus dates or
// text — on any page of a rendered preview, then stamp everything with pdf-lib.
import { createTool, segValue, $, $$, ICON } from '../ui.js';
import { readBytes, openPdf, pdfBlob, baseName, pdfjsDoc, renderPage, canvasBlob, placeOnPage, isImage, UserError } from '../lib.js';

const pad = $('#sig-pad'), stage = $('#sign-stage');
const pctx = pad.getContext('2d');
let inked = false, jsdoc = null, pageNo = 1, vp = null, pageCanvas = null, items = [], uid = 0, active = null;

/* ---------- signature creation ---------- */
function syncKind() { const k = segValue('sigkind'); $$('[data-sigkind]').forEach((el) => { el.hidden = el.dataset.sigkind !== k; }); }
document.addEventListener('segchange', syncKind);
syncKind();

const ink = () => $('#sig-color').value;
let drawing = null;
pad.addEventListener('pointerdown', (e) => {
  const r = pad.getBoundingClientRect();
  drawing = { sx: pad.width / r.width, sy: pad.height / r.height, r };
  pctx.lineWidth = 4; pctx.lineCap = pctx.lineJoin = 'round'; pctx.strokeStyle = ink();
  pctx.beginPath();
  pctx.moveTo((e.clientX - r.left) * drawing.sx, (e.clientY - r.top) * drawing.sy);
  pad.setPointerCapture(e.pointerId);
});
pad.addEventListener('pointermove', (e) => {
  if (!drawing) return;
  const { r, sx, sy } = drawing;
  pctx.lineTo((e.clientX - r.left) * sx, (e.clientY - r.top) * sy);
  pctx.stroke();
  inked = true;
});
['pointerup', 'pointercancel'].forEach((t) => pad.addEventListener(t, () => { drawing = null; }));
$('#sig-clear').addEventListener('click', () => { pctx.clearRect(0, 0, pad.width, pad.height); inked = false; });

/* Crop a canvas to its non-transparent pixels. */
function trim(c) {
  const { width: w, height: h } = c;
  const d = c.getContext('2d').getImageData(0, 0, w, h).data;
  let x0 = w, y0 = h, x1 = -1, y1 = -1;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    if (d[(y * w + x) * 4 + 3] > 8) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  }
  if (x1 < 0) return null;
  const out = document.createElement('canvas');
  out.width = x1 - x0 + 9; out.height = y1 - y0 + 9;
  out.getContext('2d').drawImage(c, x0 - 4, y0 - 4, out.width, out.height, 0, 0, out.width, out.height);
  return out;
}

async function textCanvas(text, font, color) {
  await document.fonts.load(font).catch(() => {});
  const c = document.createElement('canvas');
  const ctx = c.getContext('2d');
  ctx.font = font;
  c.width = Math.ceil(ctx.measureText(text).width) + 40;
  c.height = 240;
  ctx.font = font; ctx.fillStyle = color; ctx.textBaseline = 'middle';
  ctx.fillText(text, 20, 120);
  return trim(c);
}

async function signatureCanvas() {
  const kind = segValue('sigkind');
  if (kind === 'draw') {
    if (!inked) throw new UserError('Draw your signature in the box first.');
    return trim(pad);
  }
  if (kind === 'type') {
    const name = $('#sig-name').value.trim();
    if (!name) throw new UserError('Type your name first.');
    return textCanvas(name, `96px "${$('#sig-font').value}"`, ink());
  }
  const f = $('#sig-file').files[0];
  if (!f || !isImage(f)) throw new UserError('Choose an image of your signature (PNG with a transparent background works best).');
  const bmp = await createImageBitmap(f);
  const c = document.createElement('canvas');
  c.width = bmp.width; c.height = bmp.height;
  c.getContext('2d').drawImage(bmp, 0, 0);
  return c;
}

async function addItem(canvasPromise, widthFrac) {
  try {
    tool.clearError();
    if (!vp) throw new UserError('Add a PDF first, then place your signature on it.');
    const c = await canvasPromise;
    if (!c) throw new UserError('There is nothing to add.');
    const png = new Uint8Array(await (await canvasBlob(c)).arrayBuffer());
    const w = Math.min(vp.width * widthFrac, c.width), h = (w * c.height) / c.width;
    const it = { id: ++uid, page: pageNo, png, url: URL.createObjectURL(new Blob([png], { type: 'image/png' })), x: (vp.width - w) / 2, y: (vp.height - h) / 2, w, h };
    items.push(it);
    active = it;
    renderItems();
    tool.update();
  } catch (e) { tool.error(e.message); }
}
$('#add-sig').addEventListener('click', () => addItem(signatureCanvas(), 0.3));
$('#add-date').addEventListener('click', () => addItem(textCanvas(new Date().toLocaleDateString(), '600 64px "DM Sans", sans-serif', ink()), 0.18));
$('#add-text').addEventListener('click', () => {
  const t = $('#extra-text').value.trim();
  addItem(t ? textCanvas(t, '500 64px "DM Sans", sans-serif', ink()) : Promise.reject(new UserError('Type the text to add first.')), 0.3);
});

/* ---------- preview and placement ---------- */
const scale = () => (pageCanvas ? pageCanvas.clientWidth / vp.width : 1);

function renderItems() {
  $$('.placed', stage).forEach((el) => el.remove());
  const s = scale();
  for (const it of items.filter((x) => x.page === pageNo)) {
    const el = document.createElement('div');
    el.className = 'placed' + (it === active ? ' active' : '');
    el.dataset.id = it.id;
    Object.assign(el.style, { left: it.x * s + 'px', top: it.y * s + 'px', width: it.w * s + 'px', height: it.h * s + 'px' });
    el.innerHTML = `<img src="${it.url}" alt="Placed signature" draggable="false"><button type="button" class="placed-del" aria-label="Remove this item">${ICON.x}</button><span class="placed-rs" aria-hidden="true"></span>`;
    stage.appendChild(el);
  }
  const n = items.length;
  $('#ws-status').textContent = n ? `${n} item${n > 1 ? 's' : ''} placed. Drag to move, drag the corner to resize, or click the page to move the selected item there.` : 'Create a signature above, then press “Add signature”.';
}

async function showPage(n) {
  if (!jsdoc) return;
  pageNo = Math.min(Math.max(1, n), jsdoc.numPages);
  const page = await jsdoc.getPage(pageNo);
  vp = page.getViewport({ scale: 1 });
  const c = await renderPage(page, Math.min(2.5, 1400 / vp.width));
  c.className = 'sign-canvas';
  if (pageCanvas) pageCanvas.remove();
  pageCanvas = c;
  stage.prepend(c);
  $('#pg-label').textContent = `Page ${pageNo} of ${jsdoc.numPages}`;
  $('#pg-prev').disabled = pageNo === 1;
  $('#pg-next').disabled = pageNo === jsdoc.numPages;
  renderItems();
}
$('#pg-prev').addEventListener('click', () => showPage(pageNo - 1));
$('#pg-next').addEventListener('click', () => showPage(pageNo + 1));
window.addEventListener('resize', renderItems);

let drag = null;
stage.addEventListener('pointerdown', (e) => {
  const el = e.target.closest('.placed');
  if (e.target.closest('.placed-del')) return;
  if (!el) {
    // click on the page: move the selected item here (and to this page)
    if (!active || !pageCanvas) return;
    const r = pageCanvas.getBoundingClientRect(), s = scale();
    active.page = pageNo;
    active.x = Math.max(0, Math.min(vp.width - active.w, (e.clientX - r.left) / s - active.w / 2));
    active.y = Math.max(0, Math.min(vp.height - active.h, (e.clientY - r.top) / s - active.h / 2));
    renderItems();
    return;
  }
  const it = items.find((x) => x.id === +el.dataset.id);
  active = it;
  drag = { it, mode: e.target.closest('.placed-rs') ? 'resize' : 'move', x: e.clientX, y: e.clientY, ox: it.x, oy: it.y, ow: it.w, oh: it.h };
  stage.setPointerCapture(e.pointerId);
  $$('.placed', stage).forEach((p) => p.classList.toggle('active', p === el));
  e.preventDefault();
});
stage.addEventListener('pointermove', (e) => {
  if (!drag) return;
  const s = scale(), { it } = drag, dx = (e.clientX - drag.x) / s, dy = (e.clientY - drag.y) / s;
  if (drag.mode === 'move') {
    it.x = Math.max(0, Math.min(vp.width - it.w, drag.ox + dx));
    it.y = Math.max(0, Math.min(vp.height - it.h, drag.oy + dy));
  } else {
    it.w = Math.max(20, Math.min(vp.width - it.x, drag.ow + dx));
    it.h = (it.w * drag.oh) / drag.ow;
  }
  const el = stage.querySelector(`.placed[data-id="${it.id}"]`);
  Object.assign(el.style, { left: it.x * s + 'px', top: it.y * s + 'px', width: it.w * s + 'px', height: it.h * s + 'px' });
});
['pointerup', 'pointercancel'].forEach((t) => stage.addEventListener(t, () => { drag = null; }));
stage.addEventListener('click', (e) => {
  const b = e.target.closest('.placed-del');
  if (!b) return;
  const id = +b.closest('.placed').dataset.id;
  const it = items.find((x) => x.id === id);
  URL.revokeObjectURL(it.url);
  items = items.filter((x) => x !== it);
  if (active === it) active = null;
  renderItems();
  tool.update();
});

const tool = createTool({
  multiple: false,
  goLabel: () => 'Sign & download',
  ready: () => items.length > 0,
  async onFiles(files) {
    items.forEach((it) => URL.revokeObjectURL(it.url));
    items = []; active = null; jsdoc = null; vp = null;
    if (pageCanvas) { pageCanvas.remove(); pageCanvas = null; }
    renderItems();
    $('#workspace').hidden = !files.length;
    if (!files.length) return;
    try {
      jsdoc = await pdfjsDoc(await readBytes(files[0]));
      await showPage(1);
    } catch (e) { tool.error(e.message); }
    tool.update();
  },
  async run([file], ui) {
    ui.progress(null, 'Signing…');
    const doc = await openPdf(await readBytes(file));
    for (const it of items) {
      const img = await doc.embedPng(it.png);
      const pvp = (await jsdoc.getPage(it.page)).getViewport({ scale: 1 });
      doc.getPage(it.page - 1).drawImage(img, await placeOnPage(pvp, it));
    }
    return { title: 'Your document is signed', detail: `${items.length} item${items.length > 1 ? 's' : ''} added. This is a visual (electronic) signature, not a certificate-based digital signature.`, files: [{ name: baseName(file.name) + '_signed.pdf', blob: pdfBlob(await doc.save()) }] };
  },
});
renderItems();
