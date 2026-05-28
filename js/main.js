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

/* GSAP hero entry animation */
function initHeroAnimation() {
  if (typeof gsap === 'undefined') return;
  if (!document.getElementById('heroLine1')) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const dur = prefersReduced ? 0 : 1;

  const tl = gsap.timeline({ defaults: { ease: 'power3.out', duration: dur * 0.6 } });

  tl.from('#heroLine1', { y: 30, opacity: 0 })
    .from('#heroLine2', { y: 30, opacity: 0 }, `-=${dur * 0.45}`)
    .to('.hero-rule',   { scaleX: 1, duration: dur * 0.5, ease: 'power2.inOut' }, `-=${dur * 0.3}`)
    .to('#heroSub',     { opacity: 1, y: 0, duration: dur * 0.5 }, `-=${dur * 0.2}`)
    .to('#heroCta',     { opacity: 1, scale: 1, duration: dur * 0.4 }, `-=${dur * 0.2}`)
    .to('#heroScroll',  { opacity: 1, duration: dur * 0.4 }, `-=${dur * 0.1}`);
}

/* GSAP scroll animations (replaces IntersectionObserver initFadeIn) */
function initScrollAnimations() {
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;
  gsap.registerPlugin(ScrollTrigger);

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) {
    document.querySelectorAll('.fade-in').forEach(el => el.classList.add('visible'));
    return;
  }

  gsap.utils.toArray('.section-heading').forEach(el => {
    gsap.from(el, {
      y: 40, opacity: 0, duration: 0.7, ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 80%', once: true }
    });
  });

  gsap.utils.toArray('.fade-in').forEach(el => {
    gsap.from(el, {
      y: 30, opacity: 0, duration: 0.6, ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 75%', once: true }
    });
  });

  gsap.utils.toArray('.bento-card').forEach((card, i) => {
    gsap.from(card, {
      scale: 0.96, opacity: 0, duration: 0.5, ease: 'power2.out',
      delay: i * 0.07,
      scrollTrigger: { trigger: card, start: 'top 80%', once: true }
    });
  });

  gsap.utils.toArray('.stat-number').forEach(el => {
    const raw = el.textContent.trim();
    const num = parseFloat(raw.replace(/[^0-9.]/g, ''));
    const suffix = raw.replace(/[0-9.]/g, '');
    if (isNaN(num)) return;
    gsap.from({ val: 0 }, {
      val: num, duration: 1.5, ease: 'power2.out', snap: { val: 1 },
      scrollTrigger: { trigger: el, start: 'top 80%', once: true },
      onUpdate: function () {
        el.textContent = Math.round(this.targets()[0].val) + suffix;
      }
    });
  });
}

/* Projects filter */
function initFilter() {
  const btns  = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('[data-cat]');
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

/* Three.js hero particle system */
function initHeroParticles() {
  const canvas = document.getElementById('heroCanvas');
  if (!canvas || typeof THREE === 'undefined') return;

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(75, canvas.clientWidth / canvas.clientHeight, 0.1, 1000);
  camera.position.z = 5;

  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    renderer.setSize(w, h, false);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  resize();
  window.addEventListener('resize', resize, { passive: true });

  const COUNT = 1200;
  const positions = new Float32Array(COUNT * 3);
  const colors = new Float32Array(COUNT * 3);
  const cyanColor = new THREE.Color('#00e5ff');
  const violetColor = new THREE.Color('#7c3aed');

  for (let i = 0; i < COUNT; i++) {
    positions[i * 3]     = (Math.random() - 0.5) * 10;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 10;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 5;
    const color = Math.random() > 0.3 ? cyanColor : violetColor;
    colors[i * 3]     = color.r;
    colors[i * 3 + 1] = color.g;
    colors[i * 3 + 2] = color.b;
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

  const mat = new THREE.PointsMaterial({
    size: 0.04,
    vertexColors: true,
    transparent: true,
    opacity: 0.8,
    sizeAttenuation: true
  });

  const particles = new THREE.Points(geo, mat);
  scene.add(particles);

  const mouse = { x: 0, y: 0 };
  window.addEventListener('mousemove', e => {
    mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
    mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
  }, { passive: true });

  window.addEventListener('scroll', () => {
    const hero = document.getElementById('hero');
    if (!hero) return;
    const ratio = Math.min(window.scrollY / hero.offsetHeight, 1);
    mat.opacity = 0.8 * (1 - ratio);
  }, { passive: true });

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let frame;
  function animate() {
    frame = requestAnimationFrame(animate);
    if (!prefersReduced) {
      particles.rotation.y += 0.0003;
      const pos = geo.attributes.position;
      for (let i = 0; i < COUNT; i++) {
        pos.array[i * 3 + 1] += 0.001;
        if (pos.array[i * 3 + 1] > 5) pos.array[i * 3 + 1] = -5;
        const dx = pos.array[i * 3] - mouse.x * 5;
        const dy = pos.array[i * 3 + 1] - mouse.y * 5;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 1.2) {
          pos.array[i * 3]     += (dx / dist) * 0.005;
          pos.array[i * 3 + 1] += (dy / dist) * 0.005;
        }
      }
      pos.needsUpdate = true;
    }
    renderer.render(scene, camera);
  }

  animate();

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) cancelAnimationFrame(frame);
    else animate();
  });
}

function initCursor() {
  const dot = document.getElementById('cursorDot');
  const ring = document.getElementById('cursorRing');
  if (!dot || !ring) return;
  if (window.matchMedia('(hover: none)').matches) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  let mouseX = -200, mouseY = -200;
  let ringX = -200, ringY = -200;

  document.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`;
  }, { passive: true });

  function lerp(a, b, t) { return a + (b - a) * t; }

  let cursorRafId;
  function animateCursor() {
    ringX = lerp(ringX, mouseX, 0.12);
    ringY = lerp(ringY, mouseY, 0.12);
    ring.style.transform = `translate(${ringX}px, ${ringY}px) translate(-50%, -50%)`;
    cursorRafId = requestAnimationFrame(animateCursor);
  }
  animateCursor();
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) cancelAnimationFrame(cursorRafId);
    else animateCursor();
  });

  // Hover states
  document.querySelectorAll('a, button, .btn').forEach(el => {
    el.addEventListener('mouseenter', () => {
      if (!ring.classList.contains('view-mode')) ring.classList.add('hovered');
    });
    el.addEventListener('mouseleave', () => ring.classList.remove('hovered'));
  });

  document.querySelectorAll('.project-card').forEach(el => {
    el.addEventListener('mouseenter', () => {
      ring.classList.remove('hovered');
      ring.classList.add('view-mode');
    });
    el.addEventListener('mouseleave', () => ring.classList.remove('view-mode'));
  });
}

/* ── Page Transitions ── */
function initPageTransitions() {
  if (typeof gsap === 'undefined') return;
  const overlay = document.getElementById('pageTransition');
  if (!overlay) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  document.querySelectorAll('.page-link').forEach(link => {
    link.addEventListener('click', e => {
      const href = link.getAttribute('href');
      if (!href || href.startsWith('#') || href.startsWith('mailto') || prefersReduced) return;
      e.preventDefault();

      gsap.fromTo(overlay,
        { y: '100%', pointerEvents: 'all' },
        {
          y: '0%', duration: 0.4, ease: 'power3.inOut',
          onComplete: () => { window.location.href = href; }
        }
      );
    });
  });

  // On page load, slide overlay out upward
  gsap.set(overlay, { y: '0%', pointerEvents: 'none' });
  gsap.to(overlay, { y: '-100%', duration: 0.4, ease: 'power3.inOut', delay: 0.1 });
}

/* Boot */
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initScrollTop();
  initFilter();
  initForm();
  setFooterYear();
  initDragScroll();
  initCursor();
  if (typeof THREE !== 'undefined') {
    initHeroParticles();
  } else {
    window.addEventListener('load', initHeroParticles);
  }
  if (typeof gsap !== 'undefined') {
    initHeroAnimation();
    initScrollAnimations();
    initPageTransitions();
  } else {
    window.addEventListener('load', initHeroAnimation);
    window.addEventListener('load', initScrollAnimations);
    window.addEventListener('load', initPageTransitions);
  }
});
