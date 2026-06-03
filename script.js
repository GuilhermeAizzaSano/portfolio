'use strict';

/* ============================================================
   GUILHERME AIZZA SANO — Portfólio
   Interações mínimas, na medida da direção editorial.
   ============================================================ */

const navbar    = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navMenu   = document.getElementById('navMenu');
const navLinks  = document.querySelectorAll('.nav-link');

/* ---- Sombra/blur do masthead ao rolar ---- */
function handleNavScroll() {
  navbar.classList.toggle('scrolled', window.scrollY > 32);
}
window.addEventListener('scroll', handleNavScroll, { passive: true });
handleNavScroll();

/* ---- Menu mobile ---- */
function closeMenu() {
  navMenu.classList.remove('is-open');
  navToggle.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
}

navToggle.addEventListener('click', () => {
  const isOpen = navMenu.classList.toggle('is-open');
  navToggle.setAttribute('aria-expanded', String(isOpen));
  document.body.style.overflow = isOpen ? 'hidden' : '';
});

navLinks.forEach(link => link.addEventListener('click', closeMenu));

document.addEventListener('click', (e) => {
  if (
    navMenu.classList.contains('is-open') &&
    !navMenu.contains(e.target) &&
    !navToggle.contains(e.target)
  ) {
    closeMenu();
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && navMenu.classList.contains('is-open')) {
    closeMenu();
    navToggle.focus();
  }
});

/* ---- Scroll suave com compensação do masthead fixo ---- */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const targetId = anchor.getAttribute('href');
    if (targetId === '#' || targetId === '#top') {
      if (targetId === '#top') {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    const target = document.querySelector(targetId);
    if (!target) return;

    e.preventDefault();
    const top = target.getBoundingClientRect().top + window.scrollY - navbar.offsetHeight - 20;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

/* ---- Revelação no scroll (contida) ---- */
const reveals = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -48px 0px' }
);

reveals.forEach(el => revealObserver.observe(el));

/* ---- Link de navegação ativo conforme a seção ---- */
const sections = document.querySelectorAll('section[id]');

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const id = entry.target.getAttribute('id');
      navLinks.forEach(link =>
        link.classList.toggle('active-link', link.getAttribute('href') === `#${id}`)
      );
    });
  },
  { rootMargin: '-42% 0px -55% 0px' }
);

sections.forEach(section => sectionObserver.observe(section));

/* ---- Ano no rodapé ---- */
const yearEl = document.getElementById('footerYear');
if (yearEl) yearEl.textContent = new Date().getFullYear();
