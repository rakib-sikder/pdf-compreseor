/*
 * Generic tool controller: dropzone, file list (optionally sortable), progress,
 * error and result panels. Each tool page supplies `run()` and its own options.
 */
import { fmtBytes, download, zipBlob, UserError, isPdf, pdfjsDoc, renderPage } from './lib.js';

export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
export const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const ICON = {
  pdf: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z"/></svg>',
  up: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M4.5 15.75l7.5-7.5 7.5 7.5"/></svg>',
  down: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5"/></svg>',
  x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/></svg>',
  dl: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3"/></svg>',
  rot: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M16.023 9.348h4.992V4.356M20.015 9.348A8.25 8.25 0 105.64 18.36"/></svg>',
  left: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5"/></svg>',
  right: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5"/></svg>',
  plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15"/></svg>',
};
export { ICON };

/* HTML5 drag-and-drop reordering for the children of `container`. */
export function makeSortable(container, itemSel, onMove) {
  let from = null;
  container.addEventListener('dragstart', (e) => {
    const it = e.target.closest(itemSel);
    if (!it) return;
    from = +it.dataset.i;
    it.classList.add('dragging');
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', String(from));
  });
  container.addEventListener('dragend', (e) => {
    const it = e.target.closest(itemSel);
    if (it) it.classList.remove('dragging');
    $$('.drop-target', container).forEach((x) => x.classList.remove('drop-target'));
  });
  container.addEventListener('dragover', (e) => {
    const it = e.target.closest(itemSel);
    if (from === null || !it) return;
    e.preventDefault();
    $$('.drop-target', container).forEach((x) => x !== it && x.classList.remove('drop-target'));
    it.classList.add('drop-target');
  });
  container.addEventListener('drop', (e) => {
    const it = e.target.closest(itemSel);
    if (from === null || !it) return;
    e.preventDefault();
    e.stopPropagation();
    const to = +it.dataset.i;
    const f = from;
    from = null;
    if (f !== to) onMove(f, to);
  });
}

export const moveItem = (arr, from, to) => { const [x] = arr.splice(from, 1); arr.splice(to, 0, x); return arr; };

export function createTool(cfg) {
  cfg = { multiple: true, sortable: false, min: 1, accept: isPdf, zipName: 'pdfshrink-files.zip', ...cfg };
  const root = $('#tool');
  const input = $('#file-input');
  const dz = $('#dz');
  const list = $('#files');
  const go = $('#go');
  const prog = $('#progress');
  const result = $('#result');
  const errEl = $('#tool-error');
  let items = [];
  let running = false;
  let uid = 0;

  const api = {
    get files() { return items.map((x) => x.file); },
    get running() { return running; },
    update,
    add,
    reset,
    error: showError,
    clearError: () => { errEl.hidden = true; },
    progress(frac, label, msg) {
      prog.hidden = false;
      const fill = $('.fill', prog);
      if (label != null) $('.prog-lbl', prog).textContent = label;
      if (msg != null) $('.stat-msg', prog).textContent = msg;
      if (frac == null) { fill.classList.add('pulse'); fill.style.width = ''; $('.prog-pct', prog).textContent = ''; }
      else { fill.classList.remove('pulse'); fill.style.width = (frac * 100).toFixed(1) + '%'; $('.prog-pct', prog).textContent = Math.round(frac * 100) + '%'; }
    },
    status(msg) { $('.stat-msg', prog).textContent = msg; },
    setGoLabel(txt) { $('.go-lbl', go).textContent = txt; },
    showResult,
  };

  function showError(msg) {
    errEl.textContent = msg;
    errEl.hidden = false;
  }

  function add(fileList) {
    const arr = [...fileList];
    const ok = arr.filter(cfg.accept);
    errEl.hidden = true;
    if (ok.length < arr.length) showError(cfg.rejectMsg || 'Some files were skipped because this tool does not accept that file type.');
    if (!ok.length) return;
    if (!cfg.multiple) items = [];
    for (const f of cfg.multiple ? ok : ok.slice(0, 1)) items.push({ id: uid++, file: f });
    result.hidden = true;
    renderList();
    cfg.onFiles && cfg.onFiles(api.files);
    update();
  }

  function renderList() {
    root.classList.toggle('has-files', items.length > 0);
    list.innerHTML = '';
    items.forEach((it, i) => {
      const li = document.createElement('li');
      li.className = 'frow';
      li.dataset.i = i;
      if (cfg.sortable && items.length > 1) li.draggable = true;
      const isImg = /^image\//.test(it.file.type);
      if (isImg && !it.url) it.url = URL.createObjectURL(it.file);
      li.innerHTML = `
        <span class="fthumb">${isImg ? `<img src="${it.url}" alt="" width="34" height="34">` : ICON.pdf}</span>
        <span class="finfo"><span class="fname">${esc(it.file.name)}</span><span class="fmeta">${fmtBytes(it.file.size)}${it.note ? ' · ' + esc(it.note) : ''}</span></span>
        ${cfg.sortable && items.length > 1 ? `<button type="button" class="icon-btn" data-act="up" aria-label="Move ${esc(it.file.name)} up" ${i === 0 ? 'disabled' : ''}>${ICON.up}</button>
        <button type="button" class="icon-btn" data-act="down" aria-label="Move ${esc(it.file.name)} down" ${i === items.length - 1 ? 'disabled' : ''}>${ICON.down}</button>` : ''}
        <button type="button" class="icon-btn danger" data-act="rm" aria-label="Remove ${esc(it.file.name)}">${ICON.x}</button>`;
      list.appendChild(li);
    });
  }

  list.addEventListener('click', (e) => {
    const b = e.target.closest('button[data-act]');
    if (!b || running) return;
    const i = +b.closest('.frow').dataset.i;
    const act = b.dataset.act;
    if (act === 'rm') { const [x] = items.splice(i, 1); if (x.url) URL.revokeObjectURL(x.url); }
    else if (act === 'up' && i > 0) moveItem(items, i, i - 1);
    else if (act === 'down' && i < items.length - 1) moveItem(items, i, i + 1);
    result.hidden = true;
    renderList();
    cfg.onFiles && cfg.onFiles(api.files);
    update();
  });
  if (cfg.sortable) makeSortable(list, '.frow', (f, t) => { moveItem(items, f, t); renderList(); cfg.onFiles && cfg.onFiles(api.files); });

  function update() {
    const n = items.length;
    let ready = n >= cfg.min && !running;
    if (ready && cfg.ready) ready = cfg.ready(api.files) !== false;
    go.disabled = !ready;
    if (cfg.goLabel) api.setGoLabel(cfg.goLabel(n));
  }

  function reset() {
    items.forEach((x) => x.url && URL.revokeObjectURL(x.url));
    items = [];
    renderList();
    result.hidden = true;
    prog.hidden = true;
    errEl.hidden = true;
    cfg.onReset && cfg.onReset();
    cfg.onFiles && cfg.onFiles([]);
    update();
    dz.scrollIntoView({ block: 'nearest' });
  }

  function showResult(res) {
    const out = $('#outputs');
    out.innerHTML = '';
    $('#sum-title').textContent = res.title || 'Done!';
    $('#sum-detail').textContent = res.detail || '';
    for (const f of res.files || []) {
      const li = document.createElement('li');
      li.className = 'orow';
      const url = URL.createObjectURL(f.blob);
      li.innerHTML = `<span class="finfo"><span class="fname">${esc(f.name)}</span><span class="fmeta">${fmtBytes(f.blob.size)}${f.note ? ' · ' + esc(f.note) : ''}</span></span>
        <a class="btn btn-sm" href="${url}" download="${esc(f.name)}">${ICON.dl}<span>Download</span></a>`;
      out.appendChild(li);
    }
    const zipBtn = $('#dl-zip');
    const many = (res.files || []).length > 1;
    zipBtn.hidden = !many;
    zipBtn.onclick = many ? async () => {
      zipBtn.disabled = true;
      try { download(await zipBlob(res.files), res.zipName || cfg.zipName); } finally { zipBtn.disabled = false; }
    } : null;
    const tw = $('#text-out');
    if (tw) {
      tw.hidden = res.text == null;
      if (res.text != null) $('#text-area').value = res.text;
    }
    result.hidden = false;
    result.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  // Dropzone: the <label> covering it opens the file picker natively.
  input.addEventListener('change', () => { add(input.files); input.value = ''; });
  ['dragenter', 'dragover'].forEach((t) => dz.addEventListener(t, (e) => { if (e.dataTransfer && [...e.dataTransfer.types].includes('Files')) { e.preventDefault(); dz.classList.add('over'); } }));
  dz.addEventListener('dragleave', () => dz.classList.remove('over'));
  dz.addEventListener('drop', (e) => { e.preventDefault(); dz.classList.remove('over'); add(e.dataTransfer.files); });
  // Allow dropping files anywhere on the tool card too.
  root.addEventListener('dragover', (e) => { if (e.dataTransfer && [...e.dataTransfer.types].includes('Files')) e.preventDefault(); });
  root.addEventListener('drop', (e) => { if (e.dataTransfer && e.dataTransfer.files.length) { e.preventDefault(); add(e.dataTransfer.files); } });

  $('#reset').addEventListener('click', reset);
  const copyBtn = $('#copy-text');
  if (copyBtn) copyBtn.addEventListener('click', async () => {
    const ta = $('#text-area');
    try { await navigator.clipboard.writeText(ta.value); } catch (_) { ta.select(); document.execCommand('copy'); }
    copyBtn.textContent = 'Copied!';
    setTimeout(() => { copyBtn.textContent = 'Copy text'; }, 1500);
  });

  go.addEventListener('click', async () => {
    if (running || go.disabled) return;
    errEl.hidden = true;
    result.hidden = true;
    running = true;
    update();
    api.progress(null, 'Working…', '');
    try {
      const res = await cfg.run(api.files, api);
      if (res) showResult(res);
    } catch (e) {
      if (!(e instanceof UserError)) console.warn(e);
      showError(e instanceof UserError ? e.message : 'Something went wrong: ' + (e && e.message || e));
    } finally {
      running = false;
      prog.hidden = true;
      update();
    }
  });

  update();
  return api;
}

/* Radio-like button groups: <div class="seg" data-name="x"><button data-v="..."> */
export function segValue(name) {
  const b = $(`.seg[data-name="${name}"] [aria-pressed="true"]`);
  return b ? b.dataset.v : null;
}
document.addEventListener('click', (e) => {
  const b = e.target.closest('.seg button');
  if (!b) return;
  const seg = b.closest('.seg');
  $$('button', seg).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
  seg.dispatchEvent(new CustomEvent('segchange', { bubbles: true, detail: b.dataset.v }));
});

/* Render thumbnails for every page of a PDF. Returns pdf.js doc + page infos. */
export async function pdfThumbs(bytes, { width = 140, onPage } = {}) {
  const doc = await pdfjsDoc(bytes);
  const pages = [];
  for (let i = 1; i <= doc.numPages; i++) {
    const page = await doc.getPage(i);
    const vp = page.getViewport({ scale: 1 });
    const canvas = await renderPage(page, Math.min(2, (width * (window.devicePixelRatio > 1 ? 2 : 1)) / vp.width));
    const info = { canvas, w: vp.width, h: vp.height, rotate: page.rotate, index: i - 1 };
    pages.push(info);
    onPage && onPage(info, i, doc.numPages);
    page.cleanup();
  }
  return { doc, pages };
}

/*
 * Page thumbnail grid. mode "select": each card toggles `selected`.
 * mode "organize": cards can be dragged, rotated, deleted, blank inserted.
 * items: { canvas|null (blank), rot, selected, label, color }
 */
export class PageGrid {
  constructor(el, { mode = 'select', selLabel = 'Selected', onChange = () => {} } = {}) {
    this.el = el;
    this.mode = mode;
    this.selLabel = selLabel;
    this.onChange = onChange;
    this.items = [];
    el.classList.add('pgrid', 'pgrid-' + mode);
    el.addEventListener('click', (e) => this.click(e));
    if (mode === 'organize') makeSortable(el, '.pg-card', (f, t) => { moveItem(this.items, f, t); this.render(); this.onChange(); });
  }
  set(items) { this.items = items; this.render(); }
  click(e) {
    const card = e.target.closest('.pg-card');
    if (!card) return;
    const i = +card.dataset.i;
    const it = this.items[i];
    const b = e.target.closest('button[data-act]');
    const act = b ? b.dataset.act : (this.mode === 'select' ? 'toggle' : null);
    if (!act) return;
    if (act === 'toggle') it.selected = !it.selected;
    else if (act === 'rot') it.rot = (it.rot + 90) % 360;
    else if (act === 'del') this.items.splice(i, 1);
    else if (act === 'left' && i > 0) moveItem(this.items, i, i - 1);
    else if (act === 'right' && i < this.items.length - 1) moveItem(this.items, i, i + 1);
    else if (act === 'blank') this.items.splice(i + 1, 0, { blank: true, rot: 0, w: it.w, h: it.h, label: 'Blank' });
    this.render();
    this.onChange();
  }
  render() {
    const el = this.el;
    el.innerHTML = '';
    this.items.forEach((it, i) => {
      const li = document.createElement('li');
      li.className = 'pg-card' + (it.selected ? ' sel' : '') + (it.blank ? ' blank' : '');
      li.dataset.i = i;
      if (it.color) li.style.setProperty('--file', it.color);
      const n = i + 1;
      const thumb = document.createElement('div');
      thumb.className = 'pg-thumb';
      const vis = it.canvas || Object.assign(document.createElement('div'), { className: 'pg-blank' });
      if (it.blank) { vis.style.aspectRatio = `${it.w} / ${it.h}`; }
      const r = this.displayRot ? this.displayRot(it) : it.rot;
      vis.style.transform = r ? `rotate(${r}deg)` : '';
      thumb.appendChild(vis);
      if (this.mode === 'select') {
        li.innerHTML = `<button type="button" class="pg-hit" aria-pressed="${!!it.selected}" aria-label="Page ${it.label || n}"></button>`;
        li.firstChild.appendChild(thumb);
        li.insertAdjacentHTML('beforeend', `<span class="pg-num">${esc(it.label || n)}</span><span class="pg-badge" aria-hidden="true">${esc(this.selLabel)}</span>`);
      } else {
        li.draggable = true;
        li.appendChild(thumb);
        li.insertAdjacentHTML('beforeend', `<span class="pg-num">${esc(it.label || n)}</span>
          <div class="pg-tools">
            <button type="button" data-act="left" aria-label="Move page ${n} left" ${i === 0 ? 'disabled' : ''}>${ICON.left}</button>
            <button type="button" data-act="rot" aria-label="Rotate page ${n}">${ICON.rot}</button>
            <button type="button" data-act="blank" aria-label="Insert blank page after page ${n}">${ICON.plus}</button>
            <button type="button" data-act="del" aria-label="Delete page ${n}">${ICON.x}</button>
            <button type="button" data-act="right" aria-label="Move page ${n} right" ${i === this.items.length - 1 ? 'disabled' : ''}>${ICON.right}</button>
          </div>`);
      }
      el.appendChild(li);
    });
  }
}
