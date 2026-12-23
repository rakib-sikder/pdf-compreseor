// Organize: every page of every added PDF in one grid. Drag (or use the arrow
// buttons) to reorder, rotate, delete, insert blank pages; then save.
import { createTool, PageGrid, pdfThumbs, $ } from '../ui.js';
import { loadPdfLib, readBytes, openPdf, pdfBlob, UserError } from '../lib.js';

const COLORS = ['#4fffb0', '#00c8ff', '#ffb84f', '#ff7ad9', '#b78bff', '#ff6b6b'];
const grid = new PageGrid($('#grid'), { mode: 'organize', onChange: () => { status(); tool.update(); } });
const loaded = new Map(); // File -> { bytes, pages }
let chain = Promise.resolve(); // file loads run one after another

function status() {
  const n = grid.items.length;
  $('#ws-status').textContent = n ? `${n} page${n > 1 ? 's' : ''}. Drag to reorder, or use the buttons on each page.` : '';
}

const tool = createTool({
  multiple: true,
  goLabel: () => 'Save organized PDF',
  ready: () => grid.items.length > 0,
  onFiles(files) { chain = chain.then(() => sync(files)); },
  onReset() { loaded.clear(); grid.set([]); },
  async run(files, ui) {
    await chain;
    return build(ui);
  },
});

async function sync(files) {
    $('#workspace').hidden = !files.length;
    // keep edits for files already loaded; append pages of new files
    for (const f of [...loaded.keys()]) if (!files.includes(f)) loaded.delete(f);
    grid.items = grid.items.filter((it) => it.blank || files.includes(it.file));
    for (let k = 0; k < files.length; k++) {
      const f = files[k];
      if (loaded.has(f)) continue;
      $('#ws-status').textContent = `Rendering "${f.name}"…`;
      try {
        const bytes = await readBytes(f);
        loaded.set(f, { bytes });
        const color = COLORS[k % COLORS.length];
        await pdfThumbs(bytes, {
          onPage: (p) => {
            grid.items.push({ file: f, page: p.index, canvas: p.canvas, rot: 0, w: p.w, h: p.h, color, label: files.length > 1 ? `${k + 1}.${p.index + 1}` : `${p.index + 1}` });
            grid.render();
          },
        });
      } catch (e) { tool.error(`${f.name}: ${e.message}`); loaded.delete(f); }
    }
    grid.render();
    status();
    tool.update();
}

async function build(ui) {
    const { PDFDocument, degrees } = await loadPdfLib();
    if (!grid.items.length) throw new UserError('There are no pages left to save.');
    const out = await PDFDocument.create();
    const docs = new Map();
    for (let i = 0; i < grid.items.length; i++) {
      const it = grid.items[i];
      ui.progress(i / grid.items.length, 'Building your PDF…');
      let page;
      if (it.blank) page = out.addPage([it.w, it.h]);
      else {
        if (!docs.has(it.file)) docs.set(it.file, await openPdf(loaded.get(it.file).bytes));
        [page] = await out.copyPages(docs.get(it.file), [it.page]);
        out.addPage(page);
      }
      if (it.rot) page.setRotation(degrees((page.getRotation().angle + it.rot) % 360));
    }
    const bytes = await out.save();
    return { title: 'Your PDF is ready', detail: `${grid.items.length} pages in the new order.`, files: [{ name: 'organized.pdf', blob: pdfBlob(bytes) }] };
}
$('#add-blank').addEventListener('click', () => {
  const last = grid.items[grid.items.length - 1];
  grid.items.push({ blank: true, rot: 0, w: last ? last.w : 595.28, h: last ? last.h : 841.89, label: 'Blank' });
  grid.render(); status(); tool.update();
});
