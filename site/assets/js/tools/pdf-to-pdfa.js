// PDF/A-2b via Ghostscript. An sRGB output intent is added with a small
// PostScript prologue (Ghostscript's built-in ICC profile from %rom%).
import { createTool } from '../ui.js';
import { readBytes, runGS, GS_BASE, pdfBlob, baseName, UserError } from '../lib.js';

const DEF = `%!
/ICCProfile (%rom%iccprofiles/srgb.icc) def
[/_objdef {icc_PDFA} /type /stream /OBJ pdfmark
[{icc_PDFA} << /N 3 >> /PUT pdfmark
[{icc_PDFA} ICCProfile (r) file /PUT pdfmark
[/_objdef {OutputIntent_PDFA} /type /dict /OBJ pdfmark
[{OutputIntent_PDFA} << /Type /OutputIntent /S /GTS_PDFA1 /DestOutputProfile {icc_PDFA} /OutputConditionIdentifier (sRGB) >> /PUT pdfmark
[{Catalog} << /OutputIntents [ {OutputIntent_PDFA} ] >> /PUT pdfmark
`;

createTool({
  goLabel: (n) => (n > 1 ? `Convert ${n} PDFs to PDF/A` : 'Convert to PDF/A'),
  zipName: 'pdfa-files.zip',
  async run(files, ui) {
    const out = [];
    for (let i = 0; i < files.length; i++) {
      const f = files[i];
      ui.progress(i / files.length, files.length > 1 ? `File ${i + 1} of ${files.length}` : 'Converting…',
        i === 0 ? 'Loading the Ghostscript engine (about 18 MB, cached after the first run)…' : `Converting "${f.name}"…`);
      const args = [...GS_BASE, '-dPDFA=2', '-dPDFACompatibilityPolicy=1', '-sColorConversionStrategy=RGB',
        '--permit-file-read=%rom%', '-sOutputFile=out.pdf', 'pdfa_def.ps', 'in.pdf'];
      const { out: bytes, log } = await runGS(args, { 'in.pdf': await readBytes(f), 'pdfa_def.ps': new TextEncoder().encode(DEF) });
      if (!bytes || bytes.byteLength < 200 || /Password did not work/i.test(log.join('\n'))) {
        throw new UserError(`"${f.name}" could not be converted. If it is password-protected, unlock it first.`);
      }
      out.push({ name: baseName(f.name) + '_pdfa.pdf', blob: pdfBlob(bytes) });
    }
    return {
      title: `${out.length} file${out.length > 1 ? 's' : ''} converted to PDF/A-2b`,
      detail: 'Fonts are embedded and an sRGB output intent is set. For legal submissions, confirm compliance with a validator such as veraPDF.',
      files: out,
    };
  },
});
