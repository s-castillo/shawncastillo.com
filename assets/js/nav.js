// Phone and tablet menu (820px and below). The links live once in the header:
// v4.css lays them out inline on wide screens and as a full-screen panel here.
(function () {
  var header = document.querySelector('.top');
  var btn = header && header.querySelector('.menu-btn');
  var menu = document.getElementById('site-menu');
  if (!btn || !menu) return;

  var root = document.documentElement;

  function setOpen(open) {
    btn.setAttribute('aria-expanded', String(open));
    root.classList.toggle('menu-open', open);
    // Keep keyboard and screen readers in the header while the panel covers the page
    Array.prototype.forEach.call(document.body.children, function (el) {
      if (el !== header) el.inert = open;
    });
  }

  btn.addEventListener('click', function () {
    setOpen(btn.getAttribute('aria-expanded') !== 'true');
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      btn.focus();
    }
  });

  // Close when the layout switches to the wide header, or when Back restores a page left open
  window.matchMedia('(min-width: 821px)').addEventListener('change', function () { setOpen(false); });
  window.addEventListener('pageshow', function (event) { if (event.persisted) setOpen(false); });
})();
