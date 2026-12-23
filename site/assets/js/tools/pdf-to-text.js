// PDF to text with pdf.js: rebuild lines from positioned text items.
import { createTool, $ } from '../ui.js';
import { readBytes, pdfjsDoc, baseName } from '../lib.js';

export async function pageText(page) {
  const tc = await page.getTextContent();
  let s = '';
  for (const it of tc.items) {
    s += it.str;
    if (it.hasEOL) s += '\n';
  }
  return s.replace(/[ \t]+\n/g, '\n').trim();
}

createTool({
  goLabel: (n) => (n > 1 ? `Extract text from ${n} PDFs` : 'Extract text'),
  zipName: 'pdf-text.zip',
  async run(files, ui) {
    const markers = $('#page-markers').checked;
    const out = [];
    let all = '', empty = true;
    for (const f of files) {
      const doc = await pdfjsDoc(await readBytes(f));
      const parts = [];
      for (let p = 1; p <= doc.numPages; p++) {
        ui.progress((p - 1) / doc.numPages, `Reading ${f.name}`, `Page ${p} of ${doc.numPages}`);
        const page = await doc.getPage(p);
        const t = await pageText(page);
        if (t) empty = false;
        parts.push(markers ? `--- Page ${p} ---\n${t}` : t);
        page.cleanup();
      }
      const text = parts.join('\n\n');
      out.push({ name: baseName(f.name) + '.txt', blob: new Blob([text], { type: 'text/plain;charset=utf-8' }) });
      all += (files.length > 1 ? `===== ${f.name} =====\n` : '') + text + '\n\n';
      doc.destroy();
    }
    return {
      title: empty ? 'No text found' : 'Text extracted',
      detail: empty ? 'This PDF seems to contain only images (a scan). Use the OCR PDF tool to recognise the text.' : `${all.length.toLocaleString()} characters.`,
      files: out, text: all.trim(),
    };
  },
});
