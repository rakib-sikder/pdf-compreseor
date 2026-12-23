import { createTool } from '../ui.js';
import { readBytes, openPdf, pdfBlob, baseName, parseRanges, UserError } from '../lib.js';
import { pagePicker } from './pagepick.js';

const pick = pagePicker({ selLabel: 'Remove', onChange: () => tool.update() });
pick.grid.el.classList.add('remove-mode');
const tool = createTool({
  multiple: false,
  goLabel: () => 'Remove pages',
  ready: () => pick.total > 0 && pick.selected().length > 0,
  onFiles: (files) => pick.load(files[0]).catch((e) => tool.error(e.message)).finally(() => tool.update()),
  async run([file], ui) {
    const doc = await openPdf(await readBytes(file));
    const total = doc.getPageCount();
    const del = [...new Set(parseRanges(document.getElementById('pages').value, total).flat())].sort((a, b) => b - a);
    if (del.length >= total) throw new UserError('You cannot remove every page — keep at least one.');
    ui.progress(0.5, 'Removing pages…');
    del.forEach((i) => doc.removePage(i));
    const bytes = await doc.save();
    return { title: `${del.length} page${del.length > 1 ? 's' : ''} removed`, detail: `${total - del.length} pages remain.`, files: [{ name: baseName(file.name) + '_edited.pdf', blob: pdfBlob(bytes) }] };
  },
});
