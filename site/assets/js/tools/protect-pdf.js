// Protect: Ghostscript writes the PDF with 128-bit RC4 (revision 3) encryption.
import { gsTool } from './gsjob.js';
import { $ } from '../ui.js';

const randomPw = () => Array.from(crypto.getRandomValues(new Uint8Array(18)), (b) => b.toString(16).padStart(2, '0')).join('');
const pw = $('#pw'), pw2 = $('#pw2'), owner = $('#owner');
const tool = gsTool({
  goLabel: (n) => (n > 1 ? `Protect ${n} PDFs` : 'Protect PDF'),
  suffix: '_protected',
  zipName: 'protected-pdfs.zip',
  check: () => pw.value.length > 0 && pw.value === pw2.value,
  args: () => {
    // Permission bits (PDF spec table 22): 3 print, 4 modify, 5 copy, 12 high-quality print.
    let p = -3904; // all optional bits cleared
    if ($('#perm-print').checked) p |= (1 << 2) | (1 << 11);
    if ($('#perm-edit').checked) p |= (1 << 3) | (1 << 5) | (1 << 8) | (1 << 10);
    if ($('#perm-copy').checked) p |= (1 << 4) | (1 << 9);
    // With owner == open password, anyone who can open the file also gets full
    // rights, so restrictions need a different owner password: use a random one
    // when none is given.
    const restricted = !$('#perm-print').checked || !$('#perm-copy').checked || !$('#perm-edit').checked;
    const ownerPw = owner.value || (restricted ? randomPw() : pw.value);
    return ['-sUserPassword=' + pw.value, '-sOwnerPassword=' + ownerPw,
      '-dEncryptionR=3', '-dKeyLength=128', '-dPermissions=' + p, '-dCompatibilityLevel=1.4'];
  },
  title: (n) => `${n} PDF${n > 1 ? 's' : ''} protected`,
  detail: 'Anyone opening the file now needs the password. Keep it safe — it cannot be recovered.',
});
const msg = $('#pw-msg');
function check() {
  msg.textContent = pw2.value && pw.value !== pw2.value ? 'Passwords do not match.' : '';
  tool.update();
}
[pw, pw2, owner].forEach((el) => el.addEventListener('input', check));
$('#pw-show').addEventListener('change', (e) => { [pw, pw2, owner].forEach((el) => { el.type = e.target.checked ? 'text' : 'password'; }); });
