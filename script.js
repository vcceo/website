(() => {
  document.documentElement.classList.add('js');

  // Header: solid background after scrolling
  const header = document.querySelector('.header');
  const onScroll = () => header.classList.toggle('is-solid', window.scrollY > 24);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Mobile menu
  const menuBtn = document.querySelector('.menu-btn');
  const mobileNav = document.getElementById('mobile-nav');
  menuBtn?.addEventListener('click', () => {
    const open = menuBtn.getAttribute('aria-expanded') !== 'true';
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    mobileNav.classList.toggle('is-open', open);
    header.classList.toggle('menu-open', open);
  });

  // Background videos: each .media[data-video] plays its file if it exists, else keeps the gradient
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduceMotion) {
    document.querySelectorAll('.media[data-video]').forEach((slot) => {
      const v = document.createElement('video');
      Object.assign(v, { muted: true, loop: true, autoplay: true, playsInline: true, preload: 'metadata' });
      v.setAttribute('muted', '');
      v.setAttribute('playsinline', '');
      v.addEventListener('loadeddata', () => { slot.prepend(v); v.play().catch(() => {}); }, { once: true });
      v.src = slot.dataset.video;
    });
  }

  // Reveal on scroll
  const items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add('is-visible');
        io.unobserve(e.target);
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    items.forEach((el) => io.observe(el));
  } else {
    items.forEach((el) => el.classList.add('is-visible'));
  }

  // Contact page: brand / talent tabs (?type=talent opens the creator form)
  const tabs = document.querySelectorAll('.path[data-path]');
  const select = (name, focus) => {
    tabs.forEach((t) => {
      const on = t.dataset.path === name;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
      if (on && focus) t.focus();
    });
  };
  if (tabs.length) {
    const type = new URLSearchParams(location.search).get('type');
    select(type === 'talent' ? 'talent' : 'brands');
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => select(t.dataset.path));
      t.addEventListener('keydown', (e) => {
        if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
        const next = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
        select(next.dataset.path, true);
      });
    });
  }

  // Forms: POST to the form's `action` if set (e.g. Formspree); otherwise open an email draft.
  document.querySelectorAll('form[data-form]').forEach((form) => {
    const status = form.querySelector('.form__status');
    const button = form.querySelector('button[type="submit"]');
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const data = new FormData(form);
      if (data.get('_gotcha')) return;

      let ok = true;
      form.querySelectorAll('[required]').forEach((f) => {
        const valid = f.checkValidity() && f.value.trim() !== '';
        f.classList.toggle('is-invalid', !valid);
        if (!valid) ok = false;
      });
      status.className = 'form__status';
      if (!ok) {
        status.textContent = 'Please complete the required fields with a valid email address.';
        status.classList.add('is-error');
        return;
      }

      const endpoint = form.getAttribute('action');
      if (endpoint) {
        const label = button.textContent;
        button.disabled = true;
        button.textContent = 'Sending…';
        try {
          const res = await fetch(endpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
          if (!res.ok) throw new Error(res.status);
          form.reset();
          status.textContent = form.dataset.success;
          status.classList.add('is-ok');
        } catch {
          status.textContent = `Something went wrong. Please email us at ${form.dataset.mailto}.`;
          status.classList.add('is-error');
        } finally {
          button.disabled = false;
          button.textContent = label;
        }
        return;
      }

      const lines = [];
      form.querySelectorAll('input:not(.hp), select, textarea').forEach((f) => {
        const label = form.querySelector(`label[for="${f.id}"]`)?.textContent || f.name;
        if (f.value.trim()) lines.push(`${label}: ${f.value.trim()}`);
      });
      const subject = `${form.dataset.form} — ${data.get('name')}`;
      location.href = `mailto:${form.dataset.mailto}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n\n'))}`;
      status.textContent = 'Opening your email app to send this message…';
      status.classList.add('is-ok');
    });
  });

  document.querySelectorAll('[data-year]').forEach((el) => (el.textContent = new Date().getFullYear()));
})();
