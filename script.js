(() => {
  const root = document.documentElement;
  root.classList.add('js');

  // Theme: respect saved choice, else system preference
  const themeBtn = document.querySelector('.theme-toggle');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');
  let saved = null;
  try { saved = localStorage.getItem('theme'); } catch (_) {}
  const apply = (t) => root.setAttribute('data-theme', t);
  apply(saved || (prefersDark.matches ? 'dark' : 'light'));
  prefersDark.addEventListener?.('change', (e) => { if (!saved) apply(e.matches ? 'dark' : 'light'); });
  themeBtn?.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    apply(next); saved = next;
    try { localStorage.setItem('theme', next); } catch (_) {}
  });

  // Mobile nav
  const toggle = document.querySelector('.nav__toggle');
  const links = document.getElementById('nav-links');
  const setOpen = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    links.classList.toggle('is-open', open);
  };
  toggle?.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
  links?.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false); });

  // Nav border on scroll
  const nav = document.querySelector('.nav');
  const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > 8);
  onScroll(); window.addEventListener('scroll', onScroll, { passive: true });

  // Reveal + counters
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const countUp = (el) => {
    const target = +el.dataset.count, suffix = el.dataset.suffix || '';
    if (reduce) { el.textContent = target + suffix; return; }
    const start = performance.now(), dur = 1200;
    const tick = (now) => {
      const p = Math.min((now - start) / dur, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))) + (p === 1 ? suffix : '');
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        entry.target.querySelectorAll('[data-count]').forEach(countUp);
        io.unobserve(entry.target);
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach((el, i) => {
      el.style.transitionDelay = `${(i % 4) * 60}ms`;
      io.observe(el);
    });
  } else {
    document.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-visible'));
    document.querySelectorAll('[data-count]').forEach((el) => (el.textContent = el.dataset.count + (el.dataset.suffix || '')));
  }

  // Contact form (client-side validation; wire `action` to a form service to deliver messages)
  const form = document.getElementById('contact-form');
  const status = form?.querySelector('.form__status');
  form?.addEventListener('submit', async (e) => {
    e.preventDefault();
    let ok = true;
    form.querySelectorAll('input, textarea').forEach((f) => {
      const valid = f.checkValidity() && f.value.trim() !== '';
      f.classList.toggle('is-invalid', !valid);
      if (!valid) ok = false;
    });
    status.className = 'form__status';
    if (!ok) { status.textContent = 'Please fill in all fields with a valid email.'; status.classList.add('is-error'); return; }

    const endpoint = form.getAttribute('action');
    if (endpoint) {
      try {
        const res = await fetch(endpoint, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
        if (!res.ok) throw new Error();
      } catch {
        status.textContent = 'Something went wrong. Please try again.'; status.classList.add('is-error'); return;
      }
    }
    form.reset();
    status.textContent = 'Thanks! Your message has been sent.'; status.classList.add('is-ok');
  });

  document.getElementById('year').textContent = new Date().getFullYear();
})();
