(function () {
  document.querySelectorAll('a[href^="http"]').forEach(function (a) { a.target = '_blank'; a.rel = 'noopener noreferrer'; });
  var P = window.PORTFOLIO, d = document;
  var $ = function (s) { return d.querySelector(s); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var still = matchMedia('(prefers-reduced-motion:reduce)').matches;

  /* Power-on intro: a VCO chirps up to lock, the name decodes, then the board powers on */
  var rt = d.documentElement, boot = $('#boot');
  function runBoot() {
    var boot = $('#boot'); if (!boot) return;
    var bt = $('#boot-trace'), bm = $('#boot-mhz'), led = $('#boot-led'), bn = $('#boot-name'), post = $('#boot-post'), t0 = performance.now(), over = false, nm = 'Ashwath Sridhar', gl = '01ABCDEF#%&/<>=+';
    [['POWER', '1.8 V OK', 250], ['BIAS', 'STABLE', 650], ['VCO', 'LOCKED', 1050], ['DRC', '0 VIOLATIONS', 1450], ['LVS', 'MATCH', 1750]].forEach(function (l) {
      setTimeout(function () { if (!over) post.insertAdjacentHTML('beforeend', '<li><span>' + l[0] + '</span><b>' + l[1] + '</b></li>'); }, l[2]);
    });
    var finish = function (ev) {
      if (ev && ev.type === 'keydown' && (ev.repeat || ev.key === 'p' || ev.key === 'P')) return;
      if (over) return; over = true; removeEventListener('keydown', finish); boot.classList.add('go'); rt.classList.add('booted');
      
      setTimeout(function () { boot.remove(); }, 1100);
    };
    addEventListener('keydown', finish); boot.addEventListener('pointerdown', finish);
    var frame = function (now) {
      if (over) return;
      var t = now - t0, p = Math.min(1, t / 1700), ez = 1 - Math.pow(1 - p, 3), sd = '';
      for (var x = 0; x <= 600 * p; x += 3) {
        var u = x / 600, v = Math.sin(2 * Math.PI * (3 * u + 22 * u * u));
        sd += (x ? 'L' : 'M') + x + ' ' + (90 - 55 * Math.sign(v) * Math.min(1, Math.abs(v) * 5)).toFixed(1);
      }
      bt.setAttribute('d', sd || 'M0 90'); bm.textContent = (500 * ez).toFixed(1); led.classList.toggle('on', p >= 1);
      var q = Math.max(0, Math.min(1, (t - 1000) / 900)), out = '';
      if (t > 1000) for (var i = 0; i < nm.length; i++) out += (nm[i] === ' ' || i < nm.length * q) ? nm[i] : gl[Math.floor(Math.random() * gl.length)];
      bn.textContent = out;
      if (t > 2100) finish(); else requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  }
  var bootTpl = boot ? boot.outerHTML : null;
  if (boot && !rt.classList.contains('booted')) runBoot();
  function cycle() {
    if ($('#boot') && !rt.classList.contains('booted')) return;
    if (!bootTpl || still || (typeof dlg !== 'undefined' && dlg && dlg.open)) return;
    var old = $('#boot'); if (old) old.remove();
    scrollTo(0, 0); rt.classList.remove('booted');
    d.body.insertAdjacentHTML('afterbegin', bootTpl); setTimeout(runBoot, 0);
  }
  $('#cycle').addEventListener('click', cycle);
  d.addEventListener('keydown', function (e) {
    if (!e.repeat && (e.key === 'p' || e.key === 'P') && !e.ctrlKey && !e.metaKey && !e.altKey && !/INPUT|TEXTAREA/.test((d.activeElement || {}).tagName || '')) cycle();
  });

  // Keep the mobile navigation in the tab order only when expanded.
  var menu = $('.menu'), bar = $('.bar');
  function expandMenu(open) {
    bar.classList.toggle('expanded', open);
    menu.setAttribute('aria-expanded', String(open));
    menu.textContent = open ? 'Close' : 'Menu';
  }
  menu.addEventListener('click', function () { expandMenu(!bar.classList.contains('expanded')); });
  d.addEventListener('click', function (event) {
    if (event.target !== menu && bar.classList.contains('expanded')) expandMenu(false);
    if (!event.target.closest('.layers')) {
      lpn.hidden = true; lbn.setAttribute('aria-expanded', 'false');
    }
  });
  d.addEventListener('keydown', function (event) {
    if (event.key !== 'Escape') return;
    if (bar.classList.contains('expanded')) { expandMenu(false); menu.focus(); }
    if (!lpn.hidden) { lpn.hidden = true; lbn.setAttribute('aria-expanded', 'false'); lbn.focus(); }
  });
  if (still) $('#cycle').hidden = true;

  // Ten divisions, one nanosecond per division. Slow the phase for display.
  var path = $('#trace'), slider = $('#freq'), run = $('#run'), ph = 0;
  var running = !still, visible = true, frameId = 0, last = 0;
  function draw() {
    var cycles = +slider.value / 100, points = '';
    for (var x = 0; x <= 600; x += 2) {
      var v = Math.sin(cycles * 2 * Math.PI * x / 600 + ph);
      points += (x ? 'L' : 'M') + x + ' ' + (90 - 81 * Math.tanh(5 * v)).toFixed(1);
    }
    path.setAttribute('d', points);
  }
  function loop(now) {
    if (now - last >= 32) {
      ph -= Math.min(now - last, 70) * 0.0014;
      last = now; draw();
    }
    frameId = requestAnimationFrame(loop);
  }
  function sync() {
    cancelAnimationFrame(frameId);
    if (running && visible && !d.hidden && !$('#dlg').open) frameId = requestAnimationFrame(loop);
    run.textContent = running ? 'Ⅱ Pause' : '▷ Run';
    run.setAttribute('aria-label', running ? 'Pause waveform' : 'Run waveform');
    $('.scope').classList.toggle('running', running);
  }
  function frequency() {
    var f = +slider.value;
    $('#val').textContent = f.toFixed(1);
    $('#period').textContent = (1000 / f).toFixed(2) + ' ns';
    slider.setAttribute('aria-valuetext', f.toFixed(1) + ' MHz');
    slider.style.setProperty('--fill', (f - 450) + '%');
    draw();
  }
  slider.addEventListener('input', frequency);
  run.addEventListener('click', function () { running = !running; sync(); });
  d.addEventListener('visibilitychange', sync);
  if ('IntersectionObserver' in window) new IntersectionObserver(function (entries) {
    visible = entries[0].isIntersecting; sync();
  }).observe(path);
  frequency(); sync();

  var list = P.projects, grid = $('#grid');
  function byId(id) { return list.find(function (p) { return p.id === id; }); }
  grid.innerHTML = list.map(function (p) {
    var preview = p.image ? '<div class="preview"><img src="' + esc(p.image) + '" loading="lazy" alt=""></div>' : '';
    return '<article class="card" data-id="' + p.id + '" data-ref="' + esc(p.ref) + '">' +
      preview + '<p class="when">' + esc(p.period) + '</p><h3><button type="button" class="open" aria-haspopup="dialog" data-project="' + p.id + '">' + esc(p.title) + '<span aria-hidden="true">↗</span></button></h3>' +
      '<p>' + esc(p.teaser) + '</p><ul class="tags">' + p.tags.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') +
      '</ul><p class="m"><strong>' + esc(p.metric) + '</strong><span>' + esc(p.metricLabel) + '</span></p></article>';
  }).join('');

  /* Layer viewer */
  var lpn = $('#layers-panel'), lbn = $('#layers-btn');
  lbn.addEventListener('click', function () { var o = lpn.hidden; lpn.hidden = !o; lbn.setAttribute('aria-expanded', o); });
  lpn.addEventListener('change', function (e) { rt.classList.toggle('no-' + e.target.dataset.layer, !e.target.checked); });

  if (grid.children.length % 2) grid.lastElementChild.classList.add('wide');
  var lb = d.querySelectorAll('.lens button');
  lb.forEach(function (b) {
    b.addEventListener('click', function () {
      lb.forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
      var k = b.dataset.lens, shown = [];
      grid.querySelectorAll('.card').forEach(function (c) {
        c.hidden = k !== 'all' && !byId(c.dataset.id).lens.includes(k);
        c.classList.remove('wide');
        if (!c.hidden) shown.push(c);
      });
      if (shown.length % 2) shown[shown.length - 1].classList.add('wide');
      $('#count').textContent = shown.length + ' projects shown';
      measure();
    });
  });

  /* Board: background traces, rail and signal head, all driven by one rAF-throttled scroll handler */
  var board = $('#main'), svg = $('#bgtr'), rail = $('#rail'), lit = $('#lit'), head = $('#head'), secs = [].slice.call(d.querySelectorAll('.sec'));
  var NS = 'http://www.w3.org/2000/svg', bands = [], pads = [], lastY = 0, boardTop = 0, railH = 1, vh = innerHeight, tick = false;
  function mk(t, a) { var e = d.createElementNS(NS, t); for (var k in a) e.setAttribute(k, a[k]); svg.appendChild(e); return e; }
  function measure() {
    vh = innerHeight; boardTop = board.getBoundingClientRect().top + scrollY;
    var pts = secs.map(function (e) { return parseFloat(getComputedStyle(e).getPropertyValue('--pt')) || 150; });
    pads = secs.map(function (e, i) { return e.offsetTop + pts[i] + 22; });
    lastY = pads[pads.length - 1]; railH = lastY + 2; rail.style.height = railH + 'px';
    svg.setAttribute('height', 0);
    var W = board.clientWidth, H = board.scrollHeight, seed = 23;
    function rnd() { seed = seed * 16807 % 2147483647; return seed / 2147483647; }
    svg.setAttribute('width', W); svg.setAttribute('height', H); svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H); svg.innerHTML = ''; bands = [];
    function add(ops, x0, y0, cls, w) {
      var x = x0, y = y0, d = 'M' + x + ' ' + y, vs = [];
      ops.forEach(function (o) {
        if (o[0] === 'h') { x = o[1]; d += 'H' + x; }
        else if (o[0] === 'd') { x += o[1]; y += o[2]; d += 'L' + x + ' ' + y; }
        else if (o[0] === 'v') { y = o[1]; d += 'V' + y; }
        else vs.push([x, y]);
      });
      var dim = mk('path', { d: d, 'class': 'dim' }), lt = mk('path', { d: d, 'class': 'lt ' + (cls || '') }), len = lt.getTotalLength();
      dim.style.setProperty('--len', len); if (w) { dim.style.strokeWidth = w; lt.style.strokeWidth = w; } lt.style.strokeDasharray = '0 ' + len;
      bands.push({ y: y0, len: len, lt: lt, v: vs.map(function (p) { return mk('circle', { cx: p[0], cy: p[1], r: 7 }); }) });
    }
    // Route copper only through the clearances around the text and the scope.
    var box = board.getBoundingClientRect(), scopeBox = $('.scope').getBoundingClientRect();
    var left = scopeBox.left - box.left, right = scopeBox.right - box.left;
    var top = scopeBox.top - box.top, bottom = scopeBox.bottom - box.top;
    if (left > W * 0.4) {
      for (var j = 0; j < 3; j++) {
        var x = left - 24 - j * 11;
        add([['v', top + 20 + j*32], ['d', 18, 18], ['h', left]], x, 0, 'bk', 2.5);
        add([['v', bottom - 28 - j*32], ['d', 18, -18], ['h', left]], x, bottom + 18, 'bk', 2.5);
      }
    }
    for (var r = 0; r < 3; r++) {
      var y = top + 56 + r * 24;
      add([['h', W-12], ['d',12,-12]], right, y, 'bk', 2.5);
    }
    /* Gaps between sections: a freshly composed set of traces in each, kept clear of text */
    secs.forEach(function (e, i) {
      var t = e.offsetTop + 10, u = pts[i] - 32, n = 2, k;
      var sp = Math.min(72, Math.floor((u - 12) / (n - 1))), dir = [], amp = [], m = Math.max(8, Math.floor((sp - 24) / 2));
      for (k = 0; k < n; k++) { dir[k] = k === 0 ? 1 : k === n - 1 ? -1 : (rnd() < .5 ? 1 : -1); amp[k] = Math.max(8, Math.min(12 + Math.floor(rnd() * 3) * 5, sp - 24)); }
      for (k = 0; k < n - 1; k++) if (dir[k] === 1 && dir[k + 1] === -1) { amp[k] = Math.min(amp[k], m); amp[k + 1] = Math.min(amp[k + 1], m); }
      for (k = 0; k < n; k++) {
        var y = t + 6 + k * sp, a = amp[k], s = dir[k] * a, xa = W * (.05 + rnd() * .22), xb = xa + W * (.12 + rnd() * .18), xc = xb + W * (.1 + rnd() * .15), w = 2.5, kind = Math.floor(rnd() * 5), x0 = 0, ops;
        if (kind === 0) ops = [['h', xa], ['d', a, s], ['h', xb], ['d', a, -s], ['h', W]];
        else if (kind === 1) ops = [['h', xa], ['d', a, s], ['o'], ['h', W]];
        else if (kind === 2) ops = [['h', xa], ['d', a, s], ['h', xb], ['d', a, -s], ['h', xc], ['d', a, s], ['h', xc + W * .1], ['d', a, -s], ['h', W]];
        else if (kind === 3) ops = [['h', xa], ['d', a, s], ['h', xb], ['o']];
        else { x0 = xa; ops = [['o'], ['h', xb], ['d', a, s], ['h', W - W * .06], ['o']]; }
        add(ops, x0, y, 'bk', w);
      }
    });
    update();
  }
  function update() {
    tick = false;
    var max = Math.max(1, d.documentElement.scrollHeight - vh), hy = scrollY + vh * .55 - boardTop;
    if (max - scrollY < vh * .4) { var t = 1 - (max - scrollY) / (vh * .4); hy += (lastY - hy) * t; }
    hy = still ? lastY : Math.max(0, Math.min(lastY, hy));
    lit.style.transform = 'scaleY(' + (hy / railH) + ')'; head.style.transform = 'translateY(' + hy + 'px)';
    pads.forEach(function (p, i) { secs[i].classList.toggle('on', hy >= p - 4); });
    bands.forEach(function (b) {
      var fr = still ? 1 : Math.max(0, Math.min(1, (hy - (b.y - 30)) / Math.max(40, Math.min(260, lastY - (b.y - 30)))));
      b.lt.style.strokeDasharray = (fr * b.len) + ' ' + b.len;
      b.v.forEach(function (c, n) { c.classList.toggle('on', fr > (n + 1) / (b.v.length + 1)); });
    });
  }
  addEventListener('scroll', function () { if (!tick) { tick = true; requestAnimationFrame(update); } }, { passive: true });
  addEventListener('resize', measure); addEventListener('load', measure);
  if (window.ResizeObserver) { var lastH = 0; new ResizeObserver(function () { var bh = board.scrollHeight; if (Math.abs(bh - lastH) > 1) { lastH = bh; measure(); } }).observe(board); }
  if (d.fonts && d.fonts.ready) d.fonts.ready.then(measure);
  measure();

  /* Case-study dialog */
  function sec(h, b) { return '<h3>' + esc(h) + '</h3><p>' + esc(b) + '</p>'; }
  function gal(g) { return g && g.length ? '<div class="gal">' + g.map(function (i) { return '<figure><a href="' + i.image + '" target="_blank" rel="noopener"><img src="' + i.image + '" alt="' + esc(i.alt) + '" loading="lazy"></a><figcaption>' + esc(i.caption) + '</figcaption></figure>'; }).join('') + '</div>' : ''; }
  function vid(v) { return v ? '<figure class="vid"><video controls preload="none" poster="' + v.poster + '"><source src="' + v.src + '" type="video/mp4"></video><figcaption>' + esc(v.caption) + '</figcaption></figure>' : ''; }
  function proj(p) {
    var t = p.specs ? '<table><tbody>' + p.specs.map(function (r) { return '<tr><th scope="row">' + esc(r[0]) + '</th><td>' + esc(r[1]) + '</td></tr>'; }).join('') + '</tbody></table>' : '';
    var g = p.gallery || [];
    var badges = p.id === 'vco' ? '<ul class="badges"><li>DRC: 0 violations</li><li>LVS: match</li><li>Corners: tt, ff, ss</li><li>Sweep: 0 to 70 °C</li></ul>' : '';
    return '<h2 id="dlg-title">' + esc(p.title) + '</h2><p class="when">' + esc(p.period) + '</p>' + badges + t + sec('Challenge', p.challenge) + sec('Approach', p.approach) + sec('Outcome', p.outcome) + gal(g) + vid(p.video) + (p.resource ? '<p><a href="' + p.resource.url + '" target="_blank" rel="noopener noreferrer">' + esc(p.resource.label) + '</a></p>' : '');
  }
  var dlg = $('#dlg');
  function show(h, from) {
    $('#dbody').innerHTML = h; dlg.classList.remove('out'); dlg.showModal(); sync(); dlg.scrollTop = 0; rt.classList.add('zoomed');
    if (from) { var f = from.getBoundingClientRect(), r = dlg.getBoundingClientRect(); dlg.style.transformOrigin = (f.left + f.width / 2 - r.left) + 'px ' + (f.top + f.height / 2 - r.top) + 'px'; }
    $('#dlg-x').focus();
  }
  function closeDlg() {
    if (!dlg.open || dlg.classList.contains('out')) return;
    if (still) { dlg.close(); return; }
    dlg.classList.add('out'); setTimeout(function () { dlg.close(); }, 230);
  }
  d.querySelectorAll('[data-project]').forEach(function (b) { b.addEventListener('click', function () { show(proj(byId(b.dataset.project)), b); }); });
  $('#dlg-x').addEventListener('click', closeDlg);
  dlg.addEventListener('click', function (e) { if (e.target === dlg) closeDlg(); });
  dlg.addEventListener('cancel', function (e) { e.preventDefault(); closeDlg(); });
  dlg.addEventListener('close', function () { $('#dbody').innerHTML = ''; dlg.classList.remove('out'); rt.classList.remove('zoomed'); sync(); });
})();
