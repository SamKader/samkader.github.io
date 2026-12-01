// Portfolio — scripts communs (accueil + pages projet)
(function () {
  const root = document.documentElement;

  // Thème clair / sombre (préférence mémorisée)
  const toggle = document.querySelector('[data-theme-toggle]');
  if (toggle) {
    toggle.addEventListener('click', () => {
      const next = root.dataset.theme === 'light' ? 'dark' : 'light';
      root.dataset.theme = next;
      try { localStorage.setItem('theme', next); } catch (e) {}
      toggle.setAttribute('aria-label', next === 'light' ? 'Passer au thème sombre' : 'Passer au thème clair');
    });
  }

  // Bordure de l'en-tête au défilement
  const header = document.querySelector('.site-header');
  const onScroll = () => header && header.classList.toggle('scrolled', window.scrollY > 10);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Menu mobile
  const menuBtn = document.querySelector('.menu-btn');
  const nav = document.querySelector('.nav');
  if (menuBtn && nav) {
    menuBtn.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', open);
    });
    nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      nav.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
    }));
  }

  // Lien actif selon la section visible (accueil)
  const links = [...document.querySelectorAll('.nav a[href^="#"]')];
  if (links.length && 'IntersectionObserver' in window) {
    const map = new Map(links.map(a => [a.getAttribute('href').slice(1), a]));
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting && map.has(e.target.id)) {
          links.forEach(l => l.classList.remove('active'));
          map.get(e.target.id).classList.add('active');
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    map.forEach((_, id) => { const s = document.getElementById(id); if (s) io.observe(s); });
  }

  // Longueur réelle des pistes du hero pour l'animation de tracé
  document.querySelectorAll('.traces path').forEach(p => {
    try { p.style.setProperty('--len', Math.ceil(p.getTotalLength())); } catch (e) {}
  });

  // Visionneuse d'images (galeries des pages projet)
  const box = document.getElementById('lightbox');
  if (box && typeof box.showModal === 'function') {
    const img = box.querySelector('img');
    const cap = box.querySelector('figcaption');
    document.querySelectorAll('.shot').forEach(btn => {
      btn.addEventListener('click', () => {
        const src = btn.querySelector('img');
        img.src = src.currentSrc || src.src;
        img.alt = src.alt;
        cap.textContent = btn.dataset.caption || src.alt;
        box.showModal();
      });
    });
    box.addEventListener('click', e => {
      if (e.target === box || e.target.closest('[data-close]')) box.close();
    });
  }

  // Année du pied de page
  document.querySelectorAll('[data-year]').forEach(el => { el.textContent = new Date().getFullYear(); });
})();
