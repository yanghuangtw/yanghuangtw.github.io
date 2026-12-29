(function () {
  var KEY = 'lang';

  function pick() {
    try {
      var q = new URLSearchParams(location.search).get('lang');
      if (q === 'en' || q === 'zh') return q;
    } catch (e) {}
    try { return localStorage.getItem(KEY) === 'en' ? 'en' : 'zh'; } catch (e) { return 'zh'; }
  }

  function apply(lang) {
    document.documentElement.lang = lang === 'en' ? 'en' : 'zh-Hant';
    document.querySelectorAll('[data-en]').forEach(function (el) {
      if (el.tagName === 'META') {
        if (el.dataset.zh === undefined) el.dataset.zh = el.getAttribute('content');
        el.setAttribute('content', lang === 'en' ? el.dataset.en : el.dataset.zh);
        return;
      }
      if (el.dataset.zh === undefined) el.dataset.zh = el.innerHTML;
      el.innerHTML = lang === 'en' ? el.dataset.en : el.dataset.zh;
    });
    document.querySelectorAll('.lang-toggle').forEach(function (b) {
      var label = b.querySelector('.lang-label');
      if (label) label.textContent = lang === 'en' ? '中文' : 'English';
      b.setAttribute('aria-label', lang === 'en' ? '切換為中文' : 'Switch to English');
    });
  }

  function set(lang) {
    try { localStorage.setItem(KEY, lang); } catch (e) {}
    apply(lang);
  }

  var current = pick();
  document.querySelectorAll('.lang-toggle').forEach(function (b) {
    b.addEventListener('click', function () {
      current = current === 'en' ? 'zh' : 'en';
      set(current);
    });
  });
  apply(current);
})();
