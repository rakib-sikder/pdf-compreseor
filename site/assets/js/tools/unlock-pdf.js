// Unlock: Ghostscript opens the file with the given password and writes an
// unencrypted copy. Files with only an owner (permissions) password need none.
import { gsTool } from './gsjob.js';
import { $ } from '../ui.js';

gsTool({
  goLabel: (n) => (n > 1 ? `Unlock ${n} PDFs` : 'Unlock PDF'),
  suffix: '_unlocked',
  zipName: 'unlocked-pdfs.zip',
  password: () => $('#pw').value,
  args: ['-dCompatibilityLevel=1.7'],
  title: (n) => `${n} PDF${n > 1 ? 's' : ''} unlocked`,
  detail: 'The password and the printing/copying restrictions have been removed.',
});
$('#pw-show').addEventListener('change', (e) => { $('#pw').type = e.target.checked ? 'text' : 'password'; });
