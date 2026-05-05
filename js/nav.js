(function () {
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('primary-nav');
  if (!toggle || !nav) return;

  const MQ = window.matchMedia('(max-width: 780px)');
  const body = document.body;

  function setOpen(open) {
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    if (open) {
      body.setAttribute('data-nav-open', 'true');
      body.style.overflow = 'hidden';
    } else {
      body.removeAttribute('data-nav-open');
      body.style.overflow = '';
    }
  }

  toggle.addEventListener('click', function () {
    setOpen(toggle.getAttribute('aria-expanded') !== 'true');
  });

  nav.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') setOpen(false);
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && body.hasAttribute('data-nav-open')) setOpen(false);
  });

  MQ.addEventListener('change', function (e) {
    if (!e.matches) setOpen(false);
  });

  document.getElementById('y') && (document.getElementById('y').textContent = new Date().getFullYear());
})();
