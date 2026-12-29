(function () {
  /* ---------- photo gallery ----------
     Auto-detects images/Activities/0.jpg (optional, shown first), then 1.jpg, 2.jpg, ...
     until one is missing. */
  var MAX = 60;
  var list = [], cur = 0;
  var gal = document.getElementById('gal');
  var img = document.getElementById('gal-img');
  var count = document.getElementById('gal-count');
  var thumbs = document.getElementById('gal-thumbs');

  function src(n) { return 'images/Activities/' + n + '.jpg'; }
  function probe(n, done) {
    var p = new Image();
    p.onload = function () { done(true); };
    p.onerror = function () { done(false); };
    p.src = src(n);
  }
  function show(i) {
    cur = (i + list.length) % list.length;
    img.src = src(list[cur]);
    img.alt = 'Activity ' + (cur + 1);
    count.textContent = (cur + 1) + ' / ' + list.length;
    Array.prototype.forEach.call(thumbs.children, function (b, k) {
      b.classList.toggle('on', k === cur);
    });
    var t = thumbs.children[cur];
    if (t && t.scrollIntoView) {
      var box = thumbs.getBoundingClientRect(), r = t.getBoundingClientRect();
      if (r.left < box.left || r.right > box.right) thumbs.scrollLeft += r.left - box.left - 8;
    }
  }
  function build() {
    if (!list.length) return;
    list.forEach(function (n, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('aria-label', 'Photo ' + (i + 1));
      var t = document.createElement('img');
      t.src = src(n);
      t.alt = '';
      t.loading = 'lazy';
      b.appendChild(t);
      b.onclick = function () { show(i); };
      thumbs.appendChild(b);
    });
    gal.hidden = false;
    if (list.length === 1) {
      document.getElementById('gal-prev').style.display = 'none';
      document.getElementById('gal-next').style.display = 'none';
      thumbs.style.display = 'none';
      count.style.display = 'none';
    }
    show(0);
  }
  function load(n) {
    if (n > MAX) { build(); return; }
    probe(n, function (ok) {
      if (ok) { list.push(n); load(n + 1); }
      else if (n === 0) { load(1); }
      else { build(); }
    });
  }
  if (gal) {
    document.getElementById('gal-prev').onclick = function () { show(cur - 1); };
    document.getElementById('gal-next').onclick = function () { show(cur + 1); };
    var stage = document.getElementById('gal-stage');
    stage.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') { show(cur - 1); e.preventDefault(); }
      if (e.key === 'ArrowRight') { show(cur + 1); e.preventDefault(); }
    });
    var x0 = null;
    stage.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    stage.addEventListener('touchend', function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 40) show(cur + (dx < 0 ? 1 : -1));
      x0 = null;
    });
    load(0);
  }

  /* ---------- publications: show first 5, expand the rest ---------- */
  var pubs = document.getElementById('pubs');
  var tog = document.getElementById('pub-toggle');
  if (pubs && tog) {
    tog.addEventListener('click', function () {
      var open = pubs.classList.toggle('open');
      tog.classList.toggle('open', open);
      tog.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  /* ---------- highlight the nav link of the section in view ---------- */
  var links = document.querySelectorAll('.nav-links a[href^="#"]');
  var map = {};
  links.forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });
  function onScroll() {
    var y = window.scrollY + 90, active = null;
    ['about', 'research', 'publications', 'students'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el && el.offsetTop <= y) active = id;
    });
    links.forEach(function (a) { a.classList.remove('on'); });
    if (active && map[active]) map[active].classList.add('on');
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();
