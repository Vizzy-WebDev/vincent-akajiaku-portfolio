/* ============================================================
   VINCENT AKAJIAKU PORTFOLIO — main.js
   ============================================================ */

/* ── Mobile Nav (hamburger → .nav-drawer) ── */
function initMobileNav() {
  const navToggle  = document.getElementById('navToggle');
  const drawer     = document.getElementById('navDrawer');
  const drawerClose = document.getElementById('drawerClose');

  if (!navToggle || !drawer) return;

  function openDrawer() {
    drawer.classList.add('open');
    document.body.style.overflow = 'hidden';
    navToggle.setAttribute('aria-expanded', 'true');
  }

  function closeDrawer() {
    drawer.classList.remove('open');
    document.body.style.overflow = '';
    navToggle.setAttribute('aria-expanded', 'false');
  }

  navToggle.setAttribute('aria-expanded', 'false');
  navToggle.setAttribute('aria-controls', 'navDrawer');

  navToggle.addEventListener('click', openDrawer);

  if (drawerClose) {
    drawerClose.addEventListener('click', closeDrawer);
  }

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('open')) {
      closeDrawer();
      navToggle.focus();
    }
  });

  // Close when a drawer link is clicked
  drawer.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeDrawer);
  });
}

/* ── Active Nav Link ── */
function initActiveNavLink() {
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPath) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

/* ── Scroll-to-top ── */
function initScrollToTop() {
  const btn = document.getElementById('scrollTop');
  if (!btn) return;
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 300);
  }, { passive: true });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ── Fade-in via IntersectionObserver ── */
function initFadeIn() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReduced) {
    document.querySelectorAll('.fade-in').forEach(el => el.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
}

/* ── Projects Filter ── */
function initProjectsFilter() {
  const btns  = document.querySelectorAll('[data-filter]');
  const cards = document.querySelectorAll('[data-cat]');
  if (!btns.length) return;

  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.dataset.filter;
      cards.forEach(card => {
        const show = cat === 'all' || card.dataset.cat === cat;
        card.classList.toggle('hidden', !show);
      });
    });
  });
}

/* ── Contact Form Validation ── */
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  const rules = {
    name:    { test: v => v.trim().length >= 2,                          msg: 'Please enter your full name.' },
    email:   { test: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()), msg: 'Please enter a valid email address.' },
    subject: { test: v => v !== '' && v !== 'default',                   msg: 'Please select a subject.' },
    message: { test: v => v.trim().length >= 20,                         msg: 'Message must be at least 20 characters.' },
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
      const submitBtn = form.querySelector('[type="submit"]');
      if (submitBtn) {
        submitBtn.textContent = 'Sending…';
        submitBtn.disabled = true;
      }
      setTimeout(() => {
        if (submitBtn) submitBtn.textContent = 'Sent ✓';
        setTimeout(() => {
          form.style.display = 'none';
          const success = document.getElementById('formSuccess');
          if (success) success.classList.add('show');
        }, 500);
      }, 900);
    }
  });

  form.querySelectorAll('input, select, textarea').forEach(el => {
    el.addEventListener('input', () => {
      el.classList.remove('invalid');
      const err = document.getElementById(el.id + 'Error');
      if (err) err.classList.remove('show');
    });
  });
}

/* ── Boot ── */
document.addEventListener('DOMContentLoaded', () => {
  initMobileNav();
  initActiveNavLink();
  initScrollToTop();
  initFadeIn();
  initProjectsFilter();
  initContactForm();
});
