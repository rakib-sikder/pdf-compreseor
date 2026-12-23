// PDF to JPG/PNG with pdf.js: render each page at the chosen DPI, or pull out
// the embedded images as they are drawn.
import { createTool, segValue } from '../ui.js';
import { readBytes, pdfjsDoc, renderPage, canvasBlob, baseName, loadPdfjs, UserError } from '../lib.js';

async function extractImages(doc, base, fmt, ui) {
  const { OPS } = await loadPdfjs();
  const out = [];
  const seen = new Set(), hashes = new Set();
  for (let p = 1; p <= doc.numPages; p++) {
    ui.progress((p - 1) / doc.numPages, 'Extracting images…', `Page ${p} of ${doc.numPages}`);
    const page = await doc.getPage(p);
    const ops = await page.getOperatorList();
    let k = 0;
    for (let i = 0; i < ops.fnArray.length; i++) {
      if (ops.fnArray[i] !== OPS.paintImageXObject) continue;
      const name = ops.argsArray[i][0];
      if (seen.has(name)) continue;
      seen.add(name);
      const img = await new Promise((r) => (name.startsWith('g_') ? page.commonObjs : page.objs).get(name, r));
      if (!img) continue;
      const c = document.createElement('canvas');
      c.width = img.width; c.height = img.height;
      const ctx = c.getContext('2d');
      if (img.bitmap) ctx.drawImage(img.bitmap, 0, 0);
      else if (img.data) {
        const id = ctx.createImageData(img.width, img.height);
        const src = img.data, n = img.width * img.height;
        if (src.length === n * 4) id.data.set(src);
        else if (src.length === n * 3) for (let j = 0, q = 0; j < n; j++) { id.data[q++] = src[j * 3]; id.data[q++] = src[j * 3 + 1]; id.data[q++] = src[j * 3 + 2]; id.data[q++] = 255; }
        else continue;
        ctx.putImageData(id, 0, 0);
      } else continue;
      if (img.width < 8 || img.height < 8) continue;
      // the same image can be drawn on several pages under different names
      const digest = Array.from(new Uint8Array(await crypto.subtle.digest('SHA-1', ctx.getImageData(0, 0, c.width, c.height).data))).join(',');
      if (hashes.has(digest)) continue;
      hashes.add(digest);
      const blob = await canvasBlob(c, fmt === 'png' ? 'image/png' : 'image/jpeg', 0.92);
      out.push({ name: `${base}_p${p}_img${++k}.${fmt}`, blob, note: `${img.width}×${img.height}px` });
    }
    page.cleanup();
  }
  return out;
}

createTool({
  goLabel: (n) => (n > 1 ? `Convert ${n} PDFs` : 'Convert to images'),
  zipName: 'pdf-images.zip',
  async run(files, ui) {
    const fmt = segValue('fmt'), dpi = +segValue('dpi'), mode = segValue('mode');
    const type = fmt === 'png' ? 'image/png' : 'image/jpeg';
    const out = [];
    for (const f of files) {
      const base = baseName(f.name);
      const doc = await pdfjsDoc(await readBytes(f));
      if (mode === 'images') { out.push(...await extractImages(doc, base, fmt, ui)); continue; }
      for (let p = 1; p <= doc.numPages; p++) {
        ui.progress((p - 1) / doc.numPages, `Rendering ${f.name}`, `Page ${p} of ${doc.numPages}`);
        const page = await doc.getPage(p);
        const canvas = await renderPage(page, dpi / 72);
        out.push({ name: doc.numPages > 1 ? `${base}_page-${p}.${fmt}` : `${base}.${fmt}`, blob: await canvasBlob(canvas, type, 0.92), note: `${canvas.width}×${canvas.height}px` });
        canvas.width = canvas.height = 0;
        page.cleanup();
      }
      doc.destroy();
    }
    if (!out.length) throw new UserError('No embedded images were found in this PDF. Try "Convert pages" instead.');
    return { title: `${out.length} image${out.length > 1 ? 's' : ''} created`, detail: out.length > 1 ? 'Download them one by one or all together as a ZIP.' : '', files: out };
  },
});
