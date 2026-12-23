/*
 * Adsterra placements, mirroring ImgTo's layout: a banner above the tool, one
 * after the results, one below, a small banner and a native unit under the
 * features, a sticky bottom banner, side skyscrapers on wide screens, and the
 * sitewide units (social bar, in-page push, popunder).
 *
 * The unit URLs come from `ads-config.js` (window.ADS), which is generated at
 * deploy time and not committed — the repo is public and a key pasted onto a
 * spam site gets the publisher banned. Without it this file does nothing.
 *
 * Each display banner lives in its own iframe because Adsterra's loader reads a
 * single global `atOptions`; two on one page would overwrite each other.
 */
(function () {
  var A = window.ADS;
  if (!A) return;

  var WIDE = window.matchMedia('(min-width: 48rem)').matches;
  var keyOf = function (src) { return src.split('/').pop(); };

  function frameDoc(src, w, h) {
    var opts = JSON.stringify({ key: keyOf(src), format: 'iframe', height: h, width: w, params: {} });
    return '<!doctype html><html><head><meta charset="utf-8"><style>html,body{margin:0;padding:0;overflow:hidden}</style></head><body>' +
      '<script>atOptions=' + opts + ';<\/script><script src="' + src + '"><\/script></body></html>';
  }

  // Load a slot only once it is near the viewport so a slow or blocked ad domain
  // never holds up the tool.
  function lazy(el, fn) {
    if (!('IntersectionObserver' in window)) return fn();
    var io = new IntersectionObserver(function (entries) {
      if (entries.some(function (e) { return e.isIntersecting; })) { io.disconnect(); fn(); }
    }, { rootMargin: '300px' });
    io.observe(el);
  }

  function label(parent, hidden) {
    var s = document.createElement('span');
    s.className = 'ad-lbl' + (hidden ? ' sr' : '');
    s.textContent = 'Advertisement';
    parent.appendChild(s);
  }

  function iframeSlot(parent, src, w, h, hideLabel) {
    label(parent, hideLabel);
    var f = document.createElement('iframe');
    f.title = 'Advertisement';
    f.scrolling = 'no';
    f.style.cssText = 'border:0;max-width:100%;width:' + w + 'px;height:' + h + 'px';
    parent.appendChild(f);
    lazy(f, function () { f.srcdoc = frameDoc(src, w, h); });
  }

  // 728x90 on desktop, 320x50 on phones — Adsterra has no responsive unit.
  function banner(el) {
    var src = WIDE ? A.wide : A.narrow;
    if (!src) return el.remove();
    iframeSlot(el, src, WIDE ? 728 : 320, WIDE ? 90 : 50);
  }

  function small(el) {
    if (!A.small) return el.remove();
    iframeSlot(el, A.small, 468, 60);
  }

  // The native loader fills a div whose id is `container-<key>`. One per page.
  function native(el) {
    if (!A.native) return el.remove();
    label(el);
    var box = document.createElement('div');
    box.id = 'container-' + keyOf(A.native);
    el.appendChild(box);
    lazy(el, function () {
      var s = document.createElement('script');
      s.src = A.native; s.async = true; s.setAttribute('data-cfasync', 'false');
      el.appendChild(s);
    });
  }

  var kinds = { banner: banner, small: small, native: native };
  document.querySelectorAll('[data-ad]').forEach(function (el) {
    el.classList.add('ad');
    (kinds[el.getAttribute('data-ad')] || function () {})(el);
  });

  // Sticky bottom banner; the spacer reserves the height it covers.
  var anchorSrc = WIDE ? A.wide : A.narrow;
  if (anchorSrc) {
    var bar = document.createElement('div');
    bar.className = 'ad-anchor';
    iframeSlot(bar, anchorSrc, WIDE ? 728 : 320, WIDE ? 90 : 50, true);
    document.body.appendChild(bar);
    var sp = document.createElement('div');
    sp.setAttribute('aria-hidden', 'true');
    sp.style.height = (WIDE ? 103 : 63) + 'px';
    document.body.appendChild(sp);
  }

  // Skyscrapers in the side gutters, only where the centred 820px column leaves room.
  if (A.skyscraper && window.matchMedia('(min-width: 1200px)').matches) {
    ['left', 'right'].forEach(function (side) {
      var rail = document.createElement('aside');
      rail.className = 'ad-rail ' + side;
      rail.setAttribute('aria-label', 'Advertisement');
      iframeSlot(rail, A.skyscraper, 160, 600);
      document.body.appendChild(rail);
    });
  }

  // Social bar, in-page push and popunder attach to the whole page; load them
  // after the tool is usable.
  function sitewide() {
    [A.social, A.inpage, A.popunder].forEach(function (src) {
      if (!src) return;
      var s = document.createElement('script');
      s.src = src; s.async = true; s.setAttribute('data-cfasync', 'false');
      document.body.appendChild(s);
    });
  }
  if (document.readyState === 'complete') sitewide();
  else window.addEventListener('load', sitewide);
})();
