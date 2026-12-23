// Flatten form fields into ordinary page content with pdf-lib.
import { createTool } from '../ui.js';
import { readBytes, openPdf, pdfBlob, baseName } from '../lib.js';

createTool({
  goLabel: (n) => (n > 1 ? `Flatten ${n} PDFs` : 'Flatten PDF'),
  zipName: 'flattened-pdfs.zip',
  async run(files, ui) {
    const out = [];
    let fields = 0;
    for (let i = 0; i < files.length; i++) {
      ui.progress(i / files.length, 'Flattening…', files[i].name);
      const doc = await openPdf(await readBytes(files[i]));
      const form = doc.getForm();
      const n = form.getFields().length;
      fields += n;
      if (n) {
        try { form.flatten(); } catch (e) { form.flatten({ updateFieldAppearances: false }); }
      }
      out.push({ name: baseName(files[i].name) + '_flattened.pdf', blob: pdfBlob(await doc.save()), note: `${n} form field${n === 1 ? '' : 's'} flattened` });
    }
    return { title: `${out.length} PDF${out.length > 1 ? 's' : ''} flattened`, detail: fields ? `${fields} form field${fields > 1 ? 's were' : ' was'} merged into the page content.` : 'No fillable form fields were found; the files are unchanged apart from being re-saved.', files: out };
  },
});
