// Cookie consent + Microsoft Clarity (heatmaps, session recordings).
// Clarity is loaded ONLY after the visitor clicks "Accept". The choice is kept
// in localStorage; a "Cookie settings" link in the footer reopens the banner.
(function () {
  var CLARITY_ID = 'zk73vt3ijh';
  var KEY = 'bba-consent'; // values: 'granted' | 'denied'
  var VERSION = '1';

  var isEn = (document.documentElement.lang || '').toLowerCase().indexOf('en') === 0;
  var t = isEn
    ? {
        title: 'Fancy a cookie?',
        text: 'We use cookies to make sure you have the best possible experience on our website.',
        more: 'More info',
        close: 'Close and decline',
        moreHref: '/en/privacy-policy/#cookies',
        accept: 'Accept',
        reject: 'Decline',
        settings: 'Cookie settings',
        label: 'Cookie consent',
      }
    : {
        title: 'Dáš si sušenku?',
        text: 'Používáme cookies, abychom se ujistili, že se ti u nás bude co nejlépe líbit.',
        more: 'Více informací',
        close: 'Zavřít a odmítnout',
        moreHref: '/privacy-policy/#cookies',
        accept: 'Souhlasím',
        reject: 'Odmítnout',
        settings: 'Nastavení cookies',
        label: 'Souhlas s cookies',
      };

  function read() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return null;
      var v = JSON.parse(raw);
      return v && v.v === VERSION ? v.state : null;
    } catch (e) {
      return null;
    }
  }

  function save(state) {
    try {
      localStorage.setItem(KEY, JSON.stringify({ v: VERSION, state: state, at: new Date().toISOString() }));
    } catch (e) {}
  }

  var clarityLoaded = false;
  function loadClarity() {
    if (clarityLoaded) return;
    clarityLoaded = true;
    (function (c, l, a, r, i, t, y) {
      c[a] = c[a] || function () { (c[a].q = c[a].q || []).push(arguments); };
      t = l.createElement(r); t.async = 1; t.src = 'https://www.clarity.ms/tag/' + i;
      y = l.getElementsByTagName(r)[0]; y.parentNode.insertBefore(t, y);
    })(window, document, 'clarity', 'script', CLARITY_ID);
    window.clarity('consentv2', { ad_Storage: 'denied', analytics_Storage: 'granted' });
  }

  function revokeClarity() {
    if (typeof window.clarity === 'function') {
      window.clarity('consentv2', { ad_Storage: 'denied', analytics_Storage: 'denied' });
      window.clarity('consent', false); // tells Clarity to stop and clear its cookies
    }
    // Remove any Clarity cookies left on this domain.
    ['_clck', '_clsk'].forEach(function (name) {
      var host = location.hostname;
      [host, '.' + host, '.' + host.replace(/^www\./, '')].forEach(function (d) {
        document.cookie = name + '=; Max-Age=0; path=/; domain=' + d;
      });
      document.cookie = name + '=; Max-Age=0; path=/';
    });
  }

  var banner = null;
  function hideBanner() {
    if (banner) { banner.remove(); banner = null; }
  }

  function showBanner() {
    if (banner) return;
    banner = document.createElement('div');
    banner.className = 'consent';
    banner.setAttribute('role', 'dialog');
    banner.setAttribute('aria-live', 'polite');
    banner.setAttribute('aria-label', t.label);
    banner.innerHTML =
      '<div class="consent__inner">' +
      '<img class="consent__img" src="/assets/cookie.png" alt="" width="240" height="240">' +
      '<button type="button" class="consent__close" data-consent="denied" aria-label="' + t.close + '">' +
      '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg></button>' +
      '<p class="consent__title">' + t.title + '</p>' +
      '<p class="consent__text">' + t.text + '</p>' +
      '<div class="consent__actions">' +
      '<a class="consent__more" href="' + t.moreHref + '">' + t.more + '</a>' +
      '<button type="button" class="btn btn--ghost consent__btn" data-consent="denied">' + t.reject + '</button>' +
      '<button type="button" class="btn btn--primary consent__btn" data-consent="granted">' + t.accept + '</button>' +
      '</div></div>';
    banner.addEventListener('click', function (e) {
      var b = e.target.closest('[data-consent]');
      if (!b) return;
      var state = b.getAttribute('data-consent');
      var prev = read();
      save(state);
      hideBanner();
      if (state === 'granted') loadClarity();
      else if (prev === 'granted' || clarityLoaded) revokeClarity();
    });
    document.body.appendChild(banner);
  }

  function addFooterLink() {
    var links = document.querySelector('.footer__links');
    if (!links || links.querySelector('.consent-link')) return;
    var a = document.createElement('a');
    a.href = '#';
    a.className = 'consent-link';
    a.textContent = t.settings;
    a.addEventListener('click', function (e) {
      e.preventDefault();
      showBanner();
    });
    links.appendChild(a);
  }

  function init() {
    addFooterLink();
    var state = read();
    if (state === 'granted') loadClarity();
    else if (state === null) showBanner();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
