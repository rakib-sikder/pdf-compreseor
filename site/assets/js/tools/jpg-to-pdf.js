// Images to PDF. JPEG and PNG are embedded as-is (no re-compression); other
// formats (WebP, GIF, BMP, AVIF…) are decoded by the browser and stored as PNG.
import { createTool, segValue, $ } from '../ui.js';
import { loadPdfLib, pdfBlob, baseName, isImage, readBytes } from '../lib.js';

const SIZES = { a4: [595.28, 841.89], letter: [612, 792] };
const MM = 72 / 25.4;

async function embed(doc, file) {
  const bytes = await readBytes(file);
  const sig = bytes.slice(0, 4);
  if (sig[0] === 0xff && sig[1] === 0xd8) return doc.embedJpg(bytes);
  if (sig[0] === 0x89 && sig[1] === 0x50) return doc.embedPng(bytes);
  const bmp = await createImageBitmap(file);
  const c = document.createElement('canvas');
  c.width = bmp.width; c.height = bmp.height;
  c.getContext('2d').drawImage(bmp, 0, 0);
  const blob = await new Promise((r) => c.toBlob(r, 'image/png'));
  return doc.embedPng(new Uint8Array(await blob.arrayBuffer()));
}

createTool({
  accept: isImage,
  sortable: true,
  rejectMsg: 'Only image files (JPG, PNG, WebP, GIF, BMP) can be converted here.',
  goLabel: (n) => (n > 1 ? `Convert ${n} images to PDF` : 'Convert to PDF'),
  zipName: 'images-pdf.zip',
  async run(files, ui) {
    const { PDFDocument } = await loadPdfLib();
    const size = segValue('size'), orient = segValue('orient'), margin = +segValue('margin') * MM;
    const separate = $('#separate').checked;
    const out = [];
    let doc = await PDFDocument.create();
    for (let i = 0; i < files.length; i++) {
      ui.progress(i / files.length, 'Converting…', files[i].name);
      let img;
      try { img = await embed(doc, files[i]); } catch (e) { throw new Error(`"${files[i].name}" could not be read as an image.`); }
      let pw, ph;
      if (size === 'fit') { pw = img.width * 0.75 + margin * 2; ph = img.height * 0.75 + margin * 2; }
      else {
        [pw, ph] = SIZES[size];
        const land = orient === 'landscape' || (orient === 'auto' && img.width > img.height);
        if (land) [pw, ph] = [ph, pw];
      }
      const page = doc.addPage([pw, ph]);
      const aw = pw - margin * 2, ah = ph - margin * 2;
      const s = Math.min(aw / img.width, ah / img.height);
      const w = img.width * s, h = img.height * s;
      page.drawImage(img, { x: (pw - w) / 2, y: (ph - h) / 2, width: w, height: h });
      if (separate) {
        out.push({ name: baseName(files[i].name) + '.pdf', blob: pdfBlob(await doc.save()) });
        doc = await PDFDocument.create();
      }
    }
    if (!separate) out.push({ name: files.length === 1 ? baseName(files[0].name) + '.pdf' : 'images.pdf', blob: pdfBlob(await doc.save()) });
    return { title: separate ? `${out.length} PDFs created` : 'Your PDF is ready', detail: `${files.length} image${files.length > 1 ? 's' : ''} converted.`, files: out };
  },
});
