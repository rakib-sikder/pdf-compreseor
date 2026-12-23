// Crop: margins in millimetres (typed, or drawn on the preview) are turned into
// a new CropBox/MediaBox for each chosen page. pdf.js viewports map the visual
// rectangle back to PDF space, so rotated pages crop the side you see.
import { createTool, $, $$ } from '../ui.js';
import { readBytes, openPdf, pdfBlob, baseName, pdfjsDoc, renderPage, parseRanges } from '../lib.js';

const MM = 72 / 25.4;
const stage = $('#crop-stage'), box = $('#crop-box');
const inputs = { t: $('#mt'), r: $('#mr'), b: $('#mb'), l: $('#ml') };
let jsdoc = null, vp1 = null, canvas = null;

const margins = () => Object.fromEntries(Object.entries(inputs).map(([k, el]) => [k, Math.max(0, +el.value || 0)]));

function drawBox() {
  if (!canvas || !vp1) return;
  const s = canvas.clientWidth / vp1.width; // css px per pt
  const m = margins();
  Object.assign(box.style, { left: m.l * MM * s + 'px', top: m.t * MM * s + 'px', right: m.r * MM * s + 'px', bottom: m.b * MM * s + 'px' });
  box.hidden = false;
}
Object.values(inputs).forEach((el) => el.addEventListener('input', () => { drawBox(); tool.update(); }));
window.addEventListener('resize', drawBox);

// Drag on the preview to draw the area to keep.
let start = null;
stage.addEventListener('pointerdown', (e) => {
  if (!canvas) return;
  const r = canvas.getBoundingClientRect();
  start = { x: e.clientX - r.left, y: e.clientY - r.top, r };
  stage.setPointerCapture(e.pointerId);
});
stage.addEventListener('pointermove', (e) => {
  if (!start) return;
  const { r } = start;
  const x = Math.min(Math.max(e.clientX - r.left, 0), r.width), y = Math.min(Math.max(e.clientY - r.top, 0), r.height);
  const s = (r.width / vp1.width) * MM; // css px per mm
  const [x0, x1] = [Math.min(start.x, x), Math.max(start.x, x)], [y0, y1] = [Math.min(start.y, y), Math.max(start.y, y)];
  if (x1 - x0 < 4 || y1 - y0 < 4) return;
  inputs.l.value = (x0 / s).toFixed(1); inputs.r.value = ((r.width - x1) / s).toFixed(1);
  inputs.t.value = (y0 / s).toFixed(1); inputs.b.value = ((r.height - y1) / s).toFixed(1);
  drawBox();
});
stage.addEventListener('pointerup', () => { start = null; tool.update(); });
$('#crop-reset').addEventListener('click', () => { Object.values(inputs).forEach((el) => { el.value = 0; }); drawBox(); tool.update(); });

const tool = createTool({
  multiple: false,
  goLabel: () => 'Crop PDF',
  ready: () => Object.values(margins()).some((v) => v > 0),
  async onFiles(files) {
    $('#workspace').hidden = !files.length;
    $$('canvas', stage).forEach((c) => c.remove());
    canvas = null; jsdoc = null; box.hidden = true;
    if (!files.length) return;
    try {
      jsdoc = await pdfjsDoc(await readBytes(files[0]));
      const page = await jsdoc.getPage(1);
      vp1 = page.getViewport({ scale: 1 });
      canvas = await renderPage(page, Math.min(2, 900 / vp1.width));
      canvas.className = 'crop-canvas';
      stage.prepend(canvas);
      $('#ws-status').textContent = `Preview of page 1 of ${jsdoc.numPages}. Drag on the page to draw the area to keep.`;
      drawBox();
    } catch (e) { tool.error(e.message); }
  },
  async run([file], ui) {
    const bytes = await readBytes(file);
    const doc = await openPdf(bytes);
    const js = jsdoc || await pdfjsDoc(bytes);
    const m = margins();
    const n = doc.getPageCount();
    const sel = $('#pages').value.trim() ? new Set(parseRanges($('#pages').value, n).flat()) : null;
    for (let i = 0; i < n; i++) {
      if (sel && !sel.has(i)) continue;
      ui.progress(i / n, 'Cropping…', `Page ${i + 1} of ${n}`);
      const vp = (await js.getPage(i + 1)).getViewport({ scale: 1 });
      const x0 = m.l * MM, y0 = m.t * MM, x1 = vp.width - m.r * MM, y1 = vp.height - m.b * MM;
      if (x1 - x0 < 10 || y1 - y0 < 10) throw new Error(`The margins are larger than page ${i + 1}.`);
      const [ax, ay] = vp.convertToPdfPoint(x0, y0), [bx, by] = vp.convertToPdfPoint(x1, y1);
      const rx = Math.min(ax, bx), ry = Math.min(ay, by), rw = Math.abs(ax - bx), rh = Math.abs(ay - by);
      const p = doc.getPage(i);
      p.setCropBox(rx, ry, rw, rh);
      p.setMediaBox(rx, ry, rw, rh);
    }
    return { title: 'PDF cropped', detail: sel ? `Cropped pages ${$('#pages').value.trim()}.` : `Cropped all ${n} pages.`, files: [{ name: baseName(file.name) + '_cropped.pdf', blob: pdfBlob(await doc.save()) }] };
  },
});
