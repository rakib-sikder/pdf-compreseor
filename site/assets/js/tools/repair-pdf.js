// Repair: Ghostscript rebuilds the file from whatever objects it can read. If
// that fails, pdf-lib gets a go with its lenient parser.
import { gsTool } from './gsjob.js';
import { openPdf, UserError } from '../lib.js';
gsTool({
  goLabel: (n) => (n > 1 ? `Repair ${n} PDFs` : 'Repair PDF'),
  suffix: '_repaired',
  zipName: 'repaired-pdfs.zip',
  args: ['-dPDFSETTINGS=/default', '-dCompatibilityLevel=1.7'],
  title: (n) => `${n} PDF${n > 1 ? 's' : ''} repaired`,
  detail: 'The document structure was rebuilt. Open the result to check every page is there.',
  async fallback(input) {
    try {
      const doc = await openPdf(input, { ignoreEncryption: true, throwOnInvalidObject: false });
      if (!doc.getPageCount()) throw new Error('no pages');
      return await doc.save();
    } catch (e) {
      throw new UserError('This file is too badly damaged to recover any pages.');
    }
  },
});
