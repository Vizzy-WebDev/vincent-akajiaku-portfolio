/* ============================================================
   VINCENT AKAJIAKU PORTFOLIO — main.js
   ============================================================ */

/* Navbar: scroll state, active link, mobile overlay */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  // Scrolled state
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 80);
  }, { passive: true });

  // Active link
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(link => {
    if (link.getAttribute('href') === currentPath) link.classList.add('active');
  });

  // Mobile toggle
  if (!navToggle) return;
  let overlay = document.querySelector('.nav-overlay');
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.className = 'nav-overlay';
    const cloned = navLinks.cloneNode(true);
    cloned.removeAttribute('id');
    overlay.appendChild(cloned);
    document.body.appendChild(overlay);
  }

  navToggle.setAttribute('aria-expanded', 'false');
  navToggle.setAttribute('aria-controls', 'navOverlay');
  overlay.id = 'navOverlay';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-label', 'Navigation menu');

  navToggle.addEventListener('click', () => {
    const isOpen = overlay.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
    const lines = navToggle.querySelectorAll('.hamburger-line');
    if (isOpen) {
      lines[0].style.transform = 'translateY(6.5px) rotate(45deg)';
      lines[1].style.opacity = '0';
      lines[2].style.transform = 'translateY(-6.5px) rotate(-45deg)';
    } else {
      lines.forEach(l => { l.style.transform = ''; l.style.opacity = ''; });
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && overlay.classList.contains('open')) {
      overlay.classList.remove('open');
      document.body.style.overflow = '';
      navToggle.setAttribute('aria-expanded', 'false');
      navToggle.focus();
      navToggle.querySelectorAll('.hamburger-line').forEach(l => {
        l.style.transform = ''; l.style.opacity = '';
      });
    }
  });

  overlay.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      overlay.classList.remove('open');
      document.body.style.overflow = '';
    });
  });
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

/* Drag-to-scroll for horizontal project strip */
function initDragScroll() {
  const sliders = document.querySelectorAll('.projects-scroll-container');
  sliders.forEach(slider => {
    let isDown = false, startX, scrollLeft;
    slider.addEventListener('mousedown', e => {
      isDown = true;
      startX = e.pageX - slider.offsetLeft;
      scrollLeft = slider.scrollLeft;
    });
    slider.addEventListener('mouseleave', () => { isDown = false; });
    slider.addEventListener('mouseup', () => { isDown = false; });
    slider.addEventListener('mousemove', e => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - slider.offsetLeft;
      slider.scrollLeft = scrollLeft - (x - startX) * 1.5;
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
  initNavbar();
  initScrollTop();
  initFadeIn();
  initFilter();
  initForm();
  setFooterYear();
  initDragScroll();
});
