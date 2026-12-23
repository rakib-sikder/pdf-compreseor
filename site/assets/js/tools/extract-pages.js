import { createTool, $ } from '../ui.js';
import { loadPdfLib, readBytes, openPdf, pdfBlob, baseName, parseRanges } from '../lib.js';
import { pagePicker } from './pagepick.js';

const pick = pagePicker({ selLabel: 'Extract', onChange: () => tool.update() });
const tool = createTool({
  multiple: false,
  goLabel: () => 'Extract pages',
  ready: () => pick.total > 0 && pick.selected().length > 0,
  onFiles: (files) => pick.load(files[0]).catch((e) => tool.error(e.message)).finally(() => tool.update()),
  async run([file], ui) {
    const { PDFDocument } = await loadPdfLib();
    const src = await openPdf(await readBytes(file));
    const idx = parseRanges($('#pages').value, src.getPageCount()).flat();
    const base = baseName(file.name);
    const out = [];
    const groups = $('#separate').checked ? idx.map((i) => [i]) : [idx];
    for (let g = 0; g < groups.length; g++) {
      ui.progress(g / groups.length, 'Extracting…');
      const doc = await PDFDocument.create();
      (await doc.copyPages(src, groups[g])).forEach((p) => doc.addPage(p));
      out.push({ name: groups.length > 1 ? `${base}_page-${groups[g][0] + 1}.pdf` : `${base}_extracted.pdf`, blob: pdfBlob(await doc.save()) });
    }
    return { title: `${idx.length} page${idx.length > 1 ? 's' : ''} extracted`, detail: groups.length > 1 ? 'Each page is its own PDF.' : 'Saved as a new PDF.', files: out, zipName: `${base}_pages.zip` };
  },
});
