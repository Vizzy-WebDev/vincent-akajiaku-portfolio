/* ============================================================
   VINCENT AKAJIAKU PORTFOLIO — main.js
   ============================================================ */

/* Active nav link */
function setActiveNav() {
  const path = window.location.pathname;
  const filename = path.split('/').pop() || 'index.html';

  document.querySelectorAll('.nav-links a, .mobile-nav a').forEach(link => {
    const href = link.getAttribute('href');
    const isHome = (filename === 'index.html' || filename === '') && (href === 'index.html' || href === './index.html');
    const isMatch = href === filename;
    if (isHome || isMatch) link.classList.add('active');
  });
}

/* Navbar scroll */
function initNavScroll() {
  const nav = document.querySelector('.navbar');
  if (!nav) return;
  const update = () => nav.classList.toggle('scrolled', window.scrollY > 40);
  window.addEventListener('scroll', update, { passive: true });
  update();
}

/* Mobile nav */
function initMobileNav() {
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobileNav');
  const mobileClose = document.getElementById('mobileClose');
  if (!hamburger || !mobileNav) return;

  const open  = () => { hamburger.classList.add('open'); mobileNav.classList.add('open'); document.body.style.overflow = 'hidden'; };
  const close = () => { hamburger.classList.remove('open'); mobileNav.classList.remove('open'); document.body.style.overflow = ''; };

  hamburger.addEventListener('click', open);
  if (mobileClose) mobileClose.addEventListener('click', close);
  mobileNav.querySelectorAll('a').forEach(a => a.addEventListener('click', close));
}

/* Scroll-to-top */
function initScrollTop() {
  const btn = document.getElementById('scrollTop');
  if (!btn) return;
  window.addEventListener('scroll', () => btn.classList.toggle('visible', window.scrollY > 300), { passive: true });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* Fade-in on scroll */
function initFadeIn() {
  const els = document.querySelectorAll('.fade-in');
  if (!els.length) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -32px 0px' });
  els.forEach(el => io.observe(el));
}

/* Projects filter */
function initFilter() {
  const btns  = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.project-card[data-cat]');
  if (!btns.length) return;

  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.dataset.filter;
      cards.forEach(c => {
        const show = cat === 'all' || c.dataset.cat === cat;
        c.classList.toggle('hidden', !show);
      });
    });
  });
}

/* Contact form validation */
function initForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  const rules = {
    name:    { test: v => v.trim().length >= 2,                                  msg: 'Please enter your full name.' },
    email:   { test: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()),          msg: 'Please enter a valid email address.' },
    subject: { test: v => v !== '' && v !== 'default',                            msg: 'Please select a subject.' },
    message: { test: v => v.trim().length >= 20,                                  msg: 'Message must be at least 20 characters.' },
  };

  form.addEventListener('submit', e => {
    e.preventDefault();
    let ok = true;

    Object.entries(rules).forEach(([id, { test, msg }]) => {
      const el  = document.getElementById(id);
      const err = document.getElementById(id + 'Error');
      if (!el) return;
      const pass = test(el.value);
      el.classList.toggle('invalid', !pass);
      if (err) { err.textContent = msg; err.classList.toggle('show', !pass); }
      if (!pass) ok = false;
    });

    if (ok) {
      form.style.display = 'none';
      const success = document.getElementById('formSuccess');
      if (success) success.classList.add('show');
    }
  });

  form.querySelectorAll('.form-control').forEach(el => {
    el.addEventListener('input', () => {
      el.classList.remove('invalid');
      const err = document.getElementById(el.id + 'Error');
      if (err) err.classList.remove('show');
    });
  });
}

/* Footer year */
function setFooterYear() {
  const el = document.getElementById('fyear');
  if (el) el.textContent = new Date().getFullYear();
}

/* Boot */
document.addEventListener('DOMContentLoaded', () => {
  setActiveNav();
  initNavScroll();
  initMobileNav();
  initScrollTop();
  initFadeIn();
  initFilter();
  initForm();
  setFooterYear();
});
