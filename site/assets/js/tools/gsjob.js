// Shared runner for the one-shot Ghostscript tools (grayscale, repair, PDF/A,
// protect, unlock): each file goes through pdfwrite with tool-specific args.
import { createTool } from '../ui.js';
import { readBytes, gsPdf, pdfBlob, baseName } from '../lib.js';

export function gsTool({ goLabel, suffix, args, title, detail, check, password, fallback, zipName }) {
  return createTool({
    goLabel,
    zipName,
    ready: check,
    async run(files, ui) {
      const out = [];
      for (let i = 0; i < files.length; i++) {
        const f = files[i];
        ui.progress(i / files.length, files.length > 1 ? `File ${i + 1} of ${files.length}` : 'Processing…',
          i === 0 ? 'Loading the Ghostscript engine (about 18 MB, cached after the first run)…' : `Processing "${f.name}"…`);
        const input = await readBytes(f);
        let bytes;
        try {
          bytes = (await gsPdf(input, typeof args === 'function' ? args() : args, { password: password && password() })).out;
        } catch (e) {
          if (!fallback) throw e;
          bytes = await fallback(input, e);
        }
        out.push({ name: baseName(f.name) + suffix + '.pdf', blob: pdfBlob(bytes) });
      }
      return { title: title(out.length), detail, files: out };
    },
  });
}
