// OCR with tesseract.js (v5). For PDFs, each page is rendered at 200 dpi and
// recognised; with "Searchable PDF" the recognised words are laid over the
// original page as an invisible text layer (Tesseract's text-only PDF output,
// embedded with pdf-lib), so the page itself is not altered.
import { createTool, segValue, $, $$ } from '../ui.js';
import { loadTesseract, loadPdfLib, readBytes, pdfjsDoc, renderPage, pdfBlob, baseName, isPdf, isImage, openPdf, placeOnPage, UserError } from '../lib.js';

const DPI = 200;
$$('input[name="lang"]').forEach((el) => el.addEventListener('change', () => tool.update()));
const langs = () => $$('input[name="lang"]:checked').map((el) => el.value).join('+');

const tool = createTool({
  multiple: false,
  accept: (f) => isPdf(f) || isImage(f),
  rejectMsg: 'Choose a PDF or an image (JPG, PNG, WebP).',
  goLabel: () => 'Run OCR',
  ready: () => langs().length > 0,
  async run([file], ui) {
    const wantPdf = segValue('out') === 'pdf';
    const Tesseract = await loadTesseract();
    let pageNo = 0, pageCount = 1;
    ui.progress(null, 'Loading OCR engine…', `Downloading language data (${langs().replace('+', ' + ')}); this is cached for next time.`);
    const worker = await Tesseract.createWorker(langs(), 1, {
      logger: (m) => {
        if (m.status === 'recognizing text' && pageNo) ui.progress((pageNo - 1 + m.progress) / pageCount, `Recognising page ${pageNo} of ${pageCount}`, '');
      },
    });
    try {
      const texts = [];
      const bytes = await readBytes(file);
      if (isImage(file) && !isPdf(file)) {
        pageNo = 1;
        await worker.setParameters({ user_defined_dpi: '300' });
        const r = await worker.recognize(file, { pdfTitle: baseName(file.name) }, { text: true, pdf: wantPdf });
        const files = [{ name: baseName(file.name) + '.txt', blob: new Blob([r.data.text], { type: 'text/plain;charset=utf-8' }) }];
        if (wantPdf) files.unshift({ name: baseName(file.name) + '_ocr.pdf', blob: pdfBlob(new Uint8Array(r.data.pdf)) });
        return done(r.data.text, files, 1);
      }
      const js = await pdfjsDoc(bytes);
      pageCount = js.numPages;
      const doc = wantPdf ? await openPdf(bytes) : null;
      await worker.setParameters({ user_defined_dpi: String(DPI) });
      for (let p = 1; p <= pageCount; p++) {
        pageNo = p;
        ui.progress((p - 1) / pageCount, `Recognising page ${p} of ${pageCount}`, 'Rendering page…');
        const page = await js.getPage(p);
        const canvas = await renderPage(page, DPI / 72);
        const r = await worker.recognize(canvas, { pdfTitle: 'OCR', pdfTextOnly: true }, { text: true, pdf: wantPdf });
        texts.push(`--- Page ${p} ---\n${r.data.text.trim()}`);
        if (doc && r.data.text.trim()) {
          const [layer] = await doc.embedPdf(new Uint8Array(r.data.pdf));
          const vp = page.getViewport({ scale: 1 });
          doc.getPage(p - 1).drawPage(layer, await placeOnPage(vp, { x: 0, y: 0, w: vp.width, h: vp.height }));
        }
        canvas.width = canvas.height = 0;
        page.cleanup();
      }
      const text = texts.join('\n\n');
      const files = [{ name: baseName(file.name) + '_ocr.txt', blob: new Blob([text], { type: 'text/plain;charset=utf-8' }) }];
      if (doc) files.unshift({ name: baseName(file.name) + '_ocr.pdf', blob: pdfBlob(await doc.save()) });
      return done(text, files, pageCount);
    } finally {
      await worker.terminate();
    }
  },
});

function done(text, files, pages) {
  const words = (text.replace(/--- Page \d+ ---/g, '').match(/\S+/g) || []).length;
  if (!words) throw new UserError('No text could be recognised. Check the language selection and that the scan is legible.');
  return { title: 'OCR complete', detail: `Recognised about ${words.toLocaleString()} words on ${pages} page${pages > 1 ? 's' : ''}.`, files, text: text.trim() };
}
