import { createTool, $ } from '../ui.js';
import { loadPdfLib, readBytes, openPdf, pdfBlob, baseName, hexToRgb, visualFrame } from '../lib.js';

const preset = $('#preset'), fmt = $('#format');
preset.addEventListener('change', () => { if (preset.value) fmt.value = preset.value; });

createTool({
  goLabel: (n) => (n > 1 ? `Number ${n} PDFs` : 'Add page numbers'),
  zipName: 'numbered-pdfs.zip',
  async run(files, ui) {
    const { StandardFonts, rgb, degrees } = await loadPdfLib();
    const pos = $('#pos').value, size = +$('#size').value || 12, start = parseInt($('#start').value, 10) || 1;
    const from = Math.max(1, parseInt($('#from').value, 10) || 1), margin = (+$('#margin').value || 10) * 72 / 25.4;
    const color = rgb(...hexToRgb($('#color').value));
    const template = fmt.value || '{n}';
    const out = [];
    for (let i = 0; i < files.length; i++) {
      ui.progress(i / files.length, 'Numbering pages…', files[i].name);
      const doc = await openPdf(await readBytes(files[i]));
      const font = await doc.embedFont(StandardFonts.Helvetica);
      const pages = doc.getPages();
      const total = pages.length - from + start;
      pages.forEach((page, k) => {
        if (k + 1 < from) return;
        const text = template.replace(/\{n\}/g, k + 1 - from + start).replace(/\{total\}/g, total)
          .replace(/[^\x20-\x7e\xa0-\xff]/g, '');
        const { W, H, map, angle } = visualFrame(page);
        const w = font.widthOfTextAtSize(text, size);
        const [v, h] = pos.split('-');
        const [x, y] = map(h === 'left' ? margin : h === 'right' ? W - margin - w : (W - w) / 2, v === 'top' ? H - margin - size : margin);
        page.drawText(text, { x, y, size, font, color, rotate: degrees(angle) });
      });
      out.push({ name: baseName(files[i].name) + '_numbered.pdf', blob: pdfBlob(await doc.save()) });
    }
    return { title: 'Page numbers added', detail: `Numbered ${out.length} file${out.length > 1 ? 's' : ''}.`, files: out };
  },
});
