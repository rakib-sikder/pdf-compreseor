import { gsTool } from './gsjob.js';
gsTool({
  goLabel: (n) => (n > 1 ? `Convert ${n} PDFs to grayscale` : 'Convert to grayscale'),
  suffix: '_grayscale',
  zipName: 'grayscale-pdfs.zip',
  args: ['-sColorConversionStrategy=Gray', '-dProcessColorModel=/DeviceGray', '-dOverrideICC', '-dCompatibilityLevel=1.4'],
  title: (n) => `${n} PDF${n > 1 ? 's' : ''} converted to grayscale`,
  detail: 'Text, vector graphics and images now use shades of gray only.',
});
