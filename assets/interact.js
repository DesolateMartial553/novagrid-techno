/* NovaGrid interactive layer: effects that react to the visitor's pointer, taps and hovers.
   Loaded after the main inline scripts. Vanilla JS, no dependencies. */
(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) return;
  var fine = window.matchMedia('(hover:hover) and (pointer:fine)').matches;
  var qs = function (s, r) { return (r || document).querySelector(s); };
  var qsa = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var ACCENT = [255, 90, 31];

  /* ---------- 1. Hero: reactive dot grid with click shockwaves ---------- */
  (function grid() {
    var hero = qs('.hero');
    if (!hero) return;
    var cv = document.createElement('canvas');
    cv.className = 'ix-grid';
    cv.setAttribute('aria-hidden', 'true');
    hero.insertBefore(cv, hero.firstChild);
    var ctx = cv.getContext('2d');
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var W = 0, H = 0, GAP = 30, dots = [];
    var mx = -9999, my = -9999, lastMove = 0, waves = [], raf = 0, visible = true;

    function build() {
      var r = hero.getBoundingClientRect();
      W = r.width; H = r.height;
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      dots = [];
      for (var y = GAP / 2; y < H; y += GAP) for (var x = GAP / 2; x < W; x += GAP) dots.push(x, y);
      kick();
    }
    function draw(now) {
      raf = 0;
      ctx.clearRect(0, 0, W, H);
      waves = waves.filter(function (w) { return now - w.t < 1100; });
      var active = now - lastMove < 900 || waves.length;
      for (var i = 0; i < dots.length; i += 2) {
        var x = dots[i], y = dots[i + 1], dx = x - mx, dy = y - my;
        var d = Math.sqrt(dx * dx + dy * dy), heat = 0, ox = 0, oy = 0;
        if (d < 170) {
          var f = 1 - d / 170; heat = f;
          ox += dx / (d || 1) * f * 12; oy += dy / (d || 1) * f * 12;
        }
        for (var k = 0; k < waves.length; k++) {
          var w = waves[k], age = (now - w.t) / 1100, front = age * 520;
          var wx = x - w.x, wy = y - w.y, wd = Math.sqrt(wx * wx + wy * wy);
          var band = 1 - Math.abs(wd - front) / 60;
          if (band > 0) {
            var a = band * (1 - age);
            heat = Math.max(heat, a);
            ox += wx / (wd || 1) * a * 10; oy += wy / (wd || 1) * a * 10;
          }
        }
        ctx.fillStyle = heat > 0.02
          ? 'rgba(' + ACCENT[0] + ',' + ACCENT[1] + ',' + ACCENT[2] + ',' + (0.14 + heat * 0.7).toFixed(3) + ')'
          : 'rgba(245,245,242,0.17)';
        ctx.beginPath(); ctx.arc(x + ox, y + oy, 1 + heat * 1.8, 0, 6.2832); ctx.fill();
      }
      if (active && visible) raf = requestAnimationFrame(draw);
    }
    function kick() { if (!raf && visible) raf = requestAnimationFrame(draw); }
    hero.addEventListener('pointermove', function (e) {
      var r = hero.getBoundingClientRect();
      mx = e.clientX - r.left; my = e.clientY - r.top; lastMove = performance.now(); kick();
    }, { passive: true });
    hero.addEventListener('pointerleave', function () { mx = my = -9999; lastMove = performance.now(); kick(); });
    hero.addEventListener('pointerdown', function (e) {
      var r = hero.getBoundingClientRect();
      waves.push({ x: e.clientX - r.left, y: e.clientY - r.top, t: performance.now() });
      if (waves.length > 4) waves.shift();
      kick();
    }, { passive: true });
    try {
      new IntersectionObserver(function (en) { visible = en[0].isIntersecting; if (visible) kick(); }).observe(hero);
    } catch (err) { /* stays visible */ }
    var rt = 0;
    window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(build, 150); });
    build();
  })();

  /* ---------- 2. Headline letters lift toward the cursor ---------- */
  (function proximity() {
    if (!fine) return;
    var h1 = qs('#heroTitle');
    if (!h1) return;
    var chars = qsa('.ch', h1);
    if (!chars.length) return;
    var pos = [], raf = 0, px = 0, py = 0;
    function measure() {
      pos = chars.map(function (c) { var r = c.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; });
    }
    function apply() {
      raf = 0;
      for (var i = 0; i < chars.length; i++) {
        var dx = px - pos[i][0], dy = py - pos[i][1];
        var d = Math.sqrt(dx * dx + dy * dy), f = Math.max(0, 1 - d / 140);
        chars[i].style.setProperty('translate', '0 ' + (-f * 0.16).toFixed(3) + 'em');
        chars[i].classList.toggle('ix-hot', f > 0.55);
      }
    }
    h1.addEventListener('pointerenter', measure);
    window.addEventListener('scroll', function () { if (pos.length) measure(); }, { passive: true });
    h1.addEventListener('pointermove', function (e) {
      px = e.clientX; py = e.clientY;
      if (!pos.length) measure();
      if (!raf) raf = requestAnimationFrame(apply);
    }, { passive: true });
    h1.addEventListener('pointerleave', function () {
      chars.forEach(function (c) { c.style.setProperty('translate', '0 0'); c.classList.remove('ix-hot'); });
    });
  })();

  /* ---------- 3. Ripple + sparks on press ---------- */
  (function press() {
    var sel = '.btn, .tile, .faq summary, .chapter-link, .result-link';
    qsa(sel).forEach(function (el) {
      if (getComputedStyle(el).position === 'static') el.classList.add('ix-ripple-host');
      else el.style.setProperty('overflow', 'hidden');
    });
    document.addEventListener('pointerdown', function (e) {
      var el = e.target.closest && e.target.closest(sel);
      if (!el) return;
      var r = el.getBoundingClientRect();
      var size = Math.max(r.width, r.height) * 2.4;
      var rip = document.createElement('span');
      rip.className = 'ix-ripple';
      rip.style.setProperty('width', size + 'px');
      rip.style.setProperty('height', size + 'px');
      rip.style.setProperty('left', (e.clientX - r.left) + 'px');
      rip.style.setProperty('top', (e.clientY - r.top) + 'px');
      el.appendChild(rip);
      setTimeout(function () { rip.remove(); }, 750);
      if (!document.body.animate) return;
      for (var i = 0; i < 10; i++) {
        var s = document.createElement('i');
        s.className = 'ix-spark' + (i % 3 === 0 ? ' alt' : '') + (i % 2 ? ' sq' : '');
        s.style.setProperty('left', e.clientX + 'px');
        s.style.setProperty('top', e.clientY + 'px');
        document.body.appendChild(s);
        var ang = Math.PI * 2 * i / 10 + Math.random() * 0.6, dist = 26 + Math.random() * 34;
        var a = s.animate([
          { transform: 'translate(0,0) scale(1) rotate(0deg)', opacity: 1 },
          { transform: 'translate(' + (Math.cos(ang) * dist).toFixed(1) + 'px,' + (Math.sin(ang) * dist + 14).toFixed(1) + 'px) scale(.2) rotate(' + Math.round(Math.random() * 360) + 'deg)', opacity: 0 }
        ], { duration: 620 + Math.random() * 260, easing: 'cubic-bezier(.22,1,.36,1)' });
        a.onfinish = (function (node) { return function () { node.remove(); }; })(s);
      }
    }, { passive: true });
  })();

  /* ---------- 4. Text scramble on hover / focus ---------- */
  (function scramble() {
    var GLYPHS = '01<>/#*+=_[]{}ABCDEFGHJKLMNPRSTUVXYZ';
    var targets = qsa('.head-nav a, .chapter-link, .result-link, .site-foot .foot a, .kicker, .chapter-label span:last-child');
    targets.forEach(function (el) {
      var node = null;
      for (var i = 0; i < el.childNodes.length; i++) {
        if (el.childNodes[i].nodeType === 3 && el.childNodes[i].nodeValue.trim()) { node = el.childNodes[i]; break; }
      }
      if (!node) return;
      var original = node.nodeValue, timer = 0;
      el.classList.add('ix-scramble');
      var host = el.matches('.kicker, .chapter-label span:last-child') ? (el.closest('header, .work-copy') || el) : el;
      var run = function () {
        clearInterval(timer);
        var frame = 0, total = 16;
        timer = setInterval(function () {
          frame++;
          var out = '';
          for (var c = 0; c < original.length; c++) {
            var ch = original[c];
            if (ch === ' ' || c < (frame / total) * original.length) out += ch;
            else out += GLYPHS[(Math.random() * GLYPHS.length) | 0];
          }
          node.nodeValue = out;
          if (frame >= total) { clearInterval(timer); node.nodeValue = original; }
        }, 28);
      };
      host.addEventListener(fine ? 'pointerenter' : 'touchstart', run, { passive: true });
      el.addEventListener('focus', run);
    });
  })();

  /* ---------- 5. Trade tiles: floating preview of that trade's site ---------- */
  (function peek() {
    if (!fine || !window.NG_TRADES) return;
    var box = document.createElement('div');
    box.className = 'ix-peek';
    box.setAttribute('aria-hidden', 'true');
    var img = document.createElement('img');
    img.alt = ''; img.width = 240; img.height = 519; img.decoding = 'async';
    var label = document.createElement('span');
    box.appendChild(img); box.appendChild(label);
    document.body.appendChild(box);
    var tx = 0, ty = 0, cx = 0, cy = 0, raf = 0, on = false;
    function loop() {
      cx += (tx - cx) * 0.18; cy += (ty - cy) * 0.18;
      box.style.setProperty('translate', cx.toFixed(1) + 'px ' + cy.toFixed(1) + 'px');
      raf = (on || Math.abs(tx - cx) > 0.5) ? requestAnimationFrame(loop) : 0;
    }
    qsa('.tile[data-trade]').forEach(function (tile) {
      tile.addEventListener('pointerenter', function (e) {
        var t = window.NG_TRADES[tile.dataset.trade];
        if (!t) return;
        img.src = 'img/work/' + t.slug + '-phone-240.webp';
        label.textContent = t.name;
        tx = cx = e.clientX + 22; ty = cy = e.clientY - 120;
        on = true; box.classList.add('on');
        if (!raf) raf = requestAnimationFrame(loop);
      });
      tile.addEventListener('pointermove', function (e) { tx = e.clientX + 22; ty = e.clientY - 120; }, { passive: true });
      tile.addEventListener('pointerleave', function () { on = false; box.classList.remove('on'); });
      tile.addEventListener('click', function () { on = false; box.classList.remove('on'); });
    });
  })();

  /* ---------- 6. Showcase screenshots pan with the cursor ---------- */
  (function pan() {
    if (!fine) return;
    qsa('.work-frame').forEach(function (frame) {
      var img = qs('.work-shot img', frame);
      if (!img) return;
      frame.addEventListener('pointermove', function (e) {
        var r = frame.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        img.style.setProperty('translate', (-x * 5).toFixed(2) + '% ' + (-y * 5).toFixed(2) + '%');
      }, { passive: true });
      frame.addEventListener('pointerleave', function () { img.style.setProperty('translate', '0 0'); });
    });
  })();

  /* ---------- 7. FAQ answers reveal word by word ---------- */
  (function faq() {
    qsa('.faq-body').forEach(function (body) {
      var walker = document.createTreeWalker(body, NodeFilter.SHOW_TEXT);
      var nodes = [], n, idx = 0;
      while ((n = walker.nextNode())) if (n.nodeValue.trim()) nodes.push(n);
      nodes.forEach(function (node) {
        var frag = document.createDocumentFragment();
        node.nodeValue.split(/(\s+)/).forEach(function (part) {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
          var s = document.createElement('span');
          s.className = 'ixw'; s.textContent = part;
          s.style.setProperty('transition-delay', Math.min(idx++ * 14, 600) + 'ms');
          frag.appendChild(s);
        });
        node.parentNode.replaceChild(frag, node);
      });
    });
  })();

  /* ---------- 8. Footer wordmark letters swell toward the cursor ---------- */
  (function footer() {
    var mark = qs('#footMark');
    if (!mark || !fine) return;
    var text = mark.textContent;
    mark.textContent = '';
    var letters = Array.prototype.map.call(text, function (ch) {
      var s = document.createElement('span'); s.className = 'fl'; s.textContent = ch; mark.appendChild(s); return s;
    });
    var foot = qs('.site-foot') || mark;
    var raf = 0, px = -9999;
    function apply() {
      raf = 0;
      letters.forEach(function (l) {
        var r = l.getBoundingClientRect();
        var f = Math.max(0, 1 - Math.abs(px - (r.left + r.width / 2)) / 260);
        l.style.setProperty('scale', '1 ' + (1 + f * 0.22).toFixed(3));
        l.classList.toggle('hot', f > 0.6);
      });
    }
    foot.addEventListener('pointermove', function (e) { px = e.clientX; if (!raf) raf = requestAnimationFrame(apply); }, { passive: true });
    foot.addEventListener('pointerleave', function () { px = -9999; if (!raf) raf = requestAnimationFrame(apply); });
  })();
})();
