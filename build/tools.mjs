// Every tool page: metadata, visible copy, how-to steps, FAQ and related links.
// The home page is the compressor (slug ''), every other tool lives at /<slug>/.
// Keep FAQ answers and steps plain text: they are reused verbatim in JSON-LD.

export const CATEGORIES = [
  ['optimize', 'Optimize'],
  ['organize', 'Organize'],
  ['convert', 'Convert'],
  ['edit', 'Edit'],
  ['security', 'Sign & secure'],
];

const PRIVACY = `<p>Like every tool on PDF Shrink, this one runs entirely inside your web browser. The file you choose is read into your computer's memory and processed there by JavaScript and WebAssembly; it is never uploaded to a server, never stored, and never seen by anyone else. You can even disconnect from the internet once the page and its engine have loaded and the tool keeps working.</p>`;

export const tools = [
  /* ------------------------------------------------------------------ */
  {
    slug: '', key: 'compress', js: 'compress', cat: 'optimize', icon: 'compress',
    name: 'Compress PDF', short: 'Reduce PDF file size while keeping it readable.',
    title: 'Compress PDF Online Free – Reduce PDF File Size | PDF Shrink',
    description: 'Compress PDF files online for free. Reduce PDF size for email and uploads with four quality levels. Runs in your browser — no upload, no sign-up, no limits.',
    h1: 'Compress PDF files online, free and private',
    intro: 'Shrink PDFs for email, web forms and cloud storage. Pick a compression level, drop in one or many files and download smaller PDFs in seconds — the files never leave your device.',
    dz: 'Select PDF files', multiple: true,
    features: ['Four compression levels from 72 to 300 dpi', 'Optional grayscale conversion', 'Batch compression of many PDFs', 'Download individually or as a ZIP', 'Ghostscript engine compiled to WebAssembly', 'No upload: files stay on your device'],
    steps: [
      'Click “Select PDF files” or drag your PDFs onto the drop area.',
      'Choose a compression level — Recommended suits most documents.',
      'Tick “convert to grayscale” if colour is not needed, for an even smaller file.',
      'Press “Compress PDF” and wait while each file is processed in your browser.',
      'Download each compressed PDF, or all of them at once as a ZIP.',
    ],
    body: `
<h2>How PDF compression works</h2>
<p>Most of the weight in a PDF comes from images: scanned pages, photos and screenshots are often stored at a far higher resolution than a screen or office printer can show. PDF Shrink rewrites the document with <strong>Ghostscript</strong>, the same open-source engine used by many print shops and operating systems, compiled to WebAssembly so it runs locally. It downsamples oversized images, re-encodes them efficiently, merges duplicate fonts and objects and drops data that is never displayed. Text and vector graphics stay sharp because they are not converted to pixels.</p>
<h3>Which compression level should I choose?</h3>
<ul>
<li><strong>Extreme (72 dpi)</strong> — the smallest file. Ideal for previews, sharing on chat apps or meeting strict upload limits. Photos look soft when zoomed or printed.</li>
<li><strong>Recommended (150 dpi)</strong> — the best balance for email attachments, job applications, invoices and e-books. Images still look good on screen.</li>
<li><strong>High quality (300 dpi)</strong> — for documents you will print at home or in the office. Savings are smaller but quality is close to the original.</li>
<li><strong>Prepress (300 dpi, colour-preserving)</strong> — keeps colour profiles for professional printing; useful when a print shop asks for a lighter file.</li>
</ul>
<p>The grayscale option converts colour to shades of gray during compression. For scanned letters and forms it often cuts the size by another third.</p>
<h3>Typical results</h3>
<p>Scanned documents and image-heavy reports commonly shrink by 50–90%. A PDF that is mostly text exported from Word may already be compact; if compression would make a file larger, PDF Shrink gives you the original back and tells you it was already optimized.</p>
<h2>Tips for the smallest PDF</h2>
<ul>
<li>Remove pages you do not need first with <a href="/remove-pages/">Remove pages</a>.</li>
<li>Scans rarely need colour — tick grayscale or use the <a href="/grayscale-pdf/">Grayscale PDF</a> tool.</li>
<li>If a portal rejects your file because of its size, try Recommended first and only drop to Extreme if needed.</li>
<li>Need to send several documents as one? <a href="/merge-pdf/">Merge them</a> after compressing.</li>
</ul>
<h2>Private by design</h2>
${PRIVACY}
<p>The compression engine (about 18 MB) is downloaded once from the jsDelivr CDN and cached by your browser, so the second file — and your next visit — starts almost instantly. There is no file size limit other than your device's memory.</p>`,
    faqs: [
      ['Is it safe to compress PDFs here?', 'Yes. Your PDF is processed inside your browser with Ghostscript compiled to WebAssembly. It is never uploaded, so confidential documents stay on your device.'],
      ['How much smaller will my PDF get?', 'It depends on the content. PDFs with scans or photos often shrink by 50 to 90 percent. PDFs that are mostly text are usually already compact and may shrink only a little.'],
      ['Will compression reduce the quality?', 'Text and vector graphics stay sharp. Images are resampled to the resolution you choose: 150 dpi looks good on screen, 300 dpi is suitable for printing, and 72 dpi gives the smallest file.'],
      ['Can I compress several PDFs at once?', 'Yes. Add as many PDFs as you like; they are compressed one after another and you can download them individually or together as a ZIP file.'],
      ['Is there a file size limit?', 'There is no fixed limit because nothing is uploaded. Very large files (hundreds of megabytes) depend on how much memory your device has.'],
      ['Why does the first compression take longer?', 'The first time, your browser downloads the Ghostscript engine (about 18 MB). It is cached afterwards, so later files start immediately.'],
    ],
    related: ['merge-pdf', 'grayscale-pdf', 'split-pdf', 'pdf-to-jpg', 'remove-pages', 'repair-pdf'],
  },
  /* ------------------------------------------------------------------ */
  {
    slug: 'merge-pdf', key: 'merge-pdf', cat: 'organize', icon: 'merge',
    name: 'Merge PDF', short: 'Combine several PDFs into one document in any order.',
    title: 'Merge PDF Online Free – Combine PDF Files | PDF Shrink',
    description: 'Merge PDF files online for free. Combine multiple PDFs into one document, drag to set the order, and download instantly. Private: files never leave your browser.',
    h1: 'Merge PDF files into one',
    intro: 'Combine contracts, receipts, chapters or scans into a single PDF. Add your files, drag them into the right order and merge — all in your browser, with no upload.',
    dz: 'Select PDF files', multiple: true,
    features: ['Combine any number of PDFs', 'Drag-and-drop or arrow-button ordering', 'Keeps original page quality, links and sizes', 'Mixed page sizes and orientations supported', 'No upload, no watermark, no sign-up'],
    steps: [
      'Click “Select PDF files” and choose two or more PDFs, or drop them onto the page.',
      'Drag the files — or use the up and down arrows — to set the order.',
      'Press “Merge PDFs”.',
      'Download the combined file, merged.pdf.',
    ],
    body: `
<h2>Combine PDFs without losing quality</h2>
<p>Merging copies the pages of each file, untouched, into a new document. Nothing is re-compressed or rasterised, so text stays searchable, vector drawings stay crisp and the new file is roughly the sum of the originals. Pages keep their own size and orientation, which means you can mix A4 letters, US Letter forms and landscape spreadsheets in a single PDF.</p>
<h3>When merging PDFs is useful</h3>
<ul>
<li><strong>Applications and paperwork</strong> — many portals accept just one upload; join your CV, cover letter and certificates.</li>
<li><strong>Expense reports</strong> — collect monthly receipts and invoices into one document for your accountant.</li>
<li><strong>Scanned documents</strong> — scanners often save each page as a separate PDF; merge them back into one.</li>
<li><strong>Reports and e-books</strong> — assemble chapters exported from different programs.</li>
</ul>
<h3>Getting the order right</h3>
<p>Files are merged top to bottom as they appear in the list. Drag a file to a new position, or use its arrow buttons, which also work well on phones and with a keyboard. If you need to rearrange individual pages rather than whole files — for example to interleave front and back scans — use <a href="/organize-pdf/">Organize PDF</a>, which shows every page as a thumbnail.</p>
<h2>Tips</h2>
<ul>
<li>Password-protected files must be unlocked first with <a href="/unlock-pdf/">Unlock PDF</a>.</li>
<li>If the merged file is too large to email, run it through <a href="/">Compress PDF</a>.</li>
<li>To add page numbers across the combined document, use <a href="/add-page-numbers/">Add page numbers</a> afterwards.</li>
</ul>
<h2>Your files stay private</h2>
${PRIVACY}`,
    faqs: [
      ['How do I merge PDF files for free?', 'Select two or more PDFs, arrange them in the order you want and press Merge. The combined PDF is created in your browser and downloads immediately, with no watermark and no account.'],
      ['Is there a limit on how many PDFs I can merge?', 'There is no fixed limit. Because merging happens on your device, the practical limit is your browser memory, which comfortably handles hundreds of pages.'],
      ['Does merging reduce quality?', 'No. Pages are copied as they are, without re-compressing images or converting text to pictures.'],
      ['Can I change the order of pages, not just files?', 'Yes, use the Organize PDF tool to reorder, rotate or delete individual pages from one or more PDFs.'],
      ['Are my files uploaded?', 'No. Merging uses the pdf-lib library running in your browser; the files never leave your device.'],
    ],
    related: ['split-pdf', 'organize-pdf', '', 'jpg-to-pdf', 'add-page-numbers', 'extract-pages'],
  },
  /* ------------------------------------------------------------------ */
  {
    slug: 'split-pdf', key: 'split-pdf', cat: 'organize', icon: 'split',
    name: 'Split PDF', short: 'Split a PDF by page ranges, every N pages, or per page.',
    title: 'Split PDF Online Free – Separate PDF Pages | PDF Shrink',
    description: 'Split a PDF online for free: by custom page ranges, every N pages, or one file per page (ZIP). Fast, private and no upload — it all happens in your browser.',
    h1: 'Split PDF files',
    intro: 'Cut a large PDF into smaller documents. Split by custom ranges such as 1-3, 4-10, into chunks of a fixed size, or turn every page into its own PDF.',
    dz: 'Select a PDF file', multiple: false,
    features: ['Split by custom page ranges', 'Split every N pages', 'Extract every page as a separate PDF', 'Optionally merge selected ranges into one file', 'ZIP download for multiple parts'],
    steps: [
      'Select the PDF you want to split.',
      'Choose a mode: by ranges, every N pages, or every page.',
      'Enter the ranges (for example 1-3, 4-6, 7-) or the number of pages per file.',
      'Press “Split PDF”.',
      'Download each part, or all parts together as a ZIP file.',
    ],
    body: `
<h2>Three ways to split a PDF</h2>
<h3>By page ranges</h3>
<p>Type the ranges you want, separated by commas. <code>1-3, 4-6, 7-</code> creates three PDFs: pages 1 to 3, pages 4 to 6 and page 7 to the end. Single pages work too (<code>2, 5, 9</code>), and ranges can even run backwards (<code>10-1</code>) to reverse the page order. Tick “merge all ranges” to collect the chosen pages into one new PDF instead — handy for pulling a few sections out of a long report.</p>
<h3>Every N pages</h3>
<p>Breaks the document into equal chunks. Splitting a 100-page scan every 2 pages produces 50 two-page PDFs, which is exactly what you need when a scanner has merged many double-sided forms into one file.</p>
<h3>Every page</h3>
<p>Each page becomes its own PDF, named with its page number and delivered together as a ZIP archive.</p>
<h2>Common reasons to split a PDF</h2>
<ul>
<li>An upload form only accepts files below a certain size or page count.</li>
<li>You need to send one chapter, statement or invoice without the rest.</li>
<li>A batch scan needs to be separated back into individual documents.</li>
<li>You want to archive each page separately for a document management system.</li>
</ul>
<p>Splitting copies pages without re-encoding them, so quality is identical to the original. If you would rather pick pages visually, use <a href="/extract-pages/">Extract pages</a>, which shows clickable thumbnails.</p>
<h2>Private and unlimited</h2>
${PRIVACY}`,
    faqs: [
      ['How do I split a PDF into multiple files?', 'Choose “By ranges” and enter each range separated by a comma, such as 1-3, 4-6. Every range becomes its own PDF. Use “Every page” to turn each page into a separate file.'],
      ['Can I split a PDF into single pages?', 'Yes. Choose “Every page” and every page is saved as its own PDF, all bundled into one ZIP download.'],
      ['What does “7-” mean in a range?', 'A range without an end means “to the last page”, so 7- covers page 7 through the end of the document.'],
      ['Will splitting change the quality?', 'No. Pages are copied exactly as they are; nothing is re-compressed.'],
      ['Is my PDF uploaded to split it?', 'No. The PDF is split locally in your browser and never leaves your device.'],
    ],
    related: ['merge-pdf', 'extract-pages', 'remove-pages', 'organize-pdf', '', 'pdf-to-jpg'],
  },
  /* ------------------------------------------------------------------ */
  {
    slug: 'remove-pages', key: 'remove-pages', cat: 'organize', icon: 'remove',
    name: 'Remove pages', short: 'Delete unwanted pages from a PDF visually.',
    title: 'Remove PDF Pages Online Free – Delete Pages | PDF Shrink',
    description: 'Delete pages from a PDF online for free. Click the thumbnails of the pages you do not want, or type page numbers, then download the cleaned-up PDF. No upload needed.',
    h1: 'Remove pages from a PDF',
    intro: 'Get rid of blank pages, cover sheets, adverts or anything you do not want to share. Click the pages to delete and download a clean copy of your PDF.',
    dz: 'Select a PDF file', multiple: false,
    features: ['Thumbnail preview of every page', 'Click to mark pages for deletion', 'Or type ranges such as 2, 5-7', 'Original quality preserved', 'Runs offline in your browser'],
    steps: [
      'Select the PDF you want to edit.',
      'Click the thumbnail of each page you want to delete — or type the page numbers.',
      'Check the pages marked “Remove”.',
      'Press “Remove pages” and download the new PDF.',
    ],
    body: `
<h2>Delete PDF pages in a few clicks</h2>
<p>As soon as you open a file, every page is rendered as a thumbnail so you can see exactly what you are removing. Click a page to mark it; click again to keep it. The page box underneath stays in sync, so you can also type ranges like <code>1, 4-6, 12</code> when you already know the numbers — useful for long documents.</p>
<p>The remaining pages are kept exactly as they were: same resolution, same fonts, same links. Only the pages you chose are dropped, which usually makes the file smaller too.</p>
<h3>Typical uses</h3>
<ul>
<li>Remove blank pages left by a duplex scanner.</li>
<li>Drop the cover page or terms and conditions before forwarding a document.</li>
<li>Strip personal pages (bank details, ID copies) before sharing a file.</li>
<li>Cut a long manual down to the pages you need.</li>
</ul>
<h3>Remove or extract?</h3>
<p>If you want to keep only a few pages of a long document, it is quicker to select those with <a href="/extract-pages/">Extract pages</a>. To delete pages <em>and</em> reorder or rotate the rest, use <a href="/organize-pdf/">Organize PDF</a>.</p>
<p>Remember that removing a page from a copy does not remove it from the original file on your computer — keep the original if you may need those pages again.</p>
<h2>Nothing is uploaded</h2>
${PRIVACY}`,
    faqs: [
      ['How do I delete a page from a PDF?', 'Open the PDF here, click the thumbnail of the page you want to delete so it is marked “Remove”, then press Remove pages and download the result.'],
      ['Can I delete several pages at once?', 'Yes. Click as many thumbnails as you like, or type a list such as 2, 5-7, 10 into the pages box.'],
      ['Will the other pages change?', 'No. The remaining pages are copied unchanged, so quality, text and links stay exactly the same.'],
      ['Can I remove every page?', 'No, a PDF needs at least one page. To delete the whole document, simply delete the file.'],
      ['Do you keep a copy of my PDF?', 'No. The file is processed in your browser and is never uploaded or stored anywhere.'],
    ],
    related: ['extract-pages', 'organize-pdf', 'split-pdf', 'rotate-pdf', 'merge-pdf', ''],
  },
  /* ------------------------------------------------------------------ */
  {
    slug: 'extract-pages', key: 'extract-pages', cat: 'organize', icon: 'extract',
    name: 'Extract pages', short: 'Pick pages and save them as a new PDF.',
    title: 'Extract Pages from PDF Online Free | PDF Shrink',
    description: 'Extract pages from a PDF online for free. Select pages from thumbnails or type ranges, then save them as one new PDF or as separate files. Private, no upload.',
    h1: 'Extract pages from a PDF',
    intro: 'Pull just the pages you need out of a larger PDF. Click the pages to keep and save them as a new document — or as one PDF per page.',
    dz: 'Select a PDF file', multiple: false,
    features: ['Visual page selection', 'Type ranges like 1-3, 8', 'Save as one PDF or one file per page', 'Keeps selection order', 'Lossless copy of each page'],
    steps: [
      'Select the PDF that contains the pages you need.',
      'Click the thumbnails of the pages to extract, or type them in the pages box.',
      'Optionally tick “save each selected page as a separate PDF”.',
      'Press “Extract pages” and download the result.',
    ],
    body: `
<h2>Save selected pages as a new PDF</h2>
<p>Extracting is the opposite of deleting: instead of choosing what to throw away, you choose what to keep. It is the fastest way to share a single chapter of a book, the signature page of a contract, or one statement out of a year's worth of bank documents.</p>
<p>When you type ranges, the pages are extracted in the order you write them, so <code>5, 1-2</code> produces a PDF that starts with page 5. Clicking thumbnails keeps the original document order.</p>
<h3>One file or many</h3>
<p>By default the selected pages are combined into a single PDF. Tick the option to save each page separately and you get one PDF per page, bundled as a ZIP download — perfect for splitting a batch of scanned receipts.</p>
<h3>Quality and file size</h3>
<p>Pages are copied, not re-rendered, so text remains selectable and searchable and images keep their original resolution. Fonts and images shared between pages are only included once in each output file.</p>
<h2>Related tools</h2>
<p>To split a document into many parts by ranges or fixed sizes, use <a href="/split-pdf/">Split PDF</a>. To convert selected pages into pictures instead, try <a href="/pdf-to-jpg/">PDF to JPG</a>.</p>
<h2>Processed on your device</h2>
${PRIVACY}`,
    faqs: [
      ['How do I extract pages from a PDF?', 'Open the PDF, click the pages you want to keep (or type their numbers), and press Extract pages. A new PDF with only those pages is created.'],
      ['Can I save each page as its own PDF?', 'Yes. Tick “Save each selected page as a separate PDF” and you will get one file per page in a ZIP archive.'],
      ['Does the original PDF change?', 'No. Extraction creates a new file; your original stays untouched on your device.'],
      ['Can I change the order of extracted pages?', 'Yes. Type the pages in the order you want, such as 5, 1-2, and they are extracted in that order.'],
      ['Is extraction lossless?', 'Yes. Pages are copied as they are without re-compression, so quality is identical.'],
    ],
    related: ['split-pdf', 'remove-pages', 'organize-pdf', 'merge-pdf', 'pdf-to-jpg', 'rotate-pdf'],
  },
  /* ------------------------------------------------------------------ */
  {
    slug: 'organize-pdf', key: 'organize-pdf', cat: 'organize', icon: 'organize',
    name: 'Organize PDF', short: 'Reorder, rotate, delete and add pages visually.',
    title: 'Organize PDF Pages Online – Reorder & Sort PDF | PDF Shrink',
    description: 'Organize PDF pages online for free: drag to reorder, rotate, delete or insert blank pages, and combine pages from several PDFs. Everything runs in your browser.',
    h1: 'Organize PDF pages',
    intro: 'See every page as a thumbnail and arrange your document exactly how you want it: drag pages into a new order, rotate or delete them, insert blank pages and mix in pages from other PDFs.',
    dz: 'Select PDF files', multiple: true,
    features: ['Drag-and-drop page reordering', 'Rotate individual pages', 'Delete pages', 'Insert blank pages', 'Combine pages from multiple PDFs', 'Keyboard-accessible page controls'],
    steps: [
      'Select one or more PDFs; every page appears as a thumbnail.',
      'Drag pages to reorder them, or use the arrow buttons on each page.',
      'Use the page buttons to rotate, delete or insert a blank page after it.',
      'Press “Save organized PDF” and download your new document.',
    ],
    body: `
<h2>A visual page sorter for PDFs</h2>
<p>Organize PDF is like laying printed pages out on a desk. Each page is shown as a thumbnail with its own controls: arrows to move it, a rotate button, a button to insert a blank page after it, and a delete button. On a computer you can simply drag a page to its new position.</p>
<h3>Combine pages from several PDFs</h3>
<p>Add more than one file and all their pages land in the same grid, colour-coded by source file and labelled with file and page number (for example <em>2.3</em> is page 3 of the second file). Now you can interleave them freely — something a plain merge cannot do. A classic example: a scanner produced one PDF with all front sides and another with all back sides; drag them into the right alternating order and save one clean document.</p>
<h3>Rotate and tidy up</h3>
<p>Turn sideways scans upright, remove blank or duplicate pages and add separator pages where a printed document needs them. Rotation is stored as page metadata, so it is lossless.</p>
<h2>Tips for long documents</h2>
<ul>
<li>For simple jobs on long files, the dedicated tools can be quicker: <a href="/remove-pages/">Remove pages</a>, <a href="/extract-pages/">Extract pages</a> and <a href="/rotate-pdf/">Rotate PDF</a>.</li>
<li>To join whole files in order, use <a href="/merge-pdf/">Merge PDF</a>.</li>
<li>Thumbnails are rendered one by one; very long PDFs take a few seconds to appear in full.</li>
</ul>
<h2>Private page editing</h2>
${PRIVACY}`,
    faqs: [
      ['How do I rearrange pages in a PDF?', 'Open the PDF in Organize PDF, then drag the page thumbnails into the order you want (or use the arrow buttons) and press Save organized PDF.'],
      ['Can I combine pages from different PDFs?', 'Yes. Add several PDFs and all of their pages appear in one grid, colour-coded per file, so you can mix and reorder them freely.'],
      ['Can I add a blank page?', 'Yes. Use the plus button on any page to insert a blank page after it, or the button below the grid to add one at the end.'],
      ['Does rotating pages reduce quality?', 'No. Rotation only changes how the page is displayed; the content itself is not re-rendered.'],
      ['Is it safe for confidential documents?', 'Yes. All processing happens in your browser and nothing is uploaded.'],
    ],
    related: ['merge-pdf', 'rotate-pdf', 'remove-pages', 'extract-pages', 'split-pdf', 'add-page-numbers'],
  },
  /* ------------------------------------------------------------------ */
  {
    slug: 'rotate-pdf', key: 'rotate-pdf', cat: 'organize', icon: 'rotate',
    name: 'Rotate PDF', short: 'Rotate all or selected pages by 90°, 180° or 270°.',
    title: 'Rotate PDF Online Free – Rotate PDF Pages | PDF Shrink',
    description: 'Rotate PDF pages online for free. Turn all pages or only selected ones by 90, 180 or 270 degrees and save the PDF permanently. No upload, works in your browser.',
    h1: 'Rotate PDF pages',
    intro: 'Fix sideways or upside-down pages for good. Rotate a whole document, or click individual pages to rotate just those — then save the corrected PDF.',
    dz: 'Select PDF files', multiple: true,
    features: ['Rotate by 90°, 180° or 270°', 'Rotate all pages or only selected pages', 'Live thumbnail preview', 'Batch rotate multiple PDFs', 'Lossless: content is not re-rendered'],
    steps: [
      'Select the PDF (or several PDFs) to rotate.',
      'Choose the rotation angle: 90° right, 180° or 270° (90° left).',
      'To rotate only some pages, click their thumbnails or type the page numbers.',
      'Press “Rotate PDF” and download the corrected file.',
    ],
    body: `
<h2>Permanently rotate PDF pages</h2>
<p>Most PDF viewers can turn a page on screen, but the change is lost when you close the file or send it to someone else. This tool saves the rotation into the PDF itself, so the pages open the right way up everywhere — in browsers, on phones, in print previews and in document management systems.</p>
<h3>Rotate everything, or just some pages</h3>
<p>With a single PDF, every page is shown as a thumbnail and the preview updates as you choose an angle. Click pages to rotate only those; leave everything unselected to rotate the whole document. You can also type pages such as <code>2, 4-6</code>. Add several PDFs at once to rotate every page of all of them in one go.</p>
<h3>Which angle do I need?</h3>
<ul>
<li><strong>90°</strong> turns pages clockwise — for a page lying on its left side.</li>
<li><strong>180°</strong> flips upside-down pages, common with scanned stacks fed the wrong way.</li>
<li><strong>270°</strong> turns pages anticlockwise — for a page lying on its right side.</li>
</ul>
<p>Rotation is lossless: the page content is not redrawn or compressed, only its orientation flag changes, so the file size stays the same.</p>
<h2>More page tools</h2>
<p>To rotate pages individually by different amounts, reorder them or delete some, use <a href="/organize-pdf/">Organize PDF</a>. Scans that are crooked by a few degrees cannot be fixed by rotation; re-scan them or <a href="/crop-pdf/">crop</a> away the borders.</p>
<h2>Secure and offline-capable</h2>
${PRIVACY}`,
    faqs: [
      ['How do I rotate a PDF and save it?', 'Select your PDF, choose 90, 180 or 270 degrees, and press Rotate PDF. The downloaded file keeps the new orientation permanently.'],
      ['Can I rotate only one page?', 'Yes. Click the thumbnail of that page (or type its number) before pressing Rotate PDF; only selected pages are rotated.'],
      ['Can I rotate several PDFs at once?', 'Yes. Add multiple files and every page of each file is rotated by the chosen angle.'],
      ['Does rotating a PDF reduce its quality?', 'No. Only the page orientation setting changes; text and images are untouched.'],
      ['Is my document uploaded?', 'No. Rotation happens in your browser using pdf-lib; the file stays on your device.'],
    ],
    related: ['organize-pdf', 'crop-pdf', 'remove-pages', 'merge-pdf', 'split-pdf', 'jpg-to-pdf'],
  },
  /* ------------------------------------------------------------------ */
  {
    slug: 'jpg-to-pdf', key: 'jpg-to-pdf', cat: 'convert', icon: 'image', accept: 'image/*,.jpg,.jpeg,.png,.webp,.gif,.bmp,.avif',
    name: 'JPG to PDF', short: 'Convert JPG, PNG and other images to PDF.',
    title: 'JPG to PDF – Convert Images to PDF Online Free | PDF Shrink',
    description: 'Convert JPG, PNG, WebP and other images to PDF online for free. Choose A4, Letter or image size, orientation and margins. Images never leave your device.',
    h1: 'Convert JPG to PDF',
    intro: 'Turn photos, scans and screenshots into a PDF. Add JPG, PNG, WebP, GIF or BMP images, put them in order, choose the page size and download one PDF — or one per image.',
    dz: 'Select images', multiple: true, accept_label: 'JPG, PNG, WebP, GIF, BMP',
    features: ['JPG, PNG, WebP, GIF, BMP and AVIF input', 'A4, US Letter or original image size', 'Automatic, portrait or landscape orientation', 'Optional margins', 'Combine all images or one PDF per image', 'JPEGs embedded without re-compression'],
    steps: [
      'Select your images or drop them onto the page.',
      'Drag the images into the order you want the pages to appear.',
      'Choose page size, orientation and margin.',
      'Press “Convert to PDF” and download your PDF.',
    ],
    body: `
<h2>Images to PDF, done properly</h2>
<p>A PDF is the easiest way to send several photos or scanned pages as one tidy document that opens the same on every device. PDF Shrink places each image on its own page, centred and scaled to fit without stretching.</p>
<h3>Page size and orientation</h3>
<ul>
<li><strong>A4</strong> or <strong>US Letter</strong> give you a standard printable document — the right choice for forms, receipts and homework.</li>
<li><strong>Same as image</strong> makes every page exactly the size of its picture, with no white borders; ideal for photo albums and screenshots.</li>
<li><strong>Auto orientation</strong> turns the page landscape for wide images and portrait for tall ones, so nothing ends up tiny.</li>
</ul>
<p>Add a small or large margin if the document will be printed or hole-punched.</p>
<h3>Quality</h3>
<p>JPEG photos are embedded exactly as they are, with no re-compression, so the PDF looks identical to your originals. PNG images keep their lossless quality and transparency. Other formats — WebP, GIF, BMP and AVIF — are decoded by your browser and stored losslessly. If the resulting PDF is too big to send, run it through <a href="/">Compress PDF</a>.</p>
<h2>Popular uses</h2>
<ul>
<li>Scan documents with your phone camera and submit them as a single PDF.</li>
<li>Combine receipts or ID photos for an application.</li>
<li>Turn screenshots or slides into a shareable handout.</li>
</ul>
<p>Need the reverse? <a href="/pdf-to-jpg/">PDF to JPG</a> turns PDF pages back into images. Scanned images can be made searchable with <a href="/ocr-pdf/">OCR PDF</a>.</p>
<h2>Your photos stay on your device</h2>
${PRIVACY}`,
    faqs: [
      ['How do I convert JPG images to a PDF?', 'Select your JPG files, arrange them in order, choose a page size and press Convert to PDF. All images are combined into one PDF that downloads immediately.'],
      ['Can I convert PNG, WebP or HEIC images?', 'PNG, WebP, GIF, BMP and AVIF are supported. HEIC photos from iPhones need to be exported as JPG first, as most browsers cannot decode HEIC.'],
      ['Will my photos lose quality?', 'No. JPEG images are embedded without re-compression and other formats are stored losslessly.'],
      ['Can I make a separate PDF for each image?', 'Yes. Tick “Create a separate PDF for each image” and you will receive one PDF per picture, downloadable as a ZIP.'],
      ['Are my images uploaded?', 'No. The PDF is generated in your browser and your images never leave your device.'],
    ],
    related: ['pdf-to-jpg', 'merge-pdf', '', 'ocr-pdf', 'organize-pdf', 'watermark-pdf'],
  },
  /* ------------------------------------------------------------------ */
  {
    slug: 'pdf-to-jpg', key: 'pdf-to-jpg', cat: 'convert', icon: 'photo',
    name: 'PDF to JPG', short: 'Turn PDF pages into JPG or PNG images.',
    title: 'PDF to JPG – Convert PDF to Images Online Free | PDF Shrink',
    description: 'Convert PDF to JPG or PNG online for free. Save every page as a high-resolution image (72–300 dpi) or extract embedded pictures, downloaded as a ZIP. No upload.',
    h1: 'Convert PDF to JPG',
    intro: 'Save each page of a PDF as a JPG or PNG image at the resolution you choose, or pull out the photos embedded in it. Multiple pages are bundled into a ZIP.',
    dz: 'Select PDF files', multiple: true,
    features: ['JPG or PNG output', '72, 150 or 300 dpi', 'Convert every page to an image', 'Extract embedded images', 'Batch conversion with ZIP download'],
    steps: [
      'Select one or more PDFs.',
      'Choose “Convert pages” for one image per page, or “Extract images” to pull out embedded pictures.',
      'Pick JPG or PNG and the resolution.',
      'Press “Convert” and download the images individually or as a ZIP.',
    ],
    body: `
<h2>PDF pages as images</h2>
<p>Images are easier than PDFs to post on social media, insert into presentations, attach to chat messages or use as thumbnails. PDF Shrink renders each page with <strong>pdf.js</strong>, the PDF engine built into Firefox, so fonts, vector graphics and transparency look just like they do in a viewer.</p>
<h3>Choosing a resolution</h3>
<ul>
<li><strong>72 dpi</strong> — small images for previews, websites and messaging.</li>
<li><strong>150 dpi</strong> — sharp on modern screens; a good default for slides and documents.</li>
<li><strong>300 dpi</strong> — print quality; an A4 page becomes roughly 2480 × 3508 pixels.</li>
</ul>
<h3>JPG or PNG?</h3>
<p>JPG files are smaller and perfect for pages with photos. PNG is lossless, keeps text razor-sharp and suits diagrams, charts and pages that are mostly text — at the cost of larger files.</p>
<h2>Extract the original images</h2>
<p>Choose “Extract images” to save the pictures embedded in the PDF instead of whole pages — for example the photos in a brochure or the scans inside a report. Images are saved at their native resolution, and duplicates that appear on several pages are only saved once. Very small decorative elements are skipped.</p>
<h2>Good to know</h2>
<ul>
<li>Converting many pages at 300 dpi needs a fair amount of memory; on phones, 150 dpi is safer for long documents.</li>
<li>To convert only a few pages, first use <a href="/extract-pages/">Extract pages</a>.</li>
<li>To go the other way, use <a href="/jpg-to-pdf/">JPG to PDF</a>.</li>
</ul>
<h2>Private conversion</h2>
${PRIVACY}`,
    faqs: [
      ['How do I convert a PDF to JPG?', 'Select the PDF, choose JPG and a resolution, and press Convert. Each page becomes a JPG image; several pages can be downloaded together as a ZIP.'],
      ['What resolution should I choose?', 'Use 150 dpi for screens and documents, 300 dpi if you need to print the images, and 72 dpi for small previews.'],
      ['Can I convert a PDF to PNG instead?', 'Yes. Choose PNG as the format for lossless images with perfectly sharp text.'],
      ['Can I extract only the pictures from a PDF?', 'Yes. Choose “Extract images” to save the embedded images at their original resolution instead of whole pages.'],
      ['Is my PDF uploaded to a server?', 'No. Pages are rendered in your browser with pdf.js and never leave your device.'],
    ],
    related: ['jpg-to-pdf', 'pdf-to-text', 'extract-pages', '', 'ocr-pdf', 'split-pdf'],
  },
  /* ------------------------------------------------------------------ */
  {
    slug: 'add-page-numbers', key: 'add-page-numbers', cat: 'edit', icon: 'hash',
    name: 'Add page numbers', short: 'Number PDF pages with your own format and position.',
    title: 'Add Page Numbers to PDF Online Free | PDF Shrink',
    description: 'Add page numbers to a PDF online for free. Choose position, format such as “Page 1 of 10”, start number, font size and colour. Fast, private, no upload required.',
    h1: 'Add page numbers to a PDF',
    intro: 'Number the pages of any PDF in seconds. Choose where the numbers go, how they look — “1”, “Page 1 of 12”, “1 / 12” or your own text — and which page to start on.',
    dz: 'Select PDF files', multiple: true,
    features: ['Six positions: top or bottom, left, centre or right', 'Formats like “Page {n} of {total}”', 'Custom start number', 'Skip the first pages (e.g. a cover)', 'Font size, colour and margin', 'Batch numbering'],
    steps: [
      'Select the PDF (or several PDFs) to number.',
      'Choose a position and a format, or type your own text using {n} and {total}.',
      'Set the first number, the page to start on, the font size and colour.',
      'Press “Add page numbers” and download the numbered PDF.',
    ],
    body: `
<h2>Professional page numbering</h2>
<p>Page numbers make long documents easy to navigate, discuss and print. They are essential for theses, legal bundles, manuals and anything that will be referenced as “see page 12”. PDF Shrink writes the numbers directly into the page content as real text, so they print correctly and stay searchable.</p>
<h3>Formats and custom text</h3>
<p>Pick a preset or write your own template. <code>{n}</code> is replaced by the page number and <code>{total}</code> by the number of numbered pages, so <code>Page {n} of {total}</code> produces “Page 3 of 20”. You can add any other text, for example <code>Exhibit A – {n}</code>.</p>
<h3>Start where you need to</h3>
<ul>
<li><strong>Start numbering on page</strong> skips a cover or table of contents: set it to 3 and the first two pages stay unnumbered.</li>
<li><strong>First number</strong> lets a chapter continue from a previous file — start at 41 if the previous part ended on page 40.</li>
</ul>
<h3>Position and style</h3>
<p>Numbers can be placed at the top or bottom, aligned left, centre or right. Increase the distance from the edge if your printer cuts close to the border, and pick a colour that matches your document. Numbers are set in Helvetica, the standard sans-serif font available in every PDF reader.</p>
<h2>Combine with other tools</h2>
<p>Numbering a document made of several files? <a href="/merge-pdf/">Merge them</a> first so numbering runs continuously. To add a “Confidential” or “Draft” mark instead, use <a href="/watermark-pdf/">Watermark PDF</a>.</p>
<h2>Done on your device</h2>
${PRIVACY}`,
    faqs: [
      ['How do I add page numbers to a PDF?', 'Select the PDF, choose a position and format, and press Add page numbers. The numbers are written into the pages and the new PDF downloads immediately.'],
      ['Can I use the format “Page 1 of 10”?', 'Yes. Choose that preset or type Page {n} of {total} in the custom text field.'],
      ['How do I skip the cover page?', 'Set “Start numbering on page” to 2 (or later). Pages before it are left without a number.'],
      ['Can I start from a number other than 1?', 'Yes. Set “First number” to any value, for example 41 to continue from a previous document.'],
      ['Are the page numbers searchable text?', 'Yes. They are added as real text using a standard PDF font, not as an image.'],
    ],
    related: ['watermark-pdf', 'merge-pdf', 'organize-pdf', 'edit-pdf-metadata', 'sign-pdf', 'crop-pdf'],
  },
  /* ------------------------------------------------------------------ */
  {
    slug: 'watermark-pdf', key: 'watermark-pdf', cat: 'edit', icon: 'drop',
    name: 'Watermark PDF', short: 'Stamp text or an image over your PDF pages.',
    title: 'Watermark PDF Online Free – Add Text or Image | PDF Shrink',
    description: 'Add a watermark to PDF online for free. Stamp text like CONFIDENTIAL or your logo, set opacity, rotation and position, or tile it across every page. No upload.',
    h1: 'Add a watermark to PDF',
    intro: 'Mark documents as Confidential, Draft or Copy, or brand them with your logo. Choose text or an image, set the opacity, angle and position, and apply it to all or selected pages.',
    dz: 'Select PDF files', multiple: true,
    features: ['Text or image (PNG/JPG) watermarks', 'Opacity, rotation and colour control', 'Nine positions or tiled pattern', 'All pages or selected pages', 'Unicode text such as Bengali supported', 'Batch watermarking'],
    steps: [
      'Select the PDF files to watermark.',
      'Choose a text watermark and type it, or choose an image watermark and pick your logo.',
      'Set the size, colour, opacity, rotation and position (or tiled).',
      'Optionally limit it to certain pages, then press “Add watermark” and download.',
    ],
    body: `
<h2>Why watermark a PDF?</h2>
<p>A watermark tells every reader how a document should be treated and who it belongs to. Use it to mark drafts that must not be mistaken for final versions, label confidential material, brand proposals and portfolios with your logo, or discourage copying of sample documents.</p>
<h3>Text watermarks</h3>
<p>Type any text — “CONFIDENTIAL”, “DRAFT”, “SAMPLE”, a client's name or a date. Choose a colour and size, then lower the opacity so the page underneath stays readable; 20–40% works well for most documents. A 45° diagonal across the centre is the classic look, while a small horizontal mark in a corner is more discreet. Text in non-Latin scripts, such as Bengali, Arabic or Chinese, is rendered by your browser and stamped as a high-resolution image so it always displays correctly.</p>
<h3>Image watermarks</h3>
<p>Upload a PNG or JPG logo and set its width as a percentage of the page. PNGs with a transparent background give the cleanest result. Combine low opacity with the centre position for a subtle background mark.</p>
<h3>Tiled watermarks</h3>
<p>The tiled option repeats the watermark across the whole page, which makes it much harder to crop or edit out — useful for ID copies you send to landlords, banks or employers.</p>
<h2>Good practice</h2>
<ul>
<li>Watermark copies of identity documents with the recipient and purpose, e.g. “For ABC Rentals only – 2025”.</li>
<li>Combine with <a href="/protect-pdf/">Protect PDF</a> to stop people from editing the watermarked file.</li>
<li>After watermarking, <a href="/flatten-pdf/">flatten</a> forms if the document contains fillable fields.</li>
</ul>
<h2>Watermark privately</h2>
${PRIVACY}`,
    faqs: [
      ['How do I add a watermark to a PDF?', 'Select your PDF, type the watermark text or choose an image, adjust opacity, rotation and position, and press Add watermark. The watermarked PDF downloads straight away.'],
      ['Can I use my logo as a watermark?', 'Yes. Choose Image, select a PNG or JPG logo and set its width as a percentage of the page. Transparent PNGs look best.'],
      ['Can I watermark only some pages?', 'Yes. Enter the pages, such as 1-3 or 2, 5, in the Pages field. Leave it empty to watermark every page.'],
      ['Can the watermark be removed?', 'The watermark becomes part of the page content. It is not impossible for a determined person with editing software to remove, but a tiled watermark makes it much harder.'],
      ['Are my files uploaded?', 'No. The watermark is applied in your browser and your PDF never leaves your device.'],
    ],
    related: ['add-page-numbers', 'protect-pdf', 'sign-pdf', 'flatten-pdf', 'edit-pdf-metadata', ''],
  },
  /* ------------------------------------------------------------------ */
  {
    slug: 'sign-pdf', key: 'sign-pdf', cat: 'security', icon: 'pen',
    name: 'Sign PDF', short: 'Draw, type or upload a signature and place it.',
    title: 'Sign PDF Online Free – Add Signature to PDF | PDF Shrink',
    description: 'Sign a PDF online for free. Draw, type or upload your signature, drag it onto any page, add the date or text, and download. Your document never leaves the browser.',
    h1: 'Sign a PDF online',
    intro: 'Add your signature to contracts, forms and letters without printing anything. Draw it, type it in a handwriting style or upload an image, then drag it exactly where it belongs.',
    dz: 'Select a PDF file', multiple: false,
    fonts: 'Caveat:wght@600&family=Dancing+Script:wght@600&family=Great+Vibes&family=Satisfy',
    features: ['Draw with mouse, finger or stylus', 'Type your name in four handwriting styles', 'Upload a signature image', 'Drag, resize and place on any page', 'Add the date and extra text', 'Black, blue or red ink'],
    steps: [
      'Select the PDF you need to sign.',
      'Create your signature: draw it, type your name, or upload an image.',
      'Press “Add signature”, then drag it into place and resize it with the corner handle.',
      'Use the page arrows to sign other pages, and add the date or text if needed.',
      'Press “Sign & download” to save the signed PDF.',
    ],
    body: `
<h2>Sign documents without printing</h2>
<p>Printing a page just to sign it and scan it again wastes time and paper — and the scan usually looks worse than the original. With PDF Shrink you can sign directly on the PDF: the page is shown as a large preview, and your signature is placed exactly where you drop it.</p>
<h3>Three ways to create a signature</h3>
<ul>
<li><strong>Draw</strong> — use a mouse, touchpad, finger or stylus in the signature box. On a phone or tablet it feels just like signing on paper.</li>
<li><strong>Type</strong> — enter your name and choose one of four handwriting fonts.</li>
<li><strong>Upload</strong> — use a photo or scan of your real signature. A PNG with a transparent background gives the cleanest result.</li>
</ul>
<h3>Place it precisely</h3>
<p>Press “Add signature” and it appears on the current page. Drag it into position, use the corner handle to resize it, or click anywhere on the page to move the selected item there. Use the page arrows to add initials to every page, and add the date or short text such as your printed name or “Approved”.</p>
<h2>Electronic vs digital signatures</h2>
<p>This tool creates a visual <em>electronic signature</em>: an image of your signature embedded in the page. In many countries and situations — everyday contracts, HR forms, delivery notes, rental agreements — this is accepted. It is <strong>not</strong> a certificate-based <em>digital signature</em> that cryptographically proves who signed and that nothing changed afterwards. If an organisation requires a qualified or certificate-based signature, use the service they specify.</p>
<p>After signing, you may want to <a href="/flatten-pdf/">flatten</a> any remaining form fields or <a href="/protect-pdf/">add a password</a> before sending.</p>
<h2>Your signature stays with you</h2>
${PRIVACY}
<p>Your signature image is created in the page and is not saved anywhere: close the tab and it is gone.</p>`,
    faqs: [
      ['How can I sign a PDF for free?', 'Open the PDF here, draw or type your signature, press Add signature, drag it into place and press Sign & download. There is no account, fee or watermark.'],
      ['Can I sign a PDF on my phone?', 'Yes. The page works on phones and tablets, and you can draw your signature with your finger.'],
      ['Is an electronic signature legally binding?', 'In many countries simple electronic signatures are valid for everyday agreements, but rules vary by country and document type. This tool does not create certificate-based digital signatures; check what the recipient requires.'],
      ['Can I add the date next to my signature?', 'Yes. Press “Add today’s date” and drag the date where you need it. You can also add any short text.'],
      ['Is my signature stored or uploaded?', 'No. The signature and your document are processed in your browser only and are discarded when you close the page.'],
    ],
    related: ['protect-pdf', 'flatten-pdf', 'watermark-pdf', 'add-page-numbers', 'merge-pdf', 'unlock-pdf'],
  },
  /* ------------------------------------------------------------------ */
  {
    slug: 'protect-pdf', key: 'protect-pdf', cat: 'security', icon: 'lock',
    name: 'Protect PDF', short: 'Add a password and restrict printing or copying.',
    title: 'Protect PDF with Password Online Free | PDF Shrink',
    description: 'Password protect a PDF online for free. Encrypt it and control printing, copying and editing permissions. Your file is encrypted locally and never uploaded.',
    h1: 'Protect PDF with a password',
    intro: 'Encrypt a PDF so only people with the password can open it. Optionally restrict printing, copying and editing — the encryption happens on your device, so the unprotected file never travels anywhere.',
    dz: 'Select PDF files', multiple: true,
    features: ['128-bit encryption', 'Password required to open', 'Optional separate owner password', 'Control printing, copying and editing', 'Batch protect several PDFs'],
    steps: [
      'Select the PDF you want to protect.',
      'Type a password and repeat it.',
      'Optionally open “Permissions” to set an owner password and allow or block printing, copying and editing.',
      'Press “Protect PDF” and download the encrypted file.',
    ],
    body: `
<h2>Why password-protect a PDF?</h2>
<p>Email attachments get forwarded, cloud links get shared and laptops get lost. Encrypting a PDF means its contents stay unreadable without the password, wherever the file ends up. It is a simple, widely supported way to protect payslips, medical records, tax documents, contracts and anything containing personal data.</p>
<h3>Open password and owner password</h3>
<p>The <strong>password</strong> you type is the <em>open</em> (user) password: every PDF reader will ask for it before showing the document. The optional <strong>owner password</strong> controls permissions; if you leave it empty, the open password is used for both.</p>
<h3>Permissions</h3>
<p>You can allow or block printing, copying text and images, and editing or annotating. Reputable PDF readers respect these restrictions, but they are a policy rather than strong protection — the open password is what really keeps the content safe.</p>
<h2>Choosing a good password</h2>
<ul>
<li>Use at least 10–12 characters; a short phrase of unrelated words is easy to remember and hard to guess.</li>
<li>Send the password through a different channel than the file — for example the file by email and the password by text message.</li>
<li>Store the password somewhere safe. <strong>There is no way to recover a forgotten password</strong>, and we never see it.</li>
</ul>
<h2>How the encryption works</h2>
<p>PDF Shrink uses Ghostscript (compiled to WebAssembly) to write a new copy of your PDF with 128-bit encryption (PDF security handler revision 3), which every common reader supports. Because the document is re-written, fillable form fields may be flattened into the page. To remove the password later, use <a href="/unlock-pdf/">Unlock PDF</a>.</p>
<h2>Encrypted on your device</h2>
${PRIVACY}`,
    faqs: [
      ['How do I put a password on a PDF?', 'Select the PDF, type a password twice and press Protect PDF. The downloaded file asks for that password whenever it is opened.'],
      ['Can I stop people from printing or copying my PDF?', 'Yes. Under Permissions, untick printing, copying or editing. Most PDF readers enforce these restrictions.'],
      ['What encryption is used?', 'The PDF is encrypted with 128-bit keys using the standard PDF security handler (revision 3), supported by Adobe Reader, browsers and mobile apps.'],
      ['What if I forget the password?', 'The password cannot be recovered. Keep a copy of the unprotected original or store the password in a password manager.'],
      ['Is my password or file sent anywhere?', 'No. Encryption happens in your browser; neither the file nor the password leaves your device.'],
    ],
    related: ['unlock-pdf', 'sign-pdf', 'watermark-pdf', 'edit-pdf-metadata', '', 'flatten-pdf'],
  },
  /* ------------------------------------------------------------------ */
  {
    slug: 'unlock-pdf', key: 'unlock-pdf', cat: 'security', icon: 'unlock',
    name: 'Unlock PDF', short: 'Remove a PDF password and restrictions.',
    title: 'Unlock PDF Online Free – Remove PDF Password | PDF Shrink',
    description: 'Unlock a PDF online for free: remove the open password (you need to know it) and printing or copying restrictions. Decrypted in your browser, never uploaded.',
    h1: 'Unlock PDF – remove the password',
    intro: 'Tired of typing a password every time you open a PDF, or blocked from printing it? Enter the password once and save an unlocked copy without restrictions.',
    dz: 'Select PDF files', multiple: true,
    features: ['Remove open (user) passwords', 'Remove printing, copying and editing restrictions', 'AES and RC4 encrypted PDFs', 'Batch unlock with one password', 'Decrypted locally'],
    steps: [
      'Select the password-protected PDF.',
      'Type its password. If the PDF opens without one and only restricts printing or copying, leave the field empty.',
      'Press “Unlock PDF”.',
      'Download the unlocked copy.',
    ],
    body: `
<h2>Remove a password you know</h2>
<p>Bank statements, payslips and utility bills often arrive as password-protected PDFs. That is sensible in transit, but annoying when you need to archive them, merge them or upload them to a portal that cannot handle encrypted files. Unlock PDF opens the document with the password you provide and saves a clean, unencrypted copy.</p>
<p><strong>This tool does not crack or guess passwords.</strong> You must know the password to remove it. This keeps the tool on the right side of the law and of common sense: it is meant for your own documents.</p>
<h3>Restricted PDFs without an open password</h3>
<p>Some PDFs open normally but stop you from printing, copying text or filling them in. These use only an owner password. You can usually unlock them with the password field left empty — the restrictions are removed and the content is unchanged.</p>
<h3>Supported encryption</h3>
<p>Both older RC4 encryption and modern AES (128-bit and 256-bit) are supported. Decryption is done by Ghostscript compiled to WebAssembly, which then writes a fresh, unprotected PDF.</p>
<h2>What can I do with an unlocked PDF?</h2>
<ul>
<li><a href="/merge-pdf/">Merge</a> statements into one yearly file.</li>
<li><a href="/">Compress</a> or <a href="/split-pdf/">split</a> it, which requires an unencrypted file.</li>
<li>Copy text from it, or <a href="/pdf-to-text/">extract all text</a>.</li>
</ul>
<p>Only remove protection from documents you own or are authorised to modify, and store unlocked copies of sensitive files carefully. To add a new password later, use <a href="/protect-pdf/">Protect PDF</a>.</p>
<h2>Decrypted privately</h2>
${PRIVACY}`,
    faqs: [
      ['How do I remove a password from a PDF?', 'Select the PDF, type its password and press Unlock PDF. You get a copy that opens without a password and has no printing or copying restrictions.'],
      ['Can you unlock a PDF if I forgot the password?', 'No. This tool needs the correct password; it does not crack or guess passwords.'],
      ['How do I remove printing or copying restrictions?', 'If the PDF opens without a password, leave the password field empty and press Unlock PDF to remove the restrictions.'],
      ['Which encryption types are supported?', 'Standard PDF encryption with RC4 (40 and 128-bit) and AES (128 and 256-bit) is supported.'],
      ['Is it safe to unlock bank statements here?', 'Yes. The file and password stay in your browser; nothing is uploaded or stored.'],
    ],
    related: ['protect-pdf', '', 'merge-pdf', 'pdf-to-text', 'split-pdf', 'repair-pdf'],
  },
  /* ------------------------------------------------------------------ */
  {
    slug: 'pdf-to-text', key: 'pdf-to-text', cat: 'convert', icon: 'text', textOut: true,
    name: 'PDF to Text', short: 'Extract all text from a PDF to a .txt file.',
    title: 'PDF to Text Converter – Extract Text from PDF | PDF Shrink',
    description: 'Extract text from PDF files online for free. Convert PDF to plain text (.txt), copy it to the clipboard or download it, with optional page separators. No upload.',
    h1: 'Convert PDF to text',
    intro: 'Pull all the text out of a PDF as plain text you can copy, search, edit or paste into other apps. Download it as a .txt file or copy it in one click.',
    dz: 'Select PDF files', multiple: true,
    features: ['Plain-text (.txt) output', 'Copy to clipboard', 'Optional page separators', 'Batch extraction', 'Unicode text in any language'],
    steps: [
      'Select one or more PDFs.',
      'Choose whether to add “--- Page N ---” separators.',
      'Press “Extract text”.',
      'Copy the text from the box, or download it as a .txt file.',
    ],
    body: `
<h2>Get the text out of any PDF</h2>
<p>Copying text from a PDF viewer page by page is slow and often mangles line breaks. PDF to Text reads the text layer of every page with <strong>pdf.js</strong> and rebuilds it line by line, giving you clean plain text you can paste into a word processor, a spreadsheet, a translation tool, an AI assistant or a search index.</p>
<h3>What you get</h3>
<ul>
<li>The text of every page, in reading order, with line breaks preserved.</li>
<li>Optional separators like <code>--- Page 3 ---</code>, useful for quoting or reviewing long documents.</li>
<li>A .txt file per PDF (UTF-8, so Bengali, Arabic, Chinese and other scripts are kept intact) — several files are bundled as a ZIP.</li>
</ul>
<h3>What about scanned PDFs?</h3>
<p>A scanned document is a picture of text, not text. If the result is empty or nearly empty, your PDF is probably a scan; use <a href="/ocr-pdf/">OCR PDF</a> to recognise the text from the images. OCR also lets you produce a searchable PDF.</p>
<h3>Layout and tables</h3>
<p>Plain text has no columns or formatting, so tables become lines of values and multi-column layouts may interleave. For most uses — searching, quoting, summarising or translating — that is exactly what you want.</p>
<h2>Uses</h2>
<ul>
<li>Feed reports and papers into note-taking or AI tools.</li>
<li>Search a long contract for specific clauses.</li>
<li>Reuse your own content from an old PDF when the original document is lost.</li>
</ul>
<h2>Private extraction</h2>
${PRIVACY}`,
    faqs: [
      ['How do I extract text from a PDF?', 'Select the PDF and press Extract text. The text appears in a box where you can copy it, and you can download it as a .txt file.'],
      ['Why is the extracted text empty?', 'The PDF is probably a scan or image, so it has no text layer. Use the OCR PDF tool to recognise the text instead.'],
      ['Does it work with non-English text?', 'Yes. Text is extracted as Unicode and saved as UTF-8, so all languages are preserved as long as the PDF contains real text.'],
      ['Can I convert several PDFs at once?', 'Yes. Each PDF gets its own .txt file, and they can be downloaded together as a ZIP.'],
      ['Is my PDF uploaded?', 'No. Text extraction runs in your browser with pdf.js.'],
    ],
    related: ['ocr-pdf', 'pdf-to-jpg', 'unlock-pdf', 'edit-pdf-metadata', 'split-pdf', ''],
  },
  /* ------------------------------------------------------------------ */
  {
    slug: 'ocr-pdf', key: 'ocr-pdf', cat: 'convert', icon: 'scan', textOut: true, accept: 'application/pdf,.pdf,image/*',
    name: 'OCR PDF', short: 'Make scanned PDFs searchable (English and Bengali).',
    title: 'OCR PDF Online Free – Searchable PDF & Text | PDF Shrink',
    description: 'OCR scanned PDFs and images online for free. Recognise English and Bengali text, download a searchable PDF or plain text. Tesseract runs in your browser, no upload.',
    h1: 'OCR PDF – make scanned PDFs searchable',
    intro: 'Turn scans and photos of documents into searchable, copyable text. Recognise English and Bengali (বাংলা), then download a searchable PDF with an invisible text layer and a .txt file.',
    dz: 'Select a PDF or image', multiple: false, accept_label: 'PDF, JPG, PNG',
    features: ['English and Bengali recognition', 'Searchable PDF with invisible text layer', 'Plain-text output', 'Works with scanned PDFs and images', 'Original page appearance preserved', 'Tesseract OCR engine in your browser'],
    steps: [
      'Select a scanned PDF or an image of a document.',
      'Tick the language(s) in the document: English, Bengali, or both.',
      'Choose “Searchable PDF + text” or “Text only”.',
      'Press “Run OCR” and wait while each page is recognised.',
      'Copy the text or download the searchable PDF and .txt file.',
    ],
    body: `
<h2>What OCR does</h2>
<p>Optical character recognition (OCR) looks at the image of a page and works out which letters and words it contains. A scanned contract, a photographed receipt or an old typed letter is just a picture until OCR turns it into text you can search with Ctrl+F, select, copy and paste.</p>
<p>PDF Shrink uses <strong>Tesseract</strong>, the open-source OCR engine originally developed at HP and later maintained by Google, compiled to WebAssembly (tesseract.js). Each page is rendered at 200 dpi and recognised on your own computer.</p>
<h3>Searchable PDF</h3>
<p>With “Searchable PDF + text”, the recognised words are laid over each original page as an invisible text layer, positioned where the words appear. The page looks exactly as before — no re-compression, no visible changes — but you can now search and select the text. Pages where no text is found are left unchanged.</p>
<h3>English and Bengali</h3>
<p>Choose the language of your document for the best accuracy; tick both for mixed English–Bengali documents. Language data (a few megabytes per language) is downloaded the first time and cached by your browser.</p>
<h2>Getting accurate results</h2>
<ul>
<li>Scans at 200–300 dpi with clear, straight text give the best results.</li>
<li>Photos should be well lit, sharp and taken straight on.</li>
<li>Handwriting, very decorative fonts and low-contrast backgrounds are recognised poorly — check important numbers.</li>
<li>OCR is computationally heavy: expect a few seconds per page, longer on phones.</li>
</ul>
<p>If your PDF already has selectable text, <a href="/pdf-to-text/">PDF to Text</a> is instant and exact. After OCR you can <a href="/">compress</a> the searchable PDF or <a href="/merge-pdf/">merge</a> it with other documents.</p>
<h2>Private OCR</h2>
${PRIVACY}`,
    faqs: [
      ['How do I make a scanned PDF searchable?', 'Select the scanned PDF, choose its language, keep “Searchable PDF + text” selected and press Run OCR. The downloaded PDF looks the same but its text can be searched and copied.'],
      ['Which languages are supported?', 'English and Bengali (Bangla). You can select both for documents that mix the two languages.'],
      ['Can I OCR a photo or image?', 'Yes. Select a JPG or PNG image of a document; you will get the recognised text and a searchable PDF.'],
      ['How accurate is the OCR?', 'Clean printed text is usually recognised very accurately. Accuracy drops for blurry photos, handwriting and unusual fonts, so check important details.'],
      ['Is my scan uploaded to an OCR server?', 'No. Recognition runs in your browser using Tesseract compiled to WebAssembly; only the language data is downloaded.'],
    ],
    related: ['pdf-to-text', 'jpg-to-pdf', '', 'pdf-to-jpg', 'merge-pdf', 'pdf-to-pdfa'],
  },
  /* ------------------------------------------------------------------ */
  {
    slug: 'crop-pdf', key: 'crop-pdf', cat: 'edit', icon: 'crop',
    name: 'Crop PDF', short: 'Trim margins or cut a PDF to a selected area.',
    title: 'Crop PDF Online Free – Trim PDF Margins | PDF Shrink',
    description: 'Crop PDF pages online for free. Trim white margins in millimetres or draw the area to keep on a page preview, for all or selected pages. Private, no upload.',
    h1: 'Crop PDF pages',
    intro: 'Remove wide white margins, scanner borders or unwanted edges. Type margins in millimetres or draw the area to keep directly on the page preview.',
    dz: 'Select a PDF file', multiple: false,
    features: ['Draw the crop area on a preview', 'Precise margins in millimetres', 'All pages or selected pages', 'Handles rotated pages', 'Vector content stays sharp'],
    steps: [
      'Select the PDF to crop; the first page is shown as a preview.',
      'Drag on the preview to draw the area you want to keep, or type the margins in millimetres.',
      'Optionally enter which pages to crop.',
      'Press “Crop PDF” and download the result.',
    ],
    body: `
<h2>Why crop a PDF?</h2>
<p>Many PDFs waste space: academic papers with wide margins, slides exported with borders, scans with dark edges from the scanner lid. Cropping makes the content larger on phones and e-readers, removes distractions and gives printed handouts a cleaner look.</p>
<h3>Two ways to set the crop</h3>
<p><strong>Draw it.</strong> The first page is shown as a preview. Drag a rectangle over the part you want to keep and the margin fields fill in automatically. The shaded area outside the rectangle is what will be cut away.</p>
<p><strong>Type it.</strong> Enter exact margins in millimetres for the top, right, bottom and left. This is ideal when you need consistent results, for example trimming 15 mm from every side.</p>
<h3>All pages or some</h3>
<p>By default every page is cropped with the same margins, measured from each page's own edges. Use the pages field (for example <code>2-10</code>) to leave covers or appendices untouched.</p>
<h2>How cropping works</h2>
<p>PDF Shrink sets each page's visible area (its CropBox and MediaBox) to the region you chose. Content outside is hidden rather than re-rendered, so text stays sharp and searchable and the file size hardly changes. Because the hidden content technically remains in the file, cropping is <em>not</em> a safe way to remove sensitive information — use <a href="/remove-pages/">Remove pages</a> for whole pages, or redact with a dedicated tool.</p>
<p>Pages that display rotated are cropped according to what you see. To straighten sideways pages first, use <a href="/rotate-pdf/">Rotate PDF</a>.</p>
<h2>Cropped on your device</h2>
${PRIVACY}`,
    faqs: [
      ['How do I crop a PDF?', 'Select the PDF, drag on the preview to mark the area to keep (or type margins in millimetres) and press Crop PDF.'],
      ['Can I crop only certain pages?', 'Yes. Enter the pages to crop, such as 2-10, in the pages field. Leave it empty to crop every page.'],
      ['Does cropping reduce quality?', 'No. Cropping only changes the visible area of each page; text and images are not re-rendered.'],
      ['Does cropping delete the hidden content?', 'No. Content outside the crop area is hidden but remains in the file, so do not rely on cropping to remove confidential information.'],
      ['Is the PDF uploaded?', 'No. Cropping happens in your browser and the file stays on your device.'],
    ],
    related: ['rotate-pdf', 'organize-pdf', '', 'pdf-to-jpg', 'remove-pages', 'watermark-pdf'],
  },
  /* ------------------------------------------------------------------ */
  {
    slug: 'edit-pdf-metadata', key: 'edit-pdf-metadata', cat: 'edit', icon: 'tag',
    name: 'Edit PDF metadata', short: 'Change or remove title, author and keywords.',
    title: 'Edit PDF Metadata Online – Change or Remove | PDF Shrink',
    description: 'View and edit PDF metadata online for free: title, author, subject, keywords, creator and producer — or remove all metadata for privacy. Runs in your browser.',
    h1: 'Edit or remove PDF metadata',
    intro: 'See the hidden properties stored in a PDF and change them — title, author, subject, keywords, creator and producer — or strip all metadata before you share the file.',
    dz: 'Select a PDF file', multiple: false,
    features: ['View existing metadata and dates', 'Edit title, author, subject, keywords', 'Edit creator and producer', 'Remove all metadata including XMP', 'Content left untouched'],
    steps: [
      'Select the PDF; its current metadata is shown.',
      'Edit the fields you want to change, or tick “Remove all metadata”.',
      'Press “Save PDF”.',
      'Download the updated file.',
    ],
    body: `
<h2>What is PDF metadata?</h2>
<p>Besides its pages, every PDF carries a set of document properties: a title, the author's name, a subject, keywords, the program that created it, the software that produced it, and creation and modification dates. You rarely see them, but they appear in the document properties dialog, in browser tab titles and in search engine results for PDFs published online.</p>
<h3>Why edit metadata?</h3>
<ul>
<li><strong>Better titles</strong> — browsers show the PDF title in the tab; “Annual report 2025” looks far better than “Microsoft Word – final_v7.docx”.</li>
<li><strong>Search visibility</strong> — search engines use the title and subject of PDFs you publish on your website.</li>
<li><strong>Organisation</strong> — keywords and subjects help document management systems and desktop search.</li>
<li><strong>Correct authorship</strong> — fix the author when a document was created on someone else's computer.</li>
</ul>
<h3>Remove metadata for privacy</h3>
<p>Metadata can reveal more than you intend: your full name or username, your organisation, the software you use, and when the document was written. Before sending a CV, a legal document or anything to an unknown recipient, tick “Remove all metadata” to delete the information dictionary and the embedded XMP metadata packet.</p>
<p>The pages themselves are not modified. Note that names and other details can also appear inside the content — in headers, comments or form fields — which metadata removal does not touch. To clear form fields, consider <a href="/flatten-pdf/">Flatten PDF</a>.</p>
<h2>Related tools</h2>
<p>Pair metadata editing with <a href="/protect-pdf/">Protect PDF</a> for confidential documents or <a href="/pdf-to-pdfa/">PDF to PDF/A</a> for archiving.</p>
<h2>Edited locally</h2>
${PRIVACY}`,
    faqs: [
      ['How do I change the title of a PDF?', 'Select the PDF, edit the Title field and press Save PDF. The new title appears in PDF readers and browser tabs.'],
      ['How do I remove metadata from a PDF?', 'Select the PDF, tick “Remove all metadata” and press Save PDF. The title, author, dates, producer and XMP metadata are deleted.'],
      ['Does editing metadata change my document?', 'No. Only the document properties change; the pages are untouched.'],
      ['Why does my PDF show the wrong author?', 'The author is usually taken from the account name of the computer that created the file. You can correct it here.'],
      ['Is my PDF uploaded?', 'No. Metadata is read and written in your browser and nothing is sent anywhere.'],
    ],
    related: ['protect-pdf', 'pdf-to-pdfa', 'flatten-pdf', 'add-page-numbers', 'watermark-pdf', 'repair-pdf'],
  },
  /* ------------------------------------------------------------------ */
  {
    slug: 'flatten-pdf', key: 'flatten-pdf', cat: 'edit', icon: 'layers',
    name: 'Flatten PDF', short: 'Turn fillable form fields into fixed content.',
    title: 'Flatten PDF Online Free – Flatten Form Fields | PDF Shrink',
    description: 'Flatten PDF forms online for free. Turn fillable fields, checkboxes and dropdowns into fixed page content so answers can no longer be edited. Private, no upload.',
    h1: 'Flatten PDF forms',
    intro: 'Lock in the answers of a filled-in PDF form. Flattening turns text boxes, checkboxes and dropdowns into ordinary page content that looks the same everywhere and can no longer be changed.',
    dz: 'Select PDF files', multiple: true,
    features: ['Flattens text fields, checkboxes, radio buttons and dropdowns', 'Keeps filled-in values visible', 'Consistent appearance in every viewer', 'Batch flattening', 'Shows how many fields were flattened'],
    steps: [
      'Fill in your PDF form in any PDF reader and save it.',
      'Select the filled-in PDF here.',
      'Press “Flatten PDF”.',
      'Download the flattened file and send it.',
    ],
    body: `
<h2>What does flattening a PDF mean?</h2>
<p>A fillable PDF form contains interactive fields layered on top of the page. Their contents can be changed by anyone who opens the file, and different apps sometimes display them differently — or not at all. Flattening draws each field's current value directly onto the page and removes the interactive field, so the document becomes a regular, static PDF.</p>
<h3>When to flatten</h3>
<ul>
<li><strong>Before submitting a form</strong> — so your answers cannot be accidentally changed and look the same on the recipient's screen.</li>
<li><strong>For printing</strong> — some printers and print drivers skip form fields entirely; a flattened file always prints what you see.</li>
<li><strong>Before merging or archiving</strong> — fields with the same name in different files can clash when combined; flattening avoids that.</li>
<li><strong>Mobile viewing</strong> — some phone apps do not render form fields; flattened content always appears.</li>
</ul>
<h3>What gets flattened</h3>
<p>Text fields, checkboxes, radio buttons, dropdowns and list boxes are converted into page content using their current values. After processing, PDF Shrink tells you how many fields were flattened; if a PDF has none, it is simply re-saved unchanged.</p>
<p>Flattening is one-way. Keep your original fillable file if you may need to change the answers later.</p>
<h2>Related tools</h2>
<p>Need to sign the form too? Use <a href="/sign-pdf/">Sign PDF</a> first, then flatten. To stop further changes altogether, add a password with <a href="/protect-pdf/">Protect PDF</a>.</p>
<h2>Flattened privately</h2>
${PRIVACY}`,
    faqs: [
      ['What does it mean to flatten a PDF?', 'Flattening turns interactive form fields into regular page content, so the filled-in values stay visible but can no longer be edited.'],
      ['Will my filled-in answers be kept?', 'Yes. The current value of every field is drawn onto the page before the field is removed.'],
      ['Why should I flatten a PDF form before sending it?', 'It prevents accidental changes and makes sure the form looks and prints the same for everyone.'],
      ['Can I undo flattening?', 'No. Keep a copy of the original fillable PDF if you might need to edit the answers again.'],
      ['Is my form uploaded?', 'No. Flattening happens in your browser with pdf-lib.'],
    ],
    related: ['sign-pdf', 'protect-pdf', 'merge-pdf', 'edit-pdf-metadata', 'pdf-to-pdfa', ''],
  },
  /* ------------------------------------------------------------------ */
  {
    slug: 'repair-pdf', key: 'repair-pdf', cat: 'optimize', icon: 'wrench',
    name: 'Repair PDF', short: 'Recover damaged or corrupted PDF files.',
    title: 'Repair PDF Online Free – Fix Corrupted PDF Files | PDF Shrink',
    description: 'Repair corrupted or damaged PDF files online for free. Rebuild broken PDFs that will not open, using Ghostscript in your browser — your file is never uploaded.',
    h1: 'Repair a damaged PDF',
    intro: 'Fix PDFs that will not open, show errors or are missing pages after an interrupted download or a faulty export. The file is rebuilt from everything that can still be read.',
    dz: 'Select PDF files', multiple: true,
    features: ['Rebuilds broken cross-reference tables', 'Recovers readable pages and objects', 'Two repair engines (Ghostscript and pdf-lib)', 'Batch repair', 'Runs locally'],
    steps: [
      'Select the damaged PDF.',
      'Press “Repair PDF”.',
      'Download the repaired file and check that its pages open correctly.',
    ],
    body: `
<h2>Why PDFs get corrupted</h2>
<p>A PDF is a structured file with an index (the cross-reference table) telling readers where every page, font and image is stored. If a download is interrupted, an email attachment is mangled, a USB stick is removed too early or a program crashes while saving, that index or some objects can be damaged. Readers then refuse to open the file, show blank pages or complain that it is “damaged and could not be repaired”.</p>
<h3>How the repair works</h3>
<p>PDF Shrink first passes the file through <strong>Ghostscript</strong>, which scans the whole file for readable objects even when the index is broken, interprets every page and writes a brand-new, well-formed PDF. If Ghostscript cannot make sense of the file, a second, lenient parser (pdf-lib) tries to recover the page tree directly.</p>
<h3>What can — and cannot — be recovered</h3>
<ul>
<li>Files with a broken or missing cross-reference table, wrong offsets or extra bytes are usually fixed completely.</li>
<li>Truncated files (cut off before the end) can often be recovered up to the point where the data stops.</li>
<li>Pages whose data was actually overwritten or lost cannot be brought back by any tool.</li>
<li>Files that are not PDFs at all (for example an HTML error page saved with a .pdf name) cannot be repaired.</li>
</ul>
<p>Always open the repaired file and check it. If it is encrypted, <a href="/unlock-pdf/">unlock it</a> first. A repaired PDF may come out smaller or larger than the original because it is completely rewritten; to reduce its size, use <a href="/">Compress PDF</a>.</p>
<h2>Repaired on your device</h2>
${PRIVACY}`,
    faqs: [
      ['How do I fix a corrupted PDF?', 'Select the PDF and press Repair PDF. The file is rebuilt from all readable content and a repaired copy downloads automatically.'],
      ['Can every damaged PDF be repaired?', 'No tool can recover data that is truly missing. Files with a damaged index or structure are usually fixed; heavily truncated files may lose their last pages.'],
      ['Why will my PDF not open?', 'Common causes are an incomplete download, a damaged email attachment or a program crash while saving. Try downloading the file again first, then repair it.'],
      ['Will repairing change my document?', 'The document is rewritten, so the file structure changes, but the visible content of all recoverable pages is preserved.'],
      ['Is my PDF uploaded for repair?', 'No. Repair runs in your browser with Ghostscript compiled to WebAssembly.'],
    ],
    related: ['', 'unlock-pdf', 'pdf-to-pdfa', 'merge-pdf', 'pdf-to-text', 'grayscale-pdf'],
  },
  /* ------------------------------------------------------------------ */
  {
    slug: 'pdf-to-pdfa', key: 'pdf-to-pdfa', cat: 'convert', icon: 'archive',
    name: 'PDF to PDF/A', short: 'Convert PDFs to PDF/A for long-term archiving.',
    title: 'PDF to PDF/A Converter Online Free | PDF Shrink',
    description: 'Convert PDF to PDF/A-2b online for free for long-term archiving and e-filing. Fonts embedded, sRGB output intent added. Converted in your browser with Ghostscript.',
    h1: 'Convert PDF to PDF/A',
    intro: 'Create archive-ready PDF/A-2b files for courts, government portals, universities and records management. Conversion runs in your browser with Ghostscript.',
    dz: 'Select PDF files', multiple: true,
    features: ['PDF/A-2b output', 'Fonts embedded', 'sRGB output intent', 'PDF/A identification in XMP metadata', 'Batch conversion'],
    steps: [
      'Select the PDF files to convert.',
      'Press “Convert to PDF/A”.',
      'Download the PDF/A files.',
      'For official submissions, check them with a validator such as veraPDF.',
    ],
    body: `
<h2>What is PDF/A?</h2>
<p>PDF/A is an ISO-standardised version of PDF (ISO 19005) designed for long-term archiving. A PDF/A file must contain everything needed to display it identically in decades to come: all fonts are embedded, colours are defined with a colour profile, and features that depend on external resources — such as links to external content, JavaScript, audio, video or encryption — are not allowed.</p>
<p>Many courts, tax authorities, universities and public-sector portals require documents to be submitted as PDF/A, and records-management policies often mandate it for permanent storage.</p>
<h3>What this converter does</h3>
<ul>
<li>Rewrites the document with Ghostscript's PDF/A mode, targeting <strong>PDF/A-2b</strong> (the “basic” conformance level, which guarantees reliable visual reproduction).</li>
<li>Embeds the fonts used in the document.</li>
<li>Adds an sRGB output intent and converts colours to RGB.</li>
<li>Writes the PDF/A identification into the document's XMP metadata.</li>
</ul>
<h2>An honest note on compliance</h2>
<p>Conversion is <strong>best effort</strong>. Most ordinary documents — text from Word or Google Docs, scans, invoices — convert cleanly. Files with transparency, unusual fonts, attachments or broken structure may produce a file that a strict validator still flags. If you are submitting to an authority that rejects non-compliant files, verify the result with a free validator such as <strong>veraPDF</strong> first. Encrypted PDFs must be <a href="/unlock-pdf/">unlocked</a> before conversion, because PDF/A forbids encryption.</p>
<h2>Tips</h2>
<ul>
<li>Set a meaningful title with <a href="/edit-pdf-metadata/">Edit PDF metadata</a> — archives index it.</li>
<li>Scanned documents should be made searchable with <a href="/ocr-pdf/">OCR PDF</a> before archiving.</li>
<li>If a damaged file fails to convert, try <a href="/repair-pdf/">Repair PDF</a> first.</li>
</ul>
<h2>Converted locally</h2>
${PRIVACY}`,
    faqs: [
      ['What is PDF/A used for?', 'PDF/A is the ISO standard for long-term archiving. Courts, tax offices, universities and archives often require it because the file displays the same way for decades.'],
      ['Which PDF/A version does this create?', 'It creates PDF/A-2b, the most widely accepted conformance level for visual reproducibility.'],
      ['Is the output guaranteed to pass validation?', 'Most documents convert cleanly, but conversion is best effort. For official submissions, check the result with a validator such as veraPDF.'],
      ['Can I convert a password-protected PDF?', 'Not directly. PDF/A does not allow encryption, so unlock the PDF first and then convert it.'],
      ['Is my document uploaded?', 'No. Conversion runs in your browser with Ghostscript compiled to WebAssembly.'],
    ],
    related: ['edit-pdf-metadata', 'repair-pdf', 'ocr-pdf', 'flatten-pdf', '', 'protect-pdf'],
  },
  /* ------------------------------------------------------------------ */
  {
    slug: 'grayscale-pdf', key: 'grayscale-pdf', cat: 'optimize', icon: 'contrast',
    name: 'Grayscale PDF', short: 'Convert a colour PDF to black and white.',
    title: 'Grayscale PDF – Convert PDF to Black and White | PDF Shrink',
    description: 'Convert a colour PDF to grayscale (black and white) online for free. Save colour ink, reduce file size and meet upload rules. Runs privately in your browser.',
    h1: 'Convert PDF to grayscale',
    intro: 'Turn a colour PDF into shades of gray. Perfect for black-and-white printing, saving toner, meeting submission rules and making scanned documents smaller.',
    dz: 'Select PDF files', multiple: true,
    features: ['Converts text, graphics and images to gray', 'Usually reduces file size', 'Keeps text as text', 'Batch conversion', 'Ghostscript colour conversion'],
    steps: [
      'Select the colour PDF files.',
      'Press “Convert to grayscale”.',
      'Download the black-and-white PDFs.',
    ],
    body: `
<h2>Why convert a PDF to grayscale?</h2>
<ul>
<li><strong>Save colour ink and toner</strong> — many printers use colour cartridges even for nearly black pages when a document contains colour; a grayscale file prints with black only.</li>
<li><strong>Meet submission rules</strong> — some courts, exam boards and portals ask for black-and-white documents.</li>
<li><strong>Smaller files</strong> — gray images need a third of the data of colour images, so scans and photo-heavy PDFs shrink noticeably.</li>
<li><strong>Preview printing</strong> — see how charts and highlighted text will look on a monochrome printer before you print hundreds of copies.</li>
</ul>
<h3>How it works</h3>
<p>The PDF is rewritten with Ghostscript using its gray colour conversion strategy: every colour — text, lines, fills and images — is converted to an equivalent shade of gray based on its brightness. Text and vector graphics remain sharp vector content and stay searchable; only the colour information changes.</p>
<h3>Things to check</h3>
<p>Charts that rely on colour alone (for example red and green lines of similar brightness) can become hard to tell apart in gray. If that matters, check those pages after conversion. Transparent overlays and highlights are converted too, and usually remain visible as lighter or darker areas.</p>
<h2>Grayscale and compression</h2>
<p>Converting to grayscale does not reduce image resolution. For the smallest possible file, use <a href="/">Compress PDF</a> with its grayscale option enabled, which converts and downsamples in one go. For archiving, consider <a href="/pdf-to-pdfa/">PDF/A</a>.</p>
<h2>Converted on your device</h2>
${PRIVACY}`,
    faqs: [
      ['How do I convert a colour PDF to black and white?', 'Select the PDF and press Convert to grayscale. Every page is converted to shades of gray and the new PDF downloads automatically.'],
      ['Will the text still be searchable?', 'Yes. Text stays as text; only its colour changes.'],
      ['Does grayscale make the PDF smaller?', 'Usually, especially for PDFs with colour images and scans. For maximum savings, use Compress PDF with the grayscale option.'],
      ['Is the conversion pure black and white?', 'No, it uses shades of gray, so photos and shading remain visible rather than turning into harsh black and white.'],
      ['Is my PDF uploaded?', 'No. Conversion happens in your browser with Ghostscript compiled to WebAssembly.'],
    ],
    related: ['', 'pdf-to-pdfa', 'repair-pdf', 'watermark-pdf', 'pdf-to-jpg', 'crop-pdf'],
  },
];

/* Conversions that need a server-side office suite: shown as "coming soon". */
export const comingSoon = [
  ['Word to PDF', 'DOC and DOCX to PDF'],
  ['PDF to Word', 'Editable DOCX from PDF'],
  ['Excel to PDF', 'XLS and XLSX to PDF'],
  ['PDF to Excel', 'Tables to spreadsheets'],
  ['PowerPoint to PDF', 'PPT and PPTX to PDF'],
  ['PDF to PowerPoint', 'Slides from PDF pages'],
  ['HTML to PDF', 'Web pages to PDF'],
];
