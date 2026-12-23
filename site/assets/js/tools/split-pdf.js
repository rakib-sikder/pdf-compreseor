// Split: by custom ranges, into chunks of N pages, or one file per page.
import { createTool, segValue, $, $$ } from '../ui.js';
import { loadPdfLib, readBytes, openPdf, pdfBlob, baseName, parseRanges, rangesText } from '../lib.js';

let total = 0;
const info = $('#pageinfo');
function syncMode() {
  const m = segValue('mode');
  $$('[data-mode]').forEach((el) => { el.hidden = el.dataset.mode !== m; });
}
document.addEventListener('segchange', syncMode);
syncMode();

createTool({
  multiple: false,
  goLabel: () => 'Split PDF',
  async onFiles(files) {
    total = 0;
    info.textContent = '';
    if (!files.length) return;
    try {
      const doc = await openPdf(await readBytes(files[0]));
      total = doc.getPageCount();
      info.textContent = `This PDF has ${total} page${total > 1 ? 's' : ''}.`;
    } catch (e) { info.textContent = e.message; }
  },
  async run([file], ui) {
    const { PDFDocument } = await loadPdfLib();
    const src = await openPdf(await readBytes(file));
    total = src.getPageCount();
    const mode = segValue('mode');
    let groups;
    if (mode === 'ranges') groups = parseRanges($('#ranges').value, total);
    else if (mode === 'every') {
      const n = Math.max(1, parseInt($('#every').value, 10) || 1);
      groups = [];
      for (let i = 0; i < total; i += n) groups.push([...Array(Math.min(n, total - i)).keys()].map((k) => i + k));
    } else groups = [...Array(total).keys()].map((i) => [i]);

    if (mode === 'ranges' && $('#merge-ranges').checked) groups = [groups.flat()];
    const base = baseName(file.name);
    const out = [];
    for (let g = 0; g < groups.length; g++) {
      ui.progress(g / groups.length, 'Splitting…', `Part ${g + 1} of ${groups.length}`);
      const doc = await PDFDocument.create();
      (await doc.copyPages(src, groups[g])).forEach((p) => doc.addPage(p));
      const label = groups[g].length === 1 ? `page-${groups[g][0] + 1}` : `pages-${rangesText(groups[g]).replace(/,/g, '_')}`;
      out.push({ name: `${base}_${label}.pdf`, blob: pdfBlob(await doc.save()), note: `${groups[g].length} page${groups[g].length > 1 ? 's' : ''}` });
    }
    return { title: `Split into ${out.length} file${out.length > 1 ? 's' : ''}`, detail: out.length > 1 ? 'Download them one by one or all together as a ZIP.' : '', files: out, zipName: `${base}_split.zip` };
  },
});
