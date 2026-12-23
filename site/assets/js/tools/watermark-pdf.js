// Watermark: text (Helvetica, or rendered as an image for non-Latin scripts)
// or an image, with opacity, rotation and position / tiling.
import { createTool, segValue, $, $$ } from '../ui.js';
import { loadPdfLib, readBytes, openPdf, pdfBlob, baseName, hexToRgb, parseRanges, canvasBlob, UserError, visualFrame } from '../lib.js';

function syncType() { const t = segValue('wtype'); $$('[data-wtype]').forEach((el) => { el.hidden = el.dataset.wtype !== t; }); tool && tool.update(); }
document.addEventListener('segchange', syncType);
$('#wm-image').addEventListener('change', () => tool.update());
$('#wm-opacity').addEventListener('input', (e) => { $('#wm-opacity-v').textContent = Math.round(e.target.value * 100) + '%'; });

/* Positions as fractions of the page: [x, y] of the watermark centre. */
const POS = { 'top-left': [0.2, 0.85], 'top-center': [0.5, 0.85], 'top-right': [0.8, 0.85], 'middle-left': [0.2, 0.5], center: [0.5, 0.5],
  'middle-right': [0.8, 0.5], 'bottom-left': [0.2, 0.15], 'bottom-center': [0.5, 0.15], 'bottom-right': [0.8, 0.15] };

async function textAsPng(text, size, color) {
  const c = document.createElement('canvas');
  const ctx = c.getContext('2d');
  const px = size * 4;
  ctx.font = `bold ${px}px sans-serif`;
  c.width = Math.ceil(ctx.measureText(text).width) + 8;
  c.height = Math.ceil(px * 1.4);
  ctx.font = `bold ${px}px sans-serif`;
  ctx.fillStyle = color;
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 4, c.height / 2);
  return new Uint8Array(await (await canvasBlob(c)).arrayBuffer());
}

/* Centres for a tiled pattern, spaced by the rotated watermark's footprint; odd rows are offset. */
function tiles(pw, ph, w, h, cos, sin) {
  const fw = Math.abs(w * cos) + Math.abs(h * sin), fh = Math.abs(w * sin) + Math.abs(h * cos);
  const sx = fw * 0.9 + 40, sy = Math.max(fh * 0.6, h * 3) + 20;
  const a = [];
  for (let r = 0, y = sy / 2; y < ph + sy / 2; y += sy, r++) for (let x = (r % 2 ? sx / 2 : 0); x < pw + sx / 2; x += sx) a.push([x, y]);
  return a;
}

let tool;
tool = createTool({
  goLabel: (n) => (n > 1 ? `Watermark ${n} PDFs` : 'Add watermark'),
  zipName: 'watermarked-pdfs.zip',
  ready: () => (segValue('wtype') === 'image' ? $('#wm-image').files.length > 0 : $('#wm-text').value.trim().length > 0),
  async run(files, ui) {
    const { StandardFonts, rgb, degrees } = await loadPdfLib();
    const type = segValue('wtype');
    const opacity = +$('#wm-opacity').value, rot = +$('#wm-rot').value || 0, pos = $('#wm-pos').value;
    const size = +$('#wm-size').value || 48, scalePct = (+$('#wm-scale').value || 40) / 100;
    const text = $('#wm-text').value.trim();
    const latin = /^[\x20-\x7e\xa0-\xff]*$/.test(text);
    const imgFile = $('#wm-image').files[0];
    const imgBytes = type === 'image' ? await readBytes(imgFile) : !latin ? await textAsPng(text, size, $('#wm-color').value) : null;
    const out = [];
    for (let i = 0; i < files.length; i++) {
      ui.progress(i / files.length, 'Adding watermark…', files[i].name);
      const doc = await openPdf(await readBytes(files[i]));
      const font = await doc.embedFont(StandardFonts.HelveticaBold);
      let img = null;
      if (imgBytes) {
        try { img = imgBytes[0] === 0xff ? await doc.embedJpg(imgBytes) : await doc.embedPng(imgBytes); }
        catch (_) { throw new UserError('The watermark image must be a JPG or PNG file.'); }
      }
      const pages = doc.getPages();
      const sel = $('#pages').value.trim() ? new Set(parseRanges($('#pages').value, pages.length).flat()) : null;
      pages.forEach((page, k) => {
        if (sel && !sel.has(k)) return;
        const { W: pw, H: ph, map, angle } = visualFrame(page);
        let w, h;
        if (img) {
          if (type === 'image') { w = pw * scalePct; h = w * img.height / img.width; }
          else { h = size * 1.4; w = h * img.width / img.height; }
        } else { w = font.widthOfTextAtSize(text, size); h = font.heightAtSize(size, { descender: false }); }
        const t = (rot * Math.PI) / 180, cos = Math.cos(t), sin = Math.sin(t);
        const centres = pos === 'tile' ? tiles(pw, ph, w, h, cos, sin) : [[POS[pos][0] * pw, POS[pos][1] * ph]];
        for (const [cx, cy] of centres) {
          // place so that the rotated box is centred on (cx, cy)
          const [x, y] = map(cx - (w / 2) * cos + (h / 2) * sin, cy - (w / 2) * sin - (h / 2) * cos);
          const r = degrees(rot + angle);
          if (img) page.drawImage(img, { x, y, width: w, height: h, rotate: r, opacity });
          else page.drawText(text, { x, y, size, font, color: rgb(...hexToRgb($('#wm-color').value)), rotate: r, opacity });
        }
      });
      out.push({ name: baseName(files[i].name) + '_watermarked.pdf', blob: pdfBlob(await doc.save()) });
    }
    return { title: 'Watermark added', detail: `Watermarked ${out.length} file${out.length > 1 ? 's' : ''}.`, files: out };
  },
});
$('#wm-text').addEventListener('input', () => tool.update());
syncType();
