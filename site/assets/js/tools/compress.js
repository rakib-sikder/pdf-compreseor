// Compress PDF: Ghostscript pdfwrite with the classic -dPDFSETTINGS presets.
import { createTool, segValue, $ } from '../ui.js';
import { readBytes, gsPdf, pdfBlob, baseName, fmtBytes } from '../lib.js';

createTool({
  goLabel: (n) => (n > 1 ? `Compress ${n} PDFs` : 'Compress PDF'),
  zipName: 'compressed-pdfs.zip',
  async run(files, ui) {
    const level = segValue('level') || 'ebook';
    const gray = $('#gray').checked;
    const out = [];
    let before = 0, after = 0;
    for (let i = 0; i < files.length; i++) {
      const f = files[i];
      ui.progress(i / files.length, files.length > 1 ? `File ${i + 1} of ${files.length}` : 'Compressing…',
        i === 0 ? 'Loading the Ghostscript engine (about 18 MB, cached after the first run)…' : `Compressing "${f.name}"…`);
      const args = ['-dCompatibilityLevel=1.4', `-dPDFSETTINGS=/${level}`];
      if (gray) args.push('-sColorConversionStrategy=Gray', '-dProcessColorModel=/DeviceGray');
      const input = await readBytes(f);
      const { out: res } = await gsPdf(input, args);
      // If Ghostscript could not make it smaller, hand back the original.
      const smaller = res.byteLength < f.size || gray;
      const bytes = smaller ? res : input;
      before += f.size; after += bytes.byteLength;
      const pct = ((1 - bytes.byteLength / f.size) * 100).toFixed(1);
      out.push({ name: baseName(f.name) + '_compressed.pdf', blob: pdfBlob(bytes),
        note: smaller && bytes.byteLength < f.size ? `${fmtBytes(f.size)} → ${fmtBytes(bytes.byteLength)} (−${pct}%)` : 'already optimized' });
    }
    const saved = before - after;
    return {
      title: `${out.length} file${out.length > 1 ? 's' : ''} compressed`,
      detail: saved > 0 ? `Saved ${fmtBytes(saved)} in total (${((saved / before) * 100).toFixed(1)}% smaller).` : 'These files were already well optimized.',
      files: out,
    };
  },
});
