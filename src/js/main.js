import '@fontsource-variable/nunito-sans/index.css';
import '@fontsource/open-sans/latin-600.css';
import '@fontsource/open-sans/latin-700.css';
import '../styles/main.css';
import Lenis from 'lenis';

export const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export let lenis = null;

const root = document.documentElement;
if (!reduceMotion) root.classList.add('js-motion');

// Smooth scroll (off under reduced motion) ------------------------------------------
if (!reduceMotion) {
  lenis = new Lenis({ duration: 1.1, smoothWheel: true });
  const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); };
  requestAnimationFrame(raf);
  // keep in-page anchors (skip link) working with Lenis
  document.querySelectorAll('a[href^="#"]').forEach((a) => a.addEventListener('click', (e) => {
    const t = document.querySelector(a.getAttribute('href'));
    if (!t) return;
    e.preventDefault(); lenis.scrollTo(t, { offset: -100 }); t.focus({ preventScroll: true });
  }));
}

// Mobile nav ------------------------------------------------------------------------
const toggle = document.querySelector('[data-nav-toggle]');
const nav = document.querySelector('[data-nav]');
toggle?.addEventListener('click', () => {
  const open = toggle.getAttribute('aria-expanded') !== 'true';
  toggle.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('is-open', open);
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && nav?.classList.contains('is-open')) { toggle.click(); toggle.focus(); }
});

// Header flight line: scroll progress, with the drone riding the tip ----------------
const flight = document.querySelector('[data-flight-drone]');
const fill = document.querySelector('[data-flight-fill]');
const hdr = document.querySelector('[data-header]');
function updateFlight() {
  const max = document.documentElement.scrollHeight - innerHeight;
  const p = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0;
  hdr?.classList.toggle('is-scrolled', scrollY > 8);
  if (!flight) return;
  const w = flight.parentElement.clientWidth;
  fill.style.transform = `scaleX(${p})`;
  flight.style.transform = `translateX(${p * w}px)`;
}
updateFlight();
addEventListener('scroll', updateFlight, { passive: true });
addEventListener('resize', updateFlight);

// Reveal once on first entry ---------------------------------------------------------
const io = new IntersectionObserver((entries) => entries.forEach((e) => {
  if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
}), { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
document.querySelectorAll('[data-reveal]').forEach((el) => (reduceMotion ? el.classList.add('is-in') : io.observe(el)));

// Contact form: posts nowhere yet -----------------------------------------------------
// TODO(endpoint): the live Divi form posts to https://www.tricountyaquatics.com/contact-us/.
// Wire this to a real endpoint (or the WP REST/CF7 handler) before launch.
document.querySelector('[data-todo-endpoint]')?.addEventListener('submit', (e) => {
  e.preventDefault();
  console.info('[prototype] contact form submit blocked: no endpoint configured (TODO).');
});
