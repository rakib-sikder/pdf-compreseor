// Merge: copy every page of every file, in list order, into one new PDF.
import { createTool } from '../ui.js';
import { loadPdfLib, readBytes, openPdf, pdfBlob } from '../lib.js';

createTool({
  sortable: true,
  min: 2,
  goLabel: (n) => (n > 1 ? `Merge ${n} PDFs` : 'Merge PDF'),
  async run(files, ui) {
    const { PDFDocument } = await loadPdfLib();
    const out = await PDFDocument.create();
    let pages = 0;
    for (let i = 0; i < files.length; i++) {
      ui.progress(i / files.length, 'Merging…', `Adding "${files[i].name}"…`);
      const src = await openPdf(await readBytes(files[i]));
      const copied = await out.copyPages(src, src.getPageIndices());
      copied.forEach((p) => out.addPage(p));
      pages += copied.length;
    }
    ui.progress(1, 'Saving…');
    const bytes = await out.save();
    return { title: `${files.length} PDFs merged`, detail: `The new document has ${pages} pages.`, files: [{ name: 'merged.pdf', blob: pdfBlob(bytes) }] };
  },
});
