// View, edit or strip the document information dictionary (and XMP metadata).
import { createTool, $ } from '../ui.js';
import { loadPdfLib, readBytes, openPdf, pdfBlob, baseName } from '../lib.js';

const F = ['title', 'author', 'subject', 'keywords', 'creator', 'producer'];
const field = (k) => $('#m-' + k);

createTool({
  multiple: false,
  goLabel: () => 'Save PDF',
  async onFiles(files) {
    F.forEach((k) => { field(k).value = ''; });
    $('#meta-fields').hidden = !files.length;
    if (!files.length) return;
    try {
      const doc = await openPdf(await readBytes(files[0]));
      field('title').value = doc.getTitle() || '';
      field('author').value = doc.getAuthor() || '';
      field('subject').value = doc.getSubject() || '';
      field('keywords').value = doc.getKeywords() || '';
      field('creator').value = doc.getCreator() || '';
      field('producer').value = doc.getProducer() || '';
      const c = doc.getCreationDate(), m = doc.getModificationDate();
      $('#meta-dates').textContent = [c && `Created ${c.toLocaleString()}`, m && `Modified ${m.toLocaleString()}`].filter(Boolean).join(' · ');
    } catch (e) { $('#meta-dates').textContent = e.message; }
  },
  async run([file], ui) {
    const { PDFName } = await loadPdfLib();
    ui.progress(null, 'Saving…');
    const doc = await openPdf(await readBytes(file));
    const strip = $('#m-strip').checked;
    if (strip) {
      const info = doc.getInfoDict();
      for (const key of info.keys()) info.delete(key);
      doc.catalog.delete(PDFName.of('Metadata'));
    } else {
      const v = (k) => field(k).value.trim();
      doc.setTitle(v('title'));
      doc.setAuthor(v('author'));
      doc.setSubject(v('subject'));
      doc.setKeywords(v('keywords') ? v('keywords').split(/\s*[,;]\s*/) : []);
      doc.setCreator(v('creator'));
      doc.setProducer(v('producer'));
      doc.setModificationDate(new Date());
    }
    const bytes = await doc.save();
    return { title: strip ? 'Metadata removed' : 'Metadata updated', detail: strip ? 'Title, author, dates, producer and XMP metadata were removed.' : 'Your changes are saved in the new file.', files: [{ name: baseName(file.name) + (strip ? '_clean' : '') + '.pdf', blob: pdfBlob(bytes) }] };
  },
});
$('#m-strip').addEventListener('change', (e) => { F.forEach((k) => { field(k).disabled = e.target.checked; }); });
