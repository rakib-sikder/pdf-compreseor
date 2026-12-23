"""Render Open Graph images (1200x630) and PNG/ICO icons with Playwright.

Optional, run by hand when tools or branding change (outputs are committed):
    python build/og.py
Needs: pip install playwright pillow && playwright install chromium
"""
import json, os, subprocess, io
from playwright.sync_api import sync_playwright
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = os.path.join(ROOT, 'site')
data = json.loads(subprocess.check_output(['node', '--input-type=module', '-e', """
import { tools } from './build/tools.mjs'; import { ICONS } from './build/icons.mjs';
console.log(JSON.stringify({ tools: tools.map(t => ({ slug: t.slug, name: t.name, short: t.short, icon: ICONS[t.icon] })) }));
"""], cwd=ROOT))
svg = open(os.path.join(SITE, 'favicon.svg'), encoding='utf-8').read()

TPL = """<!doctype html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,600;9..40,700&family=DM+Mono&display=swap" rel="stylesheet">
<style>
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;background:#0a0a0a;color:#e8edf5;font-family:'DM Sans',sans-serif;position:relative;overflow:hidden}
.glow{position:absolute;width:900px;height:900px;right:-300px;top:-380px;background:radial-gradient(circle,rgba(79,255,176,.22),transparent 60%)}
.grid{position:absolute;inset:0;background-image:linear-gradient(#161616 1px,transparent 1px),linear-gradient(90deg,#161616 1px,transparent 1px);background-size:60px 60px;opacity:.6}
.wrap{position:absolute;inset:70px 80px;display:flex;flex-direction:column}
.brand{display:flex;align-items:center;gap:16px;font-size:34px;font-weight:600;letter-spacing:-.02em}
.brand svg{width:52px;height:52px}.brand em{font-style:normal;color:#4fffb0}
.icon{position:absolute;right:80px;top:200px;width:240px;height:240px;border-radius:48px;background:#111;border:2px solid #232323;display:flex;align-items:center;justify-content:center}
.icon svg{width:140px;height:140px;color:#4fffb0}
h1{font-size:92px;line-height:1;letter-spacing:-.04em;font-weight:700;margin-top:auto;max-width:760px}
p{font-size:34px;color:#a0a7b4;margin-top:22px;max-width:740px;line-height:1.25}
.pill{margin-top:34px;font-family:'DM Mono',monospace;font-size:22px;letter-spacing:.08em;text-transform:uppercase;color:#4fffb0}
</style></head><body><div class="grid"></div><div class="glow"></div>
<div class="wrap"><div class="brand">%LOGO%<span>PDF <em>Shrink</em></span></div>
<h1>%TITLE%</h1><p>%SUB%</p><div class="pill">● Free · Private · No upload</div></div>
<div class="icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="%ICON%"/></svg></div>
</body></html>"""

def page(title, sub, icon):
    return TPL.replace('%LOGO%', svg).replace('%TITLE%', title).replace('%SUB%', sub).replace('%ICON%', icon)

os.makedirs(os.path.join(SITE, 'assets', 'og'), exist_ok=True)
with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={'width': 1200, 'height': 630})
    jobs = [('home', 'Free PDF tools in your browser', 'Compress, merge, split, convert, sign and protect PDFs. Files never leave your device.', data['tools'][0]['icon'])]
    for t in data['tools']:
        if t['slug']:
            jobs.append((t['slug'], t['name'], t['short'], t['icon']))
    for name, title, sub, icon in jobs:
        pg.set_content(page(title, sub, icon), wait_until='networkidle')
        pg.evaluate('document.fonts.ready')
        png = pg.screenshot(type='png')
        Image.open(io.BytesIO(png)).convert('RGB').save(os.path.join(SITE, 'assets', 'og', name + '.png'), optimize=True)
        print('og', name)

    # Icons: transparent PNGs from the SVG, plus opaque apple-touch and maskable versions.
    def icon_png(size, pad=0, bg=None):
        html = f"<html><body style='margin:0;background:{bg or 'transparent'}'><div style='width:{size}px;height:{size}px;padding:{pad}px;box-sizing:border-box'>{svg.replace('<svg ', '<svg width=\"100%\" height=\"100%\" ')}</div></body></html>"
        pg.set_viewport_size({'width': size, 'height': size})
        pg.set_content(html)
        return Image.open(io.BytesIO(pg.screenshot(type='png', omit_background=bg is None)))
    icon_png(192).save(os.path.join(SITE, 'icon-192.png'), optimize=True)
    icon_png(512).save(os.path.join(SITE, 'icon-512.png'), optimize=True)
    icon_png(512, pad=0, bg='#4fffb0').convert('RGB').save(os.path.join(SITE, 'icon-maskable-512.png'), optimize=True)
    icon_png(180, pad=0, bg='#4fffb0').convert('RGB').save(os.path.join(SITE, 'apple-touch-icon.png'), optimize=True)
    icon_png(48).save(os.path.join(SITE, 'favicon.ico'), sizes=[(16, 16), (32, 32), (48, 48)])
    b.close()
print('done')
