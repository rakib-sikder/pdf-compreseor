# PDF Shrink — free, private PDF tools in the browser

Live at **https://pdfshrink.mooo.com**. Every tool runs entirely in the visitor's
browser (JavaScript + WebAssembly). Files are never uploaded.

## Tools

| Page | What it does | Engine |
| --- | --- | --- |
| `/` Compress PDF | 4 quality levels (72–300 dpi), optional grayscale, batch, ZIP | Ghostscript WASM |
| `/merge-pdf/` | Combine PDFs, reorder by drag-and-drop or arrows | pdf-lib |
| `/split-pdf/` | By ranges (`1-3,5,8-`), every N pages, or every page (ZIP); optional merge of ranges | pdf-lib |
| `/remove-pages/` | Click thumbnails (or type ranges) to delete pages | pdf.js + pdf-lib |
| `/extract-pages/` | Pick pages → one new PDF or one PDF per page | pdf.js + pdf-lib |
| `/organize-pdf/` | Thumbnail grid from one or more PDFs: drag reorder, rotate, delete, insert blank | pdf.js + pdf-lib |
| `/rotate-pdf/` | 90/180/270°, all or selected pages, batch | pdf-lib |
| `/jpg-to-pdf/` | JPG/PNG/WebP/GIF/BMP/AVIF → PDF; A4/Letter/fit, orientation, margins, one or many PDFs | pdf-lib |
| `/pdf-to-jpg/` | Pages → JPG/PNG at 72/150/300 dpi, or extract embedded images; ZIP | pdf.js |
| `/add-page-numbers/` | Position, `Page {n} of {total}` templates, start number, skip pages, size, colour | pdf-lib |
| `/watermark-pdf/` | Text or image, opacity, rotation, 9 positions or tiled, page ranges, non-Latin text | pdf-lib |
| `/sign-pdf/` | Draw / type / upload a signature, drag & resize on a page preview, add date/text | pdf.js + pdf-lib |
| `/protect-pdf/` | 128-bit (R3) password encryption + print/copy/edit permissions | Ghostscript WASM |
| `/unlock-pdf/` | Remove a known password (RC4/AES) or owner-only restrictions | Ghostscript WASM |
| `/pdf-to-text/` | Text extraction → copy or .txt | pdf.js |
| `/ocr-pdf/` | English + Bengali OCR → searchable PDF (invisible text layer over the original page) + text | tesseract.js 5 |
| `/crop-pdf/` | Margins in mm or drawn on a preview; all/selected pages (sets CropBox + MediaBox) | pdf.js + pdf-lib |
| `/edit-pdf-metadata/` | Edit title/author/subject/keywords/creator/producer, or strip all metadata (incl. XMP) | pdf-lib |
| `/flatten-pdf/` | Flatten form fields | pdf-lib |
| `/repair-pdf/` | Rebuild through Ghostscript, fallback to pdf-lib's lenient parser | Ghostscript / pdf-lib |
| `/pdf-to-pdfa/` | PDF/A-2b with sRGB output intent (best effort — validate with veraPDF for official use) | Ghostscript WASM |
| `/grayscale-pdf/` | Convert all colour to gray | Ghostscript WASM |

Plus `/about/`, `/privacy-policy/`, `/terms/`, `/contact/` and a custom `404.html`.

Libraries are loaded lazily from jsDelivr with pinned versions (pdf-lib 1.17.1,
pdfjs-dist 4.10.38, JSZip 3.10.1, tesseract.js 5.1.1, @jspawn/ghostscript-wasm 0.0.2).
Ghostscript runs in a Web Worker (`site/assets/js/gs-worker.js`) so the page stays
responsive; it falls back to the main thread if workers are unavailable.

## Project layout

```
build/build.mjs     zero-dependency static site generator (HTML, sitemap, robots, manifest)
build/tools.mjs     per-tool metadata and page copy: title, description, steps, FAQ, related tools
build/ui.mjs        per-tool option panels (server-rendered markup)
build/icons.mjs     SVG icons
build/og.py         optional: renders Open Graph images and PNG/ICO icons (Playwright + Pillow)
site/               the deployed site (generated HTML is committed)
site/assets/style.css           shared stylesheet
site/assets/js/lib.js, ui.js    shared helpers / tool controller
site/assets/js/tools/*.js       one ES module per tool
site/ads.js, site/ads-config.js ad placements (see below)
```

## Building

```sh
node build/build.mjs          # regenerates site/**/index.html, 404.html, sitemap.xml, robots.txt, site.webmanifest
python build/og.py            # only when tool names/branding change: site/assets/og/*.png and icons
```

No `npm install` is needed. The build is deterministic; bump `LASTMOD` in
`build/build.mjs` when page content changes so the sitemap's `<lastmod>` updates.
To add a tool: add an entry to `build/tools.mjs`, its options to `build/ui.mjs`
and a module at `site/assets/js/tools/<slug>.js`, then rebuild.

Preview locally with any static server, e.g. `cd site && python -m http.server`.

## Deployment and ads

`.github/workflows/pages.yml` deploys `site/` to GitHub Pages on every push to
`main`: it runs `node build/build.mjs`, then writes `site/ads-config.js` from the
`ADS_CONFIG` repository secret. The committed file is `window.ADS = null;` (no
ads) — **never commit real ad keys**, the repo is public.

`ADS_CONFIG` is a JSON object with any of: `wide` (728×90), `narrow` (320×50),
`small` (468×60), `native`, `skyscraper` (160×600), `social`, `inpage`,
`popunder` — each the Adsterra unit URL. Every page loads `/ads-config.js` (in
`<head>`, so ad slots can reserve space and avoid layout shift) and `/ads.js`,
which fills each `<div data-ad="banner|small|native">` and adds the sticky
anchor, side skyscrapers (≥1200px wide) and site-wide units.

`wrangler.jsonc` can alternatively serve `site/` as Cloudflare static assets.

## Roadmap

- Word / Excel / PowerPoint / HTML ↔ PDF conversions (need an office engine;
  shown as "coming soon" on the home page — not feasible client-side with good
  quality yet).
- PDF to Word / Excel (table extraction).
- Certificate-based digital signatures.
- More OCR languages.
- Redaction (true content removal).
