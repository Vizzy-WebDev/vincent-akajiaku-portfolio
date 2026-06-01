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
  const btns = document.querySelectorAll('[data-filter]');
  if (!btns.length) return;

  // Remove any previously attached listeners by replacing buttons with clones
  btns.forEach(btn => {
    const clone = btn.cloneNode(true);
    btn.parentNode.replaceChild(clone, btn);
  });

  document.querySelectorAll('[data-filter]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-filter]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.dataset.filter;
      // Re-query cards at click time so dynamically added cards are included
      document.querySelectorAll('[data-cat]').forEach(card => {
        card.classList.toggle('hidden', cat !== 'all' && card.dataset.cat !== cat);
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

/* ── Service Card 3D Tilt ── */
function initServiceCardTilt() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (window.matchMedia('(hover: none)').matches) return;

  document.querySelectorAll('.service-card, .service-detail-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `translateY(-10px) perspective(800px) rotateX(${(y * -8).toFixed(2)}deg) rotateY(${(x * 8).toFixed(2)}deg)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

/* ── Testimonials Scroll-Driven Stack ── */
function initTestimonialsStack() {
  const section = document.querySelector('.testimonials-scroll');
  if (!section) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const cards = Array.from(section.querySelectorAll('.tstack-card'));
  const dots  = Array.from(section.querySelectorAll('.tstack-dot'));
  if (cards.length < 3) return;

  function smoothStep(t) { return t * t * (3 - 2 * t); }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

  function scrollProg() {
    const rect   = section.getBoundingClientRect();
    const travel = section.offsetHeight - window.innerHeight;
    return travel > 0 ? clamp(-rect.top / travel, 0, 1) : 0;
  }

  function render() {
    const p  = scrollProg();
    // card[2] (front, Marcus) exits during p 0.08→0.42
    // card[1] (mid, Elena)   exits during p 0.58→0.92
    const p1 = smoothStep(clamp((p - 0.08) / 0.34, 0, 1));
    const p2 = smoothStep(clamp((p - 0.58) / 0.34, 0, 1));

    // Front card (index 2 in DOM = Marcus Chen)
    cards[2].style.top       = '0px';
    cards[2].style.zIndex    = '3';
    cards[2].style.filter    = 'brightness(1)';
    cards[2].style.opacity   = String(1 - p1);
    cards[2].style.transform = `translateY(${-150 * p1}%) rotate(${-7 * p1}deg)`;

    // Middle card (index 1 = Elena Rodriguez): rises to front, then exits
    cards[1].style.top       = `${12 * (1 - p1)}px`;
    cards[1].style.zIndex    = p1 > 0.5 ? '3' : '2';
    cards[1].style.filter    = p2 > 0 ? 'brightness(1)' : `brightness(${0.4 + 0.6 * p1})`;
    cards[1].style.opacity   = String(1 - p2);
    cards[1].style.transform = p2 > 0 ? `translateY(${-150 * p2}%) rotate(${-7 * p2}deg)` : '';

    // Back card (index 0 = David Thompson): rises to mid then front, never exits
    cards[0].style.top       = `${Math.max(0, 24 - 12 * p1 - 12 * p2)}px`;
    cards[0].style.zIndex    = p2 > 0.5 ? '3' : '1';
    cards[0].style.filter    = p2 > 0 ? `brightness(${0.4 + 0.6 * p2})` : `brightness(${0.2 + 0.2 * p1})`;
    cards[0].style.opacity   = '1';
    cards[0].style.transform = '';

    // Active dot
    const active = p1 > 0.5 ? (p2 > 0.5 ? 2 : 1) : 0;
    dots.forEach((d, i) => d.classList.toggle('active', i === active));
  }

  window.addEventListener('scroll', render, { passive: true });
  render();
}

/* ── Contact Enhancements (copy email + char counter + select float) ── */
function initContactEnhancements() {
  const copyBtn = document.getElementById('copyEmail');
  const toast   = document.getElementById('copyToast');
  if (copyBtn && toast) {
    copyBtn.addEventListener('click', () => {
      navigator.clipboard.writeText('vizzyexchange4141@gmail.com').catch(() => {});
      toast.classList.add('show');
      setTimeout(() => toast.classList.remove('show'), 2000);
    });
  }

  const msg   = document.getElementById('message');
  const count = document.getElementById('msgCount');
  if (msg && count) {
    msg.addEventListener('input', () => { count.textContent = msg.value.length; });
  }

  const subject = document.getElementById('subject');
  if (subject) {
    const fieldWrapper = subject.closest('.field');
    if (fieldWrapper) {
      subject.addEventListener('change', () => {
        fieldWrapper.classList.toggle('has-value', subject.value !== '');
      });
    }
  }
}

/* ── Boot ── */
document.addEventListener('DOMContentLoaded', () => {
  initMobileNav();
  initActiveNavLink();
  initScrollToTop();
  initFadeIn();
  initProjectsFilter();
  initContactForm();
  initServiceCardTilt();
  initTestimonialsStack();
  initContactEnhancements();
});
