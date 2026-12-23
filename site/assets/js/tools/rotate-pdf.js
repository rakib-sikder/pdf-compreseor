// Rotate: adds to each page's /Rotate. With one file, thumbnails let you pick
// pages (none selected = all pages); with several files, all pages rotate.
import { createTool, segValue, $ } from '../ui.js';
import { loadPdfLib, readBytes, openPdf, pdfBlob, baseName, parseRanges } from '../lib.js';
import { pagePicker } from './pagepick.js';

const pick = pagePicker({ selLabel: 'Rotate', onChange: () => preview() });
pick.grid.displayRot = (it) => (pick.selected().length === 0 || it.selected ? +segValue('angle') : 0);
function preview() { pick.grid.render(); }
document.addEventListener('segchange', preview);

const tool = createTool({
  goLabel: (n) => (n > 1 ? `Rotate ${n} PDFs` : 'Rotate PDF'),
  zipName: 'rotated-pdfs.zip',
  onFiles(files) {
    $('#pages-field').hidden = files.length > 1;
    pick.load(files.length === 1 ? files[0] : null).catch((e) => tool.error(e.message));
  },
  async run(files, ui) {
    const { degrees } = await loadPdfLib();
    const angle = +segValue('angle');
    const sel = $('#pages').value.trim();
    const out = [];
    for (let i = 0; i < files.length; i++) {
      ui.progress(i / files.length, 'Rotating…', files[i].name);
      const doc = await openPdf(await readBytes(files[i]));
      const pages = doc.getPages();
      const idx = files.length === 1 && sel ? new Set(parseRanges(sel, pages.length).flat()) : null;
      pages.forEach((p, k) => {
        if (!idx || idx.has(k)) p.setRotation(degrees((p.getRotation().angle + angle) % 360));
      });
      out.push({ name: baseName(files[i].name) + '_rotated.pdf', blob: pdfBlob(await doc.save()) });
    }
    return { title: `${out.length} PDF${out.length > 1 ? 's' : ''} rotated`, detail: `Rotated ${sel && files.length === 1 ? 'pages ' + sel : 'all pages'} by ${angle}° clockwise.`, files: out };
  },
});
