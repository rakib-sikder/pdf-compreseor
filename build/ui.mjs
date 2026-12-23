// Server-rendered tool UI (options panels). The ids here are what the scripts
// in site/assets/js/tools/*.js look for.

export const seg = (name, label, options, def) => `
      <fieldset class="field">
        <legend>${label}</legend>
        <div class="seg" data-name="${name}">${options.map(([v, l, sub]) => `
          <button type="button" data-v="${v}" aria-pressed="${v === def}">${l}${sub ? `<small>${sub}</small>` : ''}</button>`).join('')}
        </div>
      </fieldset>`;

export const input = (id, label, attrs = '', hint = '') => `
      <div class="field">
        <label for="${id}">${label}</label>
        <input id="${id}" ${attrs}>${hint ? `<p class="hint">${hint}</p>` : ''}
      </div>`;

export const select = (id, label, options, def) => `
      <div class="field">
        <label for="${id}">${label}</label>
        <select id="${id}">${options.map(([v, l]) => `<option value="${v}"${v === def ? ' selected' : ''}>${l}</option>`).join('')}</select>
      </div>`;

export const check = (id, label, checked = false) => `
      <label class="check"><input type="checkbox" id="${id}"${checked ? ' checked' : ''}> <span>${label}</span></label>`;

const pagesInput = (label = 'Pages', hint = 'Leave empty for all pages. Example: 1-3, 5, 8-') => input('pages', label, 'type="text" inputmode="text" autocomplete="off" placeholder="All pages"', hint);

const grid = (hint) => `
    <div class="workspace" id="workspace" hidden>
      <p class="ws-status" id="ws-status" aria-live="polite">${hint || ''}</p>
      <ol class="pgrid" id="grid" aria-label="Pages"></ol>
    </div>`;

/* workspace = markup between the file list and the options; opts = options */
export const UI = {
  compress: {
    opts: seg('level', 'Compression level', [
      ['screen', 'Extreme', '72 dpi · smallest'],
      ['ebook', 'Recommended', '150 dpi · balanced'],
      ['printer', 'High quality', '300 dpi'],
      ['prepress', 'Prepress', '300 dpi · colour-safe'],
    ], 'ebook') + check('gray', 'Also convert to grayscale (smaller, black &amp; white)'),
  },
  'merge-pdf': { opts: '<p class="hint">Drag the files, or use the arrows, to put them in the order you want. Add at least two PDFs.</p>' },
  'split-pdf': {
    opts: `<p class="hint" id="pageinfo" aria-live="polite"></p>` + seg('mode', 'Split mode', [
      ['ranges', 'By ranges', 'e.g. 1-3, 4-6'],
      ['every', 'Every N pages', 'fixed size'],
      ['all', 'Every page', 'one file each'],
    ], 'ranges') + `
      <div data-mode="ranges">${input('ranges', 'Page ranges', 'type="text" value="1-2" autocomplete="off"', 'Each comma-separated range becomes its own PDF. "7-" means page 7 to the end.')}
      ${check('merge-ranges', 'Merge all ranges into a single PDF')}</div>
      <div data-mode="every" hidden>${input('every', 'Pages per file', 'type="number" min="1" value="1"')}</div>
      <div data-mode="all" hidden><p class="hint">Every page becomes a separate PDF, downloaded together as a ZIP.</p></div>`,
  },
  'remove-pages': {
    workspace: grid(),
    opts: pagesInput('Pages to remove', 'Click thumbnails or type pages, e.g. 2, 5-7.'),
  },
  'extract-pages': {
    workspace: grid(),
    opts: pagesInput('Pages to extract', 'Click thumbnails or type pages, e.g. 1-3, 8.') + check('separate', 'Save each selected page as a separate PDF'),
  },
  'organize-pdf': {
    workspace: `
    <div class="workspace" id="workspace" hidden>
      <p class="ws-status" id="ws-status" aria-live="polite"></p>
      <ol class="pgrid" id="grid" aria-label="Pages"></ol>
      <button type="button" class="btn btn-ghost btn-sm" id="add-blank">+ Add blank page at the end</button>
    </div>`,
    opts: '<p class="hint">Add more PDFs to combine them. Pages from each file get their own colour.</p>',
  },
  'rotate-pdf': {
    workspace: grid('Click pages to rotate only those; with none selected, every page is rotated.'),
    opts: seg('angle', 'Rotation (clockwise)', [['90', '90°', 'right'], ['180', '180°', 'upside down'], ['270', '270°', 'left']], '90') +
      `<div id="pages-field">${pagesInput('Pages to rotate', 'Leave empty to rotate every page.')}</div>`,
  },
  'jpg-to-pdf': {
    opts: seg('size', 'Page size', [['a4', 'A4'], ['letter', 'US Letter'], ['fit', 'Same as image']], 'a4') +
      seg('orient', 'Orientation', [['auto', 'Auto'], ['portrait', 'Portrait'], ['landscape', 'Landscape']], 'auto') +
      seg('margin', 'Margin', [['0', 'None'], ['10', 'Small', '10 mm'], ['20', 'Large', '20 mm']], '0') +
      check('separate', 'Create a separate PDF for each image'),
  },
  'pdf-to-jpg': {
    opts: seg('mode', 'What to convert', [['pages', 'Convert pages', 'one image per page'], ['images', 'Extract images', 'embedded pictures']], 'pages') +
      seg('fmt', 'Image format', [['jpg', 'JPG'], ['png', 'PNG']], 'jpg') +
      seg('dpi', 'Resolution', [['72', '72 dpi', 'screen'], ['150', '150 dpi', 'standard'], ['300', '300 dpi', 'print']], '150'),
  },
  'add-page-numbers': {
    opts: `<div class="grid2">` +
      select('pos', 'Position', [['bottom-center', 'Bottom centre'], ['bottom-right', 'Bottom right'], ['bottom-left', 'Bottom left'], ['top-center', 'Top centre'], ['top-right', 'Top right'], ['top-left', 'Top left']], 'bottom-center') +
      select('preset', 'Format', [['{n}', '1, 2, 3'], ['Page {n}', 'Page 1'], ['Page {n} of {total}', 'Page 1 of 10'], ['{n} / {total}', '1 / 10'], ['- {n} -', '- 1 -']], '{n}') +
      input('format', 'Custom text', 'type="text" value="{n}" autocomplete="off"', '{n} = page number, {total} = page count') +
      input('start', 'First number', 'type="number" value="1"') +
      input('from', 'Start numbering on page', 'type="number" min="1" value="1"') +
      input('size', 'Font size (pt)', 'type="number" min="6" max="72" value="12"') +
      input('margin', 'Distance from edge (mm)', 'type="number" min="0" max="100" value="10"') +
      input('color', 'Colour', 'type="color" value="#000000"') + `</div>`,
  },
  'watermark-pdf': {
    opts: seg('wtype', 'Watermark type', [['text', 'Text'], ['image', 'Image']], 'text') + `
      <div data-wtype="text"><div class="grid2">` +
      input('wm-text', 'Watermark text', 'type="text" value="CONFIDENTIAL" autocomplete="off"') +
      input('wm-size', 'Font size (pt)', 'type="number" min="8" max="200" value="48"') +
      input('wm-color', 'Colour', 'type="color" value="#ff3b3b"') + `</div></div>
      <div data-wtype="image" hidden><div class="grid2">` +
      input('wm-image', 'Watermark image (PNG or JPG)', 'type="file" accept="image/png,image/jpeg"') +
      input('wm-scale', 'Width (% of page)', 'type="number" min="5" max="100" value="40"') + `</div></div>
      <div class="grid2">` +
      select('wm-pos', 'Position', [['center', 'Centre'], ['tile', 'Tiled (repeat)'], ['top-left', 'Top left'], ['top-center', 'Top centre'], ['top-right', 'Top right'], ['middle-left', 'Middle left'], ['middle-right', 'Middle right'], ['bottom-left', 'Bottom left'], ['bottom-center', 'Bottom centre'], ['bottom-right', 'Bottom right']], 'center') +
      select('wm-rot', 'Rotation', [['0', '0°'], ['45', '45°'], ['-45', '−45°'], ['90', '90°']], '45') + `
      <div class="field"><label for="wm-opacity">Opacity <output id="wm-opacity-v">30%</output></label><input id="wm-opacity" type="range" min="0.05" max="1" step="0.05" value="0.3"></div>` +
      pagesInput() + `</div>`,
  },
  'sign-pdf': {
    workspace: `
    <div class="workspace" id="workspace" hidden>
      <div class="pager"><button type="button" class="icon-btn" id="pg-prev" aria-label="Previous page">‹</button><span id="pg-label">Page 1</span><button type="button" class="icon-btn" id="pg-next" aria-label="Next page">›</button></div>
      <div class="sign-stage" id="sign-stage"></div>
      <p class="ws-status" id="ws-status" aria-live="polite"></p>
    </div>`,
    opts: `
      <div class="sign-setup">
        ${seg('sigkind', 'Your signature', [['draw', 'Draw'], ['type', 'Type'], ['upload', 'Upload image']], 'draw')}
        <div data-sigkind="draw">
          <canvas id="sig-pad" class="sig-pad" width="900" height="260" aria-label="Signature drawing area: draw with your mouse, finger or stylus"></canvas>
          <button type="button" class="btn btn-ghost btn-sm" id="sig-clear">Clear</button>
        </div>
        <div data-sigkind="type" hidden><div class="grid2">
          ${input('sig-name', 'Your name', 'type="text" autocomplete="name" placeholder="Jane Doe"')}
          ${select('sig-font', 'Style', [['Dancing Script', 'Dancing Script'], ['Great Vibes', 'Great Vibes'], ['Caveat', 'Caveat'], ['Satisfy', 'Satisfy']], 'Dancing Script')}
        </div></div>
        <div data-sigkind="upload" hidden>${input('sig-file', 'Signature image', 'type="file" accept="image/png,image/jpeg,image/webp"')}</div>
        <div class="grid2">${select('sig-color', 'Ink colour', [['#111111', 'Black'], ['#1a3fb8', 'Blue'], ['#b81a1a', 'Red']], '#111111')}
          ${input('extra-text', 'Extra text (optional)', 'type="text" autocomplete="off" placeholder="e.g. Approved"')}</div>
        <div class="btn-row">
          <button type="button" class="btn btn-sm" id="add-sig">Add signature</button>
          <button type="button" class="btn btn-ghost btn-sm" id="add-date">Add today’s date</button>
          <button type="button" class="btn btn-ghost btn-sm" id="add-text">Add text</button>
        </div>
      </div>`,
  },
  'protect-pdf': {
    opts: `<div class="grid2">` +
      input('pw', 'Password', 'type="password" autocomplete="new-password" required') +
      input('pw2', 'Repeat password', 'type="password" autocomplete="new-password" required') + `</div>
      <p class="hint err" id="pw-msg" aria-live="polite"></p>` +
      check('pw-show', 'Show passwords') + `
      <details class="more"><summary>Permissions and owner password</summary>` +
      input('owner', 'Owner password (optional)', 'type="password" autocomplete="new-password"', 'Lets you change permissions later. If left empty and you restrict anything, a random owner password is used.') +
      check('perm-print', 'Allow printing', true) + check('perm-copy', 'Allow copying text and images', true) + check('perm-edit', 'Allow editing and annotations', true) + `
      </details>`,
  },
  'unlock-pdf': {
    opts: input('pw', 'Password', 'type="password" autocomplete="off"', 'Needed if the PDF asks for a password to open. Files that only restrict printing or copying can be unlocked with this field empty.') + check('pw-show', 'Show password'),
  },
  'pdf-to-text': { opts: check('page-markers', 'Add “--- Page N ---” separators', true) },
  'ocr-pdf': {
    opts: `<fieldset class="field"><legend>Document language</legend>
        ${check('lang-eng', 'English', true).replace('id="lang-eng"', 'id="lang-eng" name="lang" value="eng"')}
        ${check('lang-ben', 'Bengali (বাংলা)', false).replace('id="lang-ben"', 'id="lang-ben" name="lang" value="ben"')}
      </fieldset>` +
      seg('out', 'Output', [['pdf', 'Searchable PDF + text'], ['text', 'Text only']], 'pdf'),
  },
  'crop-pdf': {
    workspace: `
    <div class="workspace" id="workspace" hidden>
      <p class="ws-status" id="ws-status" aria-live="polite"></p>
      <div class="crop-stage" id="crop-stage"><div class="crop-box" id="crop-box" hidden></div></div>
    </div>`,
    opts: `<fieldset class="field"><legend>Margins to cut off (mm)</legend><div class="grid4">` +
      input('mt', 'Top', 'type="number" min="0" step="0.5" value="0"') + input('mr', 'Right', 'type="number" min="0" step="0.5" value="0"') +
      input('mb', 'Bottom', 'type="number" min="0" step="0.5" value="0"') + input('ml', 'Left', 'type="number" min="0" step="0.5" value="0"') +
      `</div><button type="button" class="btn btn-ghost btn-sm" id="crop-reset">Reset margins</button></fieldset>` + pagesInput('Pages to crop'),
  },
  'edit-pdf-metadata': {
    opts: `<div id="meta-fields" hidden><p class="hint" id="meta-dates"></p><div class="grid2">` +
      input('m-title', 'Title', 'type="text"') + input('m-author', 'Author', 'type="text"') +
      input('m-subject', 'Subject', 'type="text"') + input('m-keywords', 'Keywords', 'type="text"', 'Separate with commas') +
      input('m-creator', 'Creator (application)', 'type="text"') + input('m-producer', 'Producer', 'type="text"') + `</div>` +
      check('m-strip', 'Remove all metadata instead (title, author, dates, XMP)') + `</div>`,
  },
  'flatten-pdf': { opts: '<p class="hint">Form fields (text boxes, checkboxes, dropdowns) become part of the page, so their values can no longer be changed.</p>' },
  'repair-pdf': { opts: '<p class="hint">Damaged files are rebuilt with Ghostscript; if that fails, a second, more lenient parser is tried.</p>' },
  'pdf-to-pdfa': { opts: '<p class="hint">Produces PDF/A-2b: embedded fonts, sRGB output intent, no encryption or external content.</p>' },
  'grayscale-pdf': { opts: '' },
};
