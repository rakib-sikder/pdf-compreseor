// Shared by Remove pages / Extract pages / Rotate: thumbnail grid whose
// selection is mirrored in a "pages" text box (and vice versa).
import { PageGrid, pdfThumbs, $ } from '../ui.js';
import { readBytes, parseRanges, rangesText } from '../lib.js';

export function pagePicker({ selLabel, onChange = () => {} }) {
  const grid = new PageGrid($('#grid'), { mode: 'select', selLabel, onChange: () => { box.value = rangesText(selected()); onChange(); } });
  const box = $('#pages');
  const ws = $('#workspace');
  let total = 0, token = 0;
  const selected = () => grid.items.map((it, i) => (it.selected ? i : -1)).filter((i) => i >= 0);
  box.addEventListener('input', () => {
    let set = new Set();
    try { if (box.value.trim()) set = new Set(parseRanges(box.value, total).flat()); box.classList.remove('invalid'); }
    catch (_) { box.classList.add('invalid'); }
    grid.items.forEach((it, i) => { it.selected = set.has(i); });
    grid.render();
    onChange();
  });
  return {
    grid,
    get total() { return total; },
    selected,
    async load(file) {
      const my = ++token;
      grid.set([]);
      box.value = '';
      total = 0;
      ws.hidden = !file;
      if (!file) return;
      $('#ws-status').textContent = 'Rendering page previews…';
      const items = [];
      const { pages } = await pdfThumbs(await readBytes(file), {
        onPage: (p, i, n) => {
          if (my !== token) return;
          total = n;
          items.push({ canvas: p.canvas, rot: 0, w: p.w, h: p.h });
          grid.set(items);
          $('#ws-status').textContent = i < n ? `Rendering page previews… ${i}/${n}` : `${n} pages — click pages to select them.`;
        },
      });
      total = pages.length;
    },
  };
}
