# Portfolio Redesign — Plan A: Design System + Home Page + JS Layer

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Fully redesign the home page of Vincent Akajiaku's portfolio into a "Kinetic Agency" aesthetic with Three.js hero, GSAP scroll animations, custom cursor, and cinematic page transitions.

**Architecture:** Single CSS file (`css/style.css`) holds all design tokens and component styles. Single JS file (`js/main.js`) holds all interactivity. CDN libraries loaded in HTML `<head>`. No build step.

**Tech Stack:** Vanilla HTML5, CSS3 custom properties, JavaScript ES6+, Three.js r128 (CDN), GSAP 3 + ScrollTrigger (CDN), Clash Display via Fontshare CDN, Font Awesome 6.5.0 (existing).

**Spec:** `docs/superpowers/specs/2026-05-28-portfolio-redesign-design.md`

---

## Phase 1 — Foundation

### Task 1: Update Design Tokens + Add CDN Dependencies

**Files:**
- Modify: `css/style.css` (`:root` block, lines 1–30)
- Modify: `index.html` (head section)
- Modify: `about.html` (head section)
- Modify: `projects.html` (head section)
- Modify: `services.html` (head section)
- Modify: `contact.html` (head section)

- [ ] **Step 1: Replace the `:root` block in `css/style.css`**

Find the existing `:root { ... }` block and replace it entirely with:

```css
:root {
  --bg:          #07090e;
  --bg-2:        #0c1018;
  --bg-card:     #0f1520;
  --accent:      #00e5ff;
  --accent-2:    #7c3aed;
  --accent-glow: rgba(0, 229, 255, 0.15);
  --violet-glow: rgba(124, 58, 237, 0.12);
  --text:        #e2e8f0;
  --text-dim:    #94a3b8;
  --text-muted:  #4a5568;
  --border:      #1e293b;
  --success:     #00e676;

  --space-1: 0.25rem;
  --space-2: 0.5rem;
  --space-3: 0.75rem;
  --space-4: 1rem;
  --space-6: 1.5rem;
  --space-8: 2rem;
  --space-12: 3rem;
  --space-16: 4rem;
  --space-24: 6rem;
  --space-32: 8rem;
}
```

- [ ] **Step 2: Add CDN links to the `<head>` of all 5 HTML files**

Add these lines after the existing Google Fonts `<link>` tag in each file:

```html
<!-- Clash Display (font CSS — no SRI required for same-origin font CDN) -->
<link rel="preconnect" href="https://api.fontshare.com">
<link href="https://api.fontshare.com/v2/css?f[]=clash-display@600,700&display=swap" rel="stylesheet">

<!-- GSAP + ScrollTrigger (SRI hashes from cdnjs.com — verify at https://cdnjs.com/libraries/gsap) -->
<script
  src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"
  integrity="sha512-7eHRwcbYkK4d9d/6tD9lkU26bBBpCaZS0n7kpMbFa39ViRFMm7Jfy2OKOJxh9Dx3DFqpFHPTRMhT8BL2xYsA=="
  crossorigin="anonymous"
  referrerpolicy="no-referrer"
  defer></script>
<script
  src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js"
  integrity="sha512-onMTRKJBKz8M1TnqqDuGBlowlH0ohba96nAujXW+B4LHbNTxK/0Mm0A+sI5jFVHK2XCcHhT4mEP1/6V9PCJQA=="
  crossorigin="anonymous"
  referrerpolicy="no-referrer"
  defer></script>

<!-- Three.js (SRI hash from cdnjs.com — verify at https://cdnjs.com/libraries/three.js) -->
<script
  src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"
  integrity="sha512-dLxUelApnYxpLt6K2iomGngnHO83iUvZytA3YjDUCjT0HDOHKaan9Qd/8NXJOZ9RAIBZAQFGRb5hMYPpIGM0g=="
  crossorigin="anonymous"
  referrerpolicy="no-referrer"
  defer></script>
```

> **Note:** SRI hashes above are for these exact cdnjs versions. If you change a version number, regenerate the hash at https://www.srihash.org/ or copy it from the cdnjs library page.

- [ ] **Step 3: Add base typography CSS**

After the existing font-face imports in `css/style.css`, add:

```css
/* Display type */
.display { font-family: 'Clash Display', 'Syne', sans-serif; font-weight: 700; }

/* Section label */
.section-label {
  font-family: 'DM Sans', sans-serif;
  font-weight: 600;
  font-size: 11px;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: var(--accent);
}
```

- [ ] **Step 4: Add global polish CSS**

At the bottom of `css/style.css`, before the media queries block, add:

```css
/* ── Global Polish ── */
::-webkit-scrollbar { width: 4px; }
::-webkit-scrollbar-track { background: var(--bg-2); }
::-webkit-scrollbar-thumb { background: var(--accent); border-radius: 2px; }

::selection { background: rgba(0, 229, 255, 0.2); color: var(--text); }

/* Image placeholders */
.img-placeholder {
  background: linear-gradient(135deg, rgba(0,229,255,0.15), rgba(124,58,237,0.15));
  border: 1px solid var(--border);
}
```

- [ ] **Step 5: Verify in browser**

Open `index.html` in a browser. Open DevTools → Network → filter by "Font". Confirm `clash-display` and `gsap.min.js` and `three.min.js` appear in the network requests and load with status 200.

- [ ] **Step 6: Commit**

```bash
git add css/style.css index.html about.html projects.html services.html contact.html
git commit -m "feat: add design tokens, Clash Display, GSAP, Three.js CDN dependencies"
```

---

### Task 2: Navbar Redesign

**Files:**
- Modify: `index.html` (navbar section)
- Modify: `about.html` (navbar section)
- Modify: `projects.html` (navbar section)
- Modify: `services.html` (navbar section)
- Modify: `contact.html` (navbar section)
- Modify: `css/style.css` (navbar CSS block)
- Modify: `js/main.js` (navbar scroll handler)

- [ ] **Step 1: Replace navbar HTML in all 5 files**

Find the existing `<nav>` block in each file and replace with:

```html
<nav class="navbar" id="navbar">
  <div class="nav-container">
    <a href="index.html" class="nav-logo">
      Vincent Akajiaku<span class="nav-logo-dot">.</span>
    </a>
    <div class="nav-links" id="navLinks">
      <a href="index.html" class="nav-link">Home</a>
      <a href="about.html" class="nav-link">About</a>
      <a href="projects.html" class="nav-link">Projects</a>
      <a href="services.html" class="nav-link">Services</a>
      <a href="contact.html" class="nav-link">Contact</a>
    </div>
    <div class="nav-right">
      <span class="available-badge">
        <span class="available-dot"></span>
        Available for work
      </span>
      <button class="nav-toggle" id="navToggle" aria-label="Toggle navigation">
        <span class="hamburger-line"></span>
        <span class="hamburger-line"></span>
        <span class="hamburger-line"></span>
      </button>
    </div>
  </div>
</nav>
```

- [ ] **Step 2: Replace navbar CSS block in `css/style.css`**

Find the existing navbar CSS section and replace entirely with:

```css
/* ── Navbar ── */
.navbar {
  position: fixed;
  top: 0; left: 0; right: 0;
  z-index: 1000;
  padding: var(--space-4) 0;
  transition: background 0.3s, border-color 0.3s, backdrop-filter 0.3s;
  border-bottom: 1px solid transparent;
}

.navbar.scrolled {
  background: rgba(7, 9, 14, 0.85);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-bottom-color: var(--border);
}

.nav-container {
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 var(--space-12);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-8);
}

.nav-logo {
  font-family: 'Syne', sans-serif;
  font-weight: 800;
  font-size: 1.1rem;
  color: var(--text);
  text-decoration: none;
  white-space: nowrap;
}

.nav-logo-dot { color: var(--accent); }

.nav-links {
  display: flex;
  align-items: center;
  gap: var(--space-8);
}

.nav-link {
  font-family: 'DM Sans', sans-serif;
  font-weight: 500;
  font-size: 0.9rem;
  color: var(--text-dim);
  text-decoration: none;
  position: relative;
  transition: color 0.2s;
}

.nav-link::after {
  content: '';
  position: absolute;
  bottom: -2px; left: 0;
  width: 0; height: 1px;
  background: var(--accent);
  transition: width 0.2s ease;
}

.nav-link:hover { color: var(--text); }
.nav-link:hover::after,
.nav-link.active::after { width: 100%; }
.nav-link.active { color: var(--text); }

.nav-right {
  display: flex;
  align-items: center;
  gap: var(--space-6);
}

.available-badge {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  font-family: 'DM Sans', sans-serif;
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--success);
  white-space: nowrap;
}

.available-dot {
  width: 7px; height: 7px;
  border-radius: 50%;
  background: var(--success);
  animation: pulse-dot 2s infinite;
}

@keyframes pulse-dot {
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.5; transform: scale(0.8); }
}

.nav-toggle {
  display: none;
  flex-direction: column;
  justify-content: center;
  gap: 5px;
  width: 32px; height: 32px;
  background: none;
  border: none;
  cursor: pointer;
  padding: 4px;
}

.hamburger-line {
  display: block;
  width: 100%; height: 1.5px;
  background: var(--text);
  border-radius: 1px;
  transition: transform 0.3s, opacity 0.3s;
}

/* Mobile nav overlay */
.nav-overlay {
  position: fixed;
  inset: 0;
  background: var(--bg-2);
  z-index: 999;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--space-8);
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.3s;
}

.nav-overlay.open {
  opacity: 1;
  pointer-events: all;
}

.nav-overlay .nav-link {
  font-family: 'Syne', sans-serif;
  font-weight: 800;
  font-size: 2rem;
  color: var(--text);
}
```

- [ ] **Step 3: Update navbar JS in `js/main.js`**

Find the existing mobile nav / scroll handler code and replace with:

```javascript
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
    overlay.appendChild(cloned);
    document.body.appendChild(overlay);
  }

  navToggle.addEventListener('click', () => {
    const isOpen = overlay.classList.toggle('open');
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

  overlay.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      overlay.classList.remove('open');
      document.body.style.overflow = '';
    });
  });
}
```

Then in the `DOMContentLoaded` handler, replace the existing navbar init call with `initNavbar();`.

- [ ] **Step 4: Add mobile nav CSS to `css/style.css` media query block**

Inside the `@media (max-width: 768px)` block add:

```css
.nav-links { display: none; }
.nav-toggle { display: flex; }
.available-badge { display: none; }
.nav-container { padding: 0 var(--space-6); }
```

- [ ] **Step 5: Verify**

Open `index.html`. Check:
- "Vincent Akajiaku." logo appears with cyan dot
- "Available for work" green badge visible on desktop
- Scroll down 100px → navbar gets blur background
- Resize to mobile → hamburger appears, clicking opens full-screen overlay, X animation works

- [ ] **Step 6: Commit**

```bash
git add css/style.css js/main.js index.html about.html projects.html services.html contact.html
git commit -m "feat: redesign navbar with blur scroll, available badge, mobile overlay"
```

---

## Phase 2 — Home Page Static Structure

### Task 3: Hero Section Markup + CSS

**Files:**
- Modify: `index.html` (hero section)
- Modify: `css/style.css` (hero CSS)

- [ ] **Step 1: Replace hero HTML in `index.html`**

Find the existing hero section and replace entirely with:

```html
<section class="hero" id="hero">
  <div class="hero-inner">
    <div class="hero-content">
      <div class="hero-label section-label">
        <span class="available-dot"></span>
        Available for work
      </div>
      <h1 class="hero-name display">
        <span class="hero-name-line" id="heroLine1">Vincent</span>
        <span class="hero-name-line" id="heroLine2">Akajiaku<span class="hero-dot">.</span></span>
      </h1>
      <div class="hero-rule" id="heroRule"></div>
      <p class="hero-sub" id="heroSub">
        Web Developer &amp; Digital Growth Strategist
      </p>
      <div class="hero-cta" id="heroCta">
        <a href="contact.html" class="btn btn-primary page-link">Get In Touch →</a>
        <a href="projects.html" class="btn btn-outline page-link">View Projects</a>
      </div>
    </div>
    <div class="hero-visual">
      <canvas id="heroCanvas"></canvas>
    </div>
  </div>
  <div class="hero-scroll-indicator" id="heroScroll">
    <span class="scroll-line"></span>
    <span class="scroll-label">scroll</span>
  </div>
</section>
```

- [ ] **Step 2: Add hero CSS to `css/style.css`**

Find the existing hero CSS and replace with:

```css
/* ── Hero ── */
.hero {
  position: relative;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  overflow: hidden;
  padding-top: 80px;
}

.hero-inner {
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 var(--space-12);
  display: grid;
  grid-template-columns: 55fr 45fr;
  align-items: center;
  gap: var(--space-16);
  min-height: calc(100vh - 80px);
}

.hero-content {
  display: flex;
  flex-direction: column;
  gap: var(--space-6);
}

.hero-label {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  margin-bottom: var(--space-2);
}

.hero-name {
  font-family: 'Clash Display', 'Syne', sans-serif;
  font-weight: 700;
  font-size: clamp(3.5rem, 7vw, 7rem);
  line-height: 1.0;
  color: var(--text);
  margin: 0;
}

.hero-name-line { display: block; }

.hero-dot { color: var(--accent); }

.hero-rule {
  width: 60px;
  height: 2px;
  background: var(--accent);
  transform-origin: left;
  transform: scaleX(0);
  margin: var(--space-2) 0;
}

.hero-sub {
  font-family: 'DM Sans', sans-serif;
  font-weight: 400;
  font-size: clamp(1rem, 1.5vw, 1.25rem);
  color: var(--text-dim);
  margin: 0;
  opacity: 0;
}

.hero-cta {
  display: flex;
  align-items: center;
  gap: var(--space-4);
  margin-top: var(--space-4);
  opacity: 0;
}

.hero-visual {
  position: relative;
  height: 500px;
  display: flex;
  align-items: center;
  justify-content: center;
}

#heroCanvas {
  width: 100%;
  height: 100%;
  display: block;
}

.hero-scroll-indicator {
  position: absolute;
  bottom: var(--space-8);
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-2);
  opacity: 0;
}

.scroll-line {
  width: 1px;
  height: 40px;
  background: linear-gradient(to bottom, var(--accent), transparent);
  animation: scrollBounce 2s ease-in-out infinite;
}

.scroll-label {
  font-family: 'DM Sans', sans-serif;
  font-size: 10px;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--text-muted);
}

@keyframes scrollBounce {
  0%, 100% { transform: scaleY(1); opacity: 1; }
  50% { transform: scaleY(0.6); opacity: 0.4; }
}

/* Hero mobile */
@media (max-width: 768px) {
  .hero-inner {
    grid-template-columns: 1fr;
    padding: var(--space-8) var(--space-6);
    gap: var(--space-8);
    align-items: flex-start;
    padding-top: var(--space-16);
  }
  .hero-visual {
    height: 280px;
    order: -1;
  }
  #heroCanvas { opacity: 0.4; }
  .hero-name { font-size: clamp(2.5rem, 12vw, 4rem); }
}
```

- [ ] **Step 3: Verify**

Open `index.html`. Check:
- Two-column hero layout visible on desktop
- "Vincent / Akajiaku." in large bold type with cyan dot
- Cyan underline rule visible (it's `scaleX(0)` — it won't show yet, animation comes in Task 9)
- Canvas area is a blank rectangle (Three.js comes in Task 5)
- Layout collapses to single column on mobile

- [ ] **Step 4: Commit**

```bash
git add index.html css/style.css
git commit -m "feat: hero section markup and CSS layout"
```

---

### Task 4: Trust Strip Restyle

**Files:**
- Modify: `css/style.css` (trust strip CSS)

- [ ] **Step 1: Update trust strip CSS**

Find the existing trust strip CSS and replace with:

```css
/* ── Trust Strip ── */
.trust-strip {
  width: 100%;
  overflow: hidden;
  padding: var(--space-6) 0;
  border-top: 1px solid var(--border);
  border-bottom: 1px solid var(--border);
  background: var(--bg-2);
  margin: var(--space-16) 0;
}

.trust-track {
  display: flex;
  width: max-content;
  animation: marquee 28s linear infinite;
}

.trust-track-inner {
  display: flex;
  align-items: center;
  gap: var(--space-16);
  padding-right: var(--space-16);
  white-space: nowrap;
}

.trust-item {
  font-family: 'Syne', sans-serif;
  font-weight: 800;
  font-size: 0.75rem;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--text-muted);
  transition: color 0.3s;
}

.trust-item:hover { color: var(--accent); }

.trust-dot {
  width: 4px; height: 4px;
  border-radius: 50%;
  background: var(--accent);
  opacity: 0.4;
  flex-shrink: 0;
}

@keyframes marquee {
  from { transform: translateX(0); }
  to   { transform: translateX(-50%); }
}

@media (prefers-reduced-motion: reduce) {
  .trust-track { animation: none; }
}
```

- [ ] **Step 2: Verify trust strip HTML structure**

In `index.html`, check that the trust strip has this structure (update if different):

```html
<div class="trust-strip">
  <div class="trust-track">
    <div class="trust-track-inner">
      <span class="trust-item">Web Development</span>
      <span class="trust-dot"></span>
      <span class="trust-item">WordPress</span>
      <span class="trust-dot"></span>
      <span class="trust-item">Web Apps</span>
      <span class="trust-dot"></span>
      <span class="trust-item">Copywriting</span>
      <span class="trust-dot"></span>
      <span class="trust-item">Slide Decks</span>
      <span class="trust-dot"></span>
      <span class="trust-item">Automation</span>
      <span class="trust-dot"></span>
      <span class="trust-item">Chatbots</span>
      <span class="trust-dot"></span>
      <span class="trust-item">LinkedIn Optimization</span>
      <span class="trust-dot"></span>
    </div>
    <div class="trust-track-inner" aria-hidden="true">
      <span class="trust-item">Web Development</span>
      <span class="trust-dot"></span>
      <span class="trust-item">WordPress</span>
      <span class="trust-dot"></span>
      <span class="trust-item">Web Apps</span>
      <span class="trust-dot"></span>
      <span class="trust-item">Copywriting</span>
      <span class="trust-dot"></span>
      <span class="trust-item">Slide Decks</span>
      <span class="trust-dot"></span>
      <span class="trust-item">Automation</span>
      <span class="trust-dot"></span>
      <span class="trust-item">Chatbots</span>
      <span class="trust-dot"></span>
      <span class="trust-item">LinkedIn Optimization</span>
      <span class="trust-dot"></span>
    </div>
  </div>
</div>
```

- [ ] **Step 3: Verify**

Open `index.html`. Check: trust strip scrolls smoothly left in a loop. Items are subtle muted text. Hovering an item brightens it to cyan.

- [ ] **Step 4: Commit**

```bash
git add css/style.css index.html
git commit -m "feat: restyle trust strip marquee with new design tokens"
```

---

### Task 5: About Preview Section (Home)

**Files:**
- Modify: `index.html` (about preview section)
- Modify: `css/style.css` (about preview CSS)

- [ ] **Step 1: Replace about preview HTML in `index.html`**

Find the existing about preview section and replace with:

```html
<section class="about-preview section" id="about-preview">
  <div class="container">
    <span class="section-label fade-in">About</span>
    <div class="about-preview-grid">
      <div class="about-preview-stats fade-in">
        <div class="stat-block">
          <span class="stat-number display">2+</span>
          <span class="stat-label">Years Experience</span>
        </div>
        <div class="stat-block">
          <span class="stat-number display">20+</span>
          <span class="stat-label">Projects Delivered</span>
        </div>
        <div class="stat-block">
          <span class="stat-number display">8</span>
          <span class="stat-label">Services Offered</span>
        </div>
        <div class="stat-block">
          <span class="stat-number display">100%</span>
          <span class="stat-label">Client Satisfaction</span>
        </div>
      </div>
      <div class="about-preview-right fade-in">
        <h2 class="about-preview-heading">
          Developer. Strategist.<br>
          <span class="text-accent">Problem Solver.</span>
        </h2>
        <p class="about-preview-body">
          I build websites and digital systems that don't just look great — they
          drive measurable results. From custom web development to growth strategy,
          I help businesses create a compelling online presence.
        </p>
        <a href="about.html" class="btn btn-outline page-link">Learn More →</a>
        <div class="about-preview-video">
          <video autoplay loop muted playsinline poster="">
            <!-- src to be added when video file is available -->
          </video>
          <div class="video-placeholder img-placeholder"></div>
        </div>
      </div>
    </div>
  </div>
</section>
```

- [ ] **Step 2: Add about preview CSS**

```css
/* ── About Preview ── */
.about-preview-grid {
  display: grid;
  grid-template-columns: 3fr 2fr;
  gap: var(--space-16);
  align-items: start;
  margin-top: var(--space-8);
}

.about-preview-stats {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-8);
}

.stat-block {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  padding: var(--space-8);
  border: 1px solid var(--border);
  border-radius: 12px;
  background: linear-gradient(135deg, var(--bg-card), rgba(0,229,255,0.03));
  transition: border-color 0.3s, transform 0.3s;
}

.stat-block:hover {
  border-color: var(--accent);
  transform: translateY(-4px);
}

.stat-number {
  font-family: 'Clash Display', 'Syne', sans-serif;
  font-weight: 700;
  font-size: clamp(2.5rem, 4vw, 3.5rem);
  color: var(--accent);
  line-height: 1;
}

.stat-label {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.8rem;
  color: var(--text-dim);
  letter-spacing: 0.05em;
}

.about-preview-right {
  display: flex;
  flex-direction: column;
  gap: var(--space-6);
}

.about-preview-heading {
  font-family: 'Syne', sans-serif;
  font-weight: 800;
  font-size: clamp(1.5rem, 2.5vw, 2.2rem);
  color: var(--text);
  line-height: 1.2;
}

.text-accent { color: var(--accent); }

.about-preview-body {
  font-family: 'DM Sans', sans-serif;
  font-size: 1rem;
  color: var(--text-dim);
  line-height: 1.7;
}

.about-preview-video {
  position: relative;
  width: 100%;
  height: 200px;
  border-radius: 12px;
  overflow: hidden;
  margin-top: var(--space-4);
}

.about-preview-video video {
  width: 100%; height: 100%;
  object-fit: cover;
  display: block;
}

.video-placeholder {
  position: absolute;
  inset: 0;
  z-index: 1;
}

.about-preview-video:has(video[src]:not([src=""])) .video-placeholder {
  display: none;
}

@media (max-width: 1024px) {
  .about-preview-grid { grid-template-columns: 1fr; }
}

@media (max-width: 768px) {
  .about-preview-stats { grid-template-columns: 1fr 1fr; }
}
```

- [ ] **Step 3: Verify**

Open `index.html`. Check:
- 4 stat blocks visible in a 2×2 grid on the left
- "Developer. Strategist. Problem Solver." heading on the right
- Gradient placeholder visible where video will go
- Hover on stat cards lifts them and glows cyan border

- [ ] **Step 4: Commit**

```bash
git add index.html css/style.css
git commit -m "feat: about preview section with stats grid and video placeholder"
```

---

### Task 6: Services Bento Grid (Home)

**Files:**
- Modify: `index.html` (services preview section)
- Modify: `css/style.css` (services bento CSS)

- [ ] **Step 1: Replace services preview HTML in `index.html`**

```html
<section class="services-preview section" id="services-preview">
  <div class="container">
    <span class="section-label fade-in">What I Do</span>
    <h2 class="section-heading fade-in">Services</h2>
    <div class="bento-grid fade-in">
      <div class="bento-card bento-wide">
        <div class="bento-icon"><i class="fa-solid fa-code"></i></div>
        <h3 class="bento-title">Custom Website Development</h3>
        <p class="bento-desc">Fast, responsive, hand-crafted websites built to convert.</p>
        <span class="bento-arrow">→</span>
      </div>
      <div class="bento-card bento-tall">
        <div class="bento-icon"><i class="fa-brands fa-wordpress"></i></div>
        <h3 class="bento-title">WordPress Development</h3>
        <p class="bento-desc">Custom themes and plugins, fully managed.</p>
        <span class="bento-arrow">→</span>
      </div>
      <div class="bento-card bento-wide">
        <div class="bento-icon"><i class="fa-solid fa-puzzle-piece"></i></div>
        <h3 class="bento-title">Web App Development</h3>
        <p class="bento-desc">Third-party integrations, automation, and full-stack web apps.</p>
        <span class="bento-arrow">→</span>
      </div>
      <div class="bento-card">
        <div class="bento-icon"><i class="fa-solid fa-pen-nib"></i></div>
        <h3 class="bento-title">Website Copywriting</h3>
        <span class="bento-arrow">→</span>
      </div>
      <div class="bento-card">
        <div class="bento-icon"><i class="fa-solid fa-robot"></i></div>
        <h3 class="bento-title">Chatbot Setup</h3>
        <span class="bento-arrow">→</span>
      </div>
      <div class="bento-card">
        <div class="bento-icon"><i class="fa-solid fa-gears"></i></div>
        <h3 class="bento-title">Workflow Automation</h3>
        <span class="bento-arrow">→</span>
      </div>
    </div>
    <div class="services-cta fade-in">
      <a href="services.html" class="btn btn-outline page-link">All Services →</a>
    </div>
  </div>
</section>
```

- [ ] **Step 2: Add bento grid CSS**

```css
/* ── Bento Grid ── */
.bento-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-template-rows: auto auto;
  gap: var(--space-4);
  margin-top: var(--space-8);
}

.bento-card {
  position: relative;
  padding: var(--space-8);
  border: 1px solid var(--border);
  border-radius: 16px;
  background: linear-gradient(135deg, var(--bg-card), rgba(0,229,255,0.02));
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
  transition: border-color 0.3s, transform 0.3s, box-shadow 0.3s;
  overflow: hidden;
}

.bento-card:hover {
  border-color: var(--accent);
  transform: translateY(-4px);
  box-shadow: 0 8px 32px rgba(0, 229, 255, 0.08);
}

.bento-card:hover .bento-icon {
  background: var(--accent-glow);
  color: var(--accent);
}

.bento-wide { grid-column: span 2; }
.bento-tall { grid-row: span 2; }

.bento-icon {
  width: 44px; height: 44px;
  border-radius: 10px;
  border: 1px solid var(--border);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.1rem;
  color: var(--text-dim);
  transition: background 0.3s, color 0.3s, border-color 0.3s;
}

.bento-title {
  font-family: 'Syne', sans-serif;
  font-weight: 800;
  font-size: 1rem;
  color: var(--text);
}

.bento-desc {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.875rem;
  color: var(--text-dim);
  line-height: 1.6;
  flex: 1;
}

.bento-arrow {
  font-size: 1rem;
  color: var(--text-muted);
  align-self: flex-end;
  transition: color 0.2s, transform 0.2s;
}

.bento-card:hover .bento-arrow {
  color: var(--accent);
  transform: translateX(4px);
}

.services-cta {
  margin-top: var(--space-8);
  text-align: center;
}

@media (max-width: 1024px) {
  .bento-grid { grid-template-columns: repeat(2, 1fr); }
  .bento-wide { grid-column: span 2; }
  .bento-tall { grid-row: span 1; }
}

@media (max-width: 768px) {
  .bento-grid { grid-template-columns: 1fr; }
  .bento-wide { grid-column: span 1; }
}
```

- [ ] **Step 3: Verify**

Open `index.html`. Check:
- 6 bento cards in asymmetric grid — two wide cards spanning 2 columns
- Hover: card lifts, icon glows cyan, arrow moves right
- Responsive: 2-col on tablet, 1-col on mobile

- [ ] **Step 4: Commit**

```bash
git add index.html css/style.css
git commit -m "feat: services bento grid with hover states"
```

---

### Task 7: Projects Horizontal Scroll (Home)

**Files:**
- Modify: `index.html` (projects preview section)
- Modify: `css/style.css` (horizontal scroll CSS)

- [ ] **Step 1: Replace projects preview HTML in `index.html`**

```html
<section class="projects-preview section" id="projects-preview">
  <div class="container">
    <span class="section-label fade-in">Work</span>
    <div class="projects-preview-header fade-in">
      <h2 class="section-heading">Featured Projects</h2>
      <a href="projects.html" class="btn btn-ghost page-link">All Projects →</a>
    </div>
  </div>
  <div class="projects-scroll-container" id="projectsScroll">
    <div class="projects-scroll-track">
      <article class="project-card fade-in">
        <div class="project-card-image img-placeholder"></div>
        <div class="project-card-body">
          <span class="project-cat section-label">Web Development</span>
          <h3 class="project-title">Project One</h3>
          <p class="project-desc">A brief description of this project and what was achieved.</p>
          <div class="project-card-links">
            <a href="#" class="btn btn-sm btn-primary">Live Demo</a>
            <a href="#" class="btn btn-sm btn-ghost">GitHub</a>
          </div>
        </div>
        <div class="project-hover-label">VIEW</div>
      </article>
      <article class="project-card fade-in">
        <div class="project-card-image img-placeholder"></div>
        <div class="project-card-body">
          <span class="project-cat section-label">WordPress</span>
          <h3 class="project-title">Project Two</h3>
          <p class="project-desc">A brief description of this project and what was achieved.</p>
          <div class="project-card-links">
            <a href="#" class="btn btn-sm btn-primary">Live Demo</a>
            <a href="#" class="btn btn-sm btn-ghost">GitHub</a>
          </div>
        </div>
        <div class="project-hover-label">VIEW</div>
      </article>
      <article class="project-card fade-in">
        <div class="project-card-image img-placeholder"></div>
        <div class="project-card-body">
          <span class="project-cat section-label">Web App</span>
          <h3 class="project-title">Project Three</h3>
          <p class="project-desc">A brief description of this project and what was achieved.</p>
          <div class="project-card-links">
            <a href="#" class="btn btn-sm btn-primary">Live Demo</a>
            <a href="#" class="btn btn-sm btn-ghost">GitHub</a>
          </div>
        </div>
        <div class="project-hover-label">VIEW</div>
      </article>
    </div>
  </div>
</section>
```

- [ ] **Step 2: Add horizontal scroll CSS**

```css
/* ── Projects Horizontal Scroll ── */
.projects-preview-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: var(--space-8);
}

.projects-scroll-container {
  width: 100%;
  overflow-x: auto;
  padding: var(--space-4) var(--space-12) var(--space-8);
  scrollbar-width: none;
  -ms-overflow-style: none;
  cursor: grab;
}

.projects-scroll-container::-webkit-scrollbar { display: none; }
.projects-scroll-container:active { cursor: grabbing; }

.projects-scroll-track {
  display: flex;
  gap: var(--space-6);
  width: max-content;
}

.project-card {
  position: relative;
  width: 380px;
  flex-shrink: 0;
  border: 1px solid var(--border);
  border-radius: 16px;
  background: var(--bg-card);
  overflow: hidden;
  transition: transform 0.3s, border-color 0.3s, box-shadow 0.3s;
}

.project-card:hover {
  transform: translateY(-6px);
  border-color: var(--accent);
  box-shadow: 0 12px 40px rgba(0, 229, 255, 0.1);
}

.project-card-image {
  width: 100%;
  height: 220px;
  transition: transform 0.4s;
}

.project-card:hover .project-card-image {
  transform: scale(1.04);
}

.project-card-body {
  padding: var(--space-6);
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.project-title {
  font-family: 'Syne', sans-serif;
  font-weight: 800;
  font-size: 1.1rem;
  color: var(--text);
}

.project-desc {
  font-family: 'DM Sans', sans-serif;
  font-size: 0.875rem;
  color: var(--text-dim);
  line-height: 1.6;
}

.project-card-links {
  display: flex;
  gap: var(--space-3);
  margin-top: var(--space-2);
}

.project-hover-label {
  position: absolute;
  top: var(--space-4);
  right: var(--space-4);
  background: var(--accent);
  color: var(--bg);
  font-family: 'DM Sans', sans-serif;
  font-weight: 600;
  font-size: 0.7rem;
  letter-spacing: 0.1em;
  padding: 4px 10px;
  border-radius: 20px;
  opacity: 0;
  transform: translateY(4px);
  transition: opacity 0.2s, transform 0.2s;
}

.project-card:hover .project-hover-label {
  opacity: 1;
  transform: translateY(0);
}

.btn-ghost {
  background: none;
  border: none;
  color: var(--text-dim);
  font-family: 'DM Sans', sans-serif;
  font-size: 0.875rem;
  cursor: pointer;
  padding: 0;
  transition: color 0.2s;
}

.btn-ghost:hover { color: var(--accent); }

.btn-sm {
  font-size: 0.8rem;
  padding: 6px 14px;
}

@media (max-width: 768px) {
  .projects-scroll-container {
    padding: var(--space-4) var(--space-6) var(--space-8);
  }
  .project-card { width: 300px; }
}
```

- [ ] **Step 3: Add drag-to-scroll JS in `js/main.js`**

Add this function and call it in `DOMContentLoaded`:

```javascript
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
```

- [ ] **Step 4: Verify**

Open `index.html`. Check:
- 3 project cards visible in a horizontal strip
- Mouse drag scrolls the strip left/right on desktop
- Cards lift and show "VIEW" badge on hover
- Mobile: touch-scroll works natively

- [ ] **Step 5: Commit**

```bash
git add index.html css/style.css js/main.js
git commit -m "feat: projects horizontal scroll strip with drag interaction"
```

---

### Task 8: Skills Section + CTA (Home)

**Files:**
- Modify: `index.html` (skills and CTA sections)
- Modify: `css/style.css` (skills and CTA CSS)

- [ ] **Step 1: Replace skills section HTML**

```html
<section class="skills-section section" id="skills">
  <div class="container">
    <span class="section-label fade-in">Toolkit</span>
    <h2 class="section-heading fade-in">Skills &amp; Technologies</h2>
    <div class="skills-grid fade-in">
      <div class="skills-group">
        <span class="skills-group-label">Frontend</span>
        <div class="skills-icons">
          <div class="skill-chip"><i class="fa-brands fa-html5"></i> HTML5</div>
          <div class="skill-chip"><i class="fa-brands fa-css3-alt"></i> CSS3</div>
          <div class="skill-chip"><i class="fa-brands fa-js"></i> JavaScript</div>
          <div class="skill-chip"><i class="fa-brands fa-react"></i> React</div>
        </div>
      </div>
      <div class="skills-group">
        <span class="skills-group-label">Backend &amp; CMS</span>
        <div class="skills-icons">
          <div class="skill-chip"><i class="fa-brands fa-node-js"></i> Node.js</div>
          <div class="skill-chip"><i class="fa-brands fa-wordpress"></i> WordPress</div>
          <div class="skill-chip"><i class="fa-solid fa-database"></i> SQL</div>
        </div>
      </div>
      <div class="skills-group">
        <span class="skills-group-label">Tools &amp; Strategy</span>
        <div class="skills-icons">
          <div class="skill-chip"><i class="fa-brands fa-figma"></i> Figma</div>
          <div class="skill-chip"><i class="fa-brands fa-git-alt"></i> Git</div>
          <div class="skill-chip"><i class="fa-solid fa-chart-line"></i> Growth Strategy</div>
          <div class="skill-chip"><i class="fa-solid fa-gears"></i> Automation</div>
        </div>
      </div>
    </div>
  </div>
</section>
```

- [ ] **Step 2: Replace CTA section HTML**

```html
<section class="cta-section" id="cta">
  <div class="container">
    <div class="cta-inner fade-in">
      <span class="section-label">Let's Build Together</span>
      <h2 class="cta-heading display">
        Ready to start your<br>
        <span class="text-accent">next project?</span>
      </h2>
      <p class="cta-body">
        Whether you need a new website, a web app, or a full digital strategy —
        I'm available and ready to help.
      </p>
      <div class="cta-buttons">
        <a href="contact.html" class="btn btn-primary page-link">Start a Project →</a>
        <a href="services.html" class="btn btn-outline page-link">View Services</a>
      </div>
    </div>
  </div>
</section>
```

- [ ] **Step 3: Add skills + CTA CSS**

```css
/* ── Skills ── */
.skills-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--space-8);
  margin-top: var(--space-8);
}

.skills-group {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}

.skills-group-label {
  font-family: 'DM Sans', sans-serif;
  font-weight: 600;
  font-size: 11px;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: var(--text-muted);
}

.skills-icons {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-3);
}

.skill-chip {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  padding: var(--space-2) var(--space-4);
  border: 1px solid var(--border);
  border-radius: 20px;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.8rem;
  color: var(--text-dim);
  background: var(--bg-card);
  transition: border-color 0.2s, color 0.2s;
  cursor: default;
}

.skill-chip:hover {
  border-color: var(--accent);
  color: var(--text);
}

/* ── CTA Section ── */
.cta-section {
  padding: var(--space-32) 0;
  background: linear-gradient(135deg, var(--bg-2), rgba(124,58,237,0.05));
  border-top: 1px solid var(--border);
  border-bottom: 1px solid var(--border);
}

.cta-inner {
  max-width: 700px;
  display: flex;
  flex-direction: column;
  gap: var(--space-6);
}

.cta-heading {
  font-family: 'Clash Display', 'Syne', sans-serif;
  font-weight: 700;
  font-size: clamp(2rem, 4vw, 3.5rem);
  color: var(--text);
  line-height: 1.1;
}

.cta-body {
  font-family: 'DM Sans', sans-serif;
  font-size: 1.1rem;
  color: var(--text-dim);
  line-height: 1.7;
}

.cta-buttons {
  display: flex;
  gap: var(--space-4);
  flex-wrap: wrap;
}

@media (max-width: 1024px) {
  .skills-grid { grid-template-columns: 1fr 1fr; }
}

@media (max-width: 768px) {
  .skills-grid { grid-template-columns: 1fr; }
  .cta-heading { font-size: 2rem; }
}
```

- [ ] **Step 4: Update shared button CSS**

Find the existing `.btn` rules in `css/style.css` and update/replace:

```css
/* ── Buttons ── */
.btn {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  padding: 12px 28px;
  border-radius: 8px;
  font-family: 'DM Sans', sans-serif;
  font-weight: 600;
  font-size: 0.9rem;
  text-decoration: none;
  border: none;
  cursor: pointer;
  transition: transform 0.2s, box-shadow 0.2s, background 0.2s, color 0.2s;
}

.btn:hover { transform: translateY(-2px); }

.btn-primary {
  background: var(--accent);
  color: var(--bg);
}

.btn-primary:hover {
  box-shadow: 0 0 24px rgba(0, 229, 255, 0.35);
}

.btn-outline {
  background: transparent;
  color: var(--text);
  border: 1px solid var(--border);
  position: relative;
  overflow: hidden;
}

.btn-outline::after {
  content: '';
  position: absolute;
  inset: 0;
  border: 1px solid var(--accent-2);
  border-radius: 8px;
  opacity: 0;
  transition: opacity 0.3s;
}

.btn-outline:hover::after { opacity: 1; }
.btn-outline:hover { border-color: transparent; }
```

- [ ] **Step 5: Verify**

Open `index.html`. Check:
- 3 skill groups in a grid with labelled chips
- CTA section has a violet-tinted gradient background
- "Ready to start your next project?" headline in Clash Display
- Both buttons styled correctly with hover effects

- [ ] **Step 6: Commit**

```bash
git add index.html css/style.css
git commit -m "feat: skills icon grid and CTA section on home page"
```

---

## Phase 3 — JavaScript Layer

### Task 9: Three.js Particle System

**Files:**
- Modify: `js/main.js`

- [ ] **Step 1: Add Three.js initialisation function to `js/main.js`**

Add this function (call it in `DOMContentLoaded` after Three.js CDN has loaded):

```javascript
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

  // Particle geometry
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

  // Mouse repel
  const mouse = { x: 0, y: 0 };
  window.addEventListener('mousemove', e => {
    mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
    mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
  }, { passive: true });

  // Scroll fade
  let heroOpacity = 1;
  window.addEventListener('scroll', () => {
    const hero = document.getElementById('hero');
    if (!hero) return;
    const ratio = Math.min(window.scrollY / hero.offsetHeight, 1);
    heroOpacity = 1 - ratio;
    mat.opacity = 0.8 * heroOpacity;
  }, { passive: true });

  // prefers-reduced-motion
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let frame;
  function animate() {
    frame = requestAnimationFrame(animate);
    if (!prefersReduced) {
      particles.rotation.y += 0.0003;
      const pos = geo.attributes.position;
      for (let i = 0; i < COUNT; i++) {
        pos.array[i * 3 + 1] += 0.001; // drift up
        if (pos.array[i * 3 + 1] > 5) pos.array[i * 3 + 1] = -5;
        // Cursor repel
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

  // Cleanup when navigating away
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) cancelAnimationFrame(frame);
    else animate();
  });
}
```

- [ ] **Step 2: Call `initHeroParticles()` in `DOMContentLoaded`**

Add `initHeroParticles();` inside the `DOMContentLoaded` callback, after other init calls.

Because Three.js is loaded with `defer`, it will be available when `DOMContentLoaded` fires. However, wrap the call safely:

```javascript
if (typeof THREE !== 'undefined') {
  initHeroParticles();
} else {
  window.addEventListener('load', initHeroParticles);
}
```

- [ ] **Step 3: Verify**

Open `index.html`. Check:
- Cyan and violet particles animate in the right column of the hero
- Moving the mouse near the canvas causes particles to subtly repel
- Scrolling down fades the particles out
- No console errors

- [ ] **Step 4: Commit**

```bash
git add js/main.js
git commit -m "feat: Three.js particle system for hero — cursor repel, scroll fade"
```

---

### Task 10: GSAP Hero Entry Animation

**Files:**
- Modify: `js/main.js`

- [ ] **Step 1: Add hero animation function**

Add this function to `js/main.js`:

```javascript
function initHeroAnimation() {
  if (typeof gsap === 'undefined') return;
  if (!document.getElementById('heroLine1')) return;

  // Register ScrollTrigger
  gsap.registerPlugin(ScrollTrigger);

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
```

Set initial CSS states so elements are invisible before GSAP runs. Add to `css/style.css`:

```css
/* Hero initial states (GSAP animates these in) */
#heroLine1, #heroLine2 { will-change: transform, opacity; }
#heroSub { opacity: 0; }
#heroCta { opacity: 0; }
#heroScroll { opacity: 0; }
.hero-rule { transform: scaleX(0); transform-origin: left; }
```

- [ ] **Step 2: Call `initHeroAnimation()` in `DOMContentLoaded`**

```javascript
if (typeof gsap !== 'undefined') {
  initHeroAnimation();
} else {
  window.addEventListener('load', initHeroAnimation);
}
```

- [ ] **Step 3: Verify**

Reload `index.html`. Check:
- "Vincent" slides up and fades in first
- "Akajiaku." follows 0.15s later
- Cyan underline draws left-to-right
- Subtitle fades in, then CTA buttons pop in
- Scroll indicator appears last with a subtle bounce

- [ ] **Step 4: Commit**

```bash
git add js/main.js css/style.css
git commit -m "feat: GSAP hero entry animation with staggered text reveal"
```

---

### Task 11: GSAP Scroll Animations (Global)

**Files:**
- Modify: `js/main.js`

- [ ] **Step 1: Add scroll animation function**

```javascript
function initScrollAnimations() {
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;
  gsap.registerPlugin(ScrollTrigger);

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) {
    document.querySelectorAll('.fade-in').forEach(el => el.classList.add('visible'));
    return;
  }

  // Section headings
  gsap.utils.toArray('.section-heading').forEach(el => {
    gsap.from(el, {
      y: 40, opacity: 0, duration: 0.7, ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 80%', once: true }
    });
  });

  // Fade-in elements (cards, labels, etc.)
  gsap.utils.toArray('.fade-in').forEach(el => {
    gsap.from(el, {
      y: 30, opacity: 0, duration: 0.6, ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 75%', once: true }
    });
  });

  // Bento grid — stagger each card
  gsap.utils.toArray('.bento-card').forEach((card, i) => {
    gsap.from(card, {
      scale: 0.96, opacity: 0, duration: 0.5, ease: 'power2.out',
      delay: i * 0.07,
      scrollTrigger: { trigger: card, start: 'top 80%', once: true }
    });
  });

  // Stat numbers count-up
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
```

- [ ] **Step 2: Call `initScrollAnimations()` in `DOMContentLoaded`**

```javascript
if (typeof gsap !== 'undefined') {
  initScrollAnimations();
} else {
  window.addEventListener('load', initScrollAnimations);
}
```

- [ ] **Step 3: Remove old IntersectionObserver fade-in**

Find and remove the existing `initFadeIn()` function and its call from `DOMContentLoaded` — GSAP ScrollTrigger replaces it.

- [ ] **Step 4: Verify**

Open `index.html` and scroll slowly. Check:
- Section headings slide up as they enter the viewport
- Bento cards scale in with a stagger
- Stat numbers (2+, 20+, 8, 100%) count up from 0 when they scroll into view
- `fade-in` elements appear once — they don't replay on scroll back

- [ ] **Step 5: Commit**

```bash
git add js/main.js
git commit -m "feat: GSAP ScrollTrigger animations — headings, cards, stat counters"
```

---

### Task 12: Custom Cursor

**Files:**
- Modify: `index.html` (cursor element)
- Modify: `css/style.css` (cursor CSS)
- Modify: `js/main.js` (cursor JS)

- [ ] **Step 1: Add cursor HTML to `index.html`**

Add before the closing `</body>` tag:

```html
<div class="cursor-dot" id="cursorDot"></div>
<div class="cursor-ring" id="cursorRing"></div>
```

- [ ] **Step 2: Add cursor CSS**

```css
/* ── Custom Cursor ── */
.cursor-dot,
.cursor-ring {
  position: fixed;
  top: 0; left: 0;
  pointer-events: none;
  z-index: 9999;
  border-radius: 50%;
  transform: translate(-50%, -50%);
  transition: opacity 0.3s;
}

.cursor-dot {
  width: 8px; height: 8px;
  background: var(--accent);
}

.cursor-ring {
  width: 36px; height: 36px;
  border: 1.5px solid var(--accent);
  opacity: 0.5;
  transition: width 0.25s ease, height 0.25s ease, opacity 0.25s, background 0.25s;
}

.cursor-ring.hovered {
  width: 56px; height: 56px;
  opacity: 0.9;
  mix-blend-mode: difference;
  background: rgba(0, 229, 255, 0.1);
}

.cursor-ring.view-mode {
  width: 72px; height: 72px;
  background: var(--accent);
  mix-blend-mode: difference;
}

.cursor-ring.view-mode::after {
  content: 'VIEW';
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: 'DM Sans', sans-serif;
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 0.1em;
  color: var(--bg);
}

@media (hover: none), (pointer: coarse) {
  .cursor-dot, .cursor-ring { display: none; }
}
```

- [ ] **Step 3: Add cursor JS**

```javascript
function initCursor() {
  const dot = document.getElementById('cursorDot');
  const ring = document.getElementById('cursorRing');
  if (!dot || !ring) return;
  if (window.matchMedia('(hover: none)').matches) return;

  let mouseX = 0, mouseY = 0;
  let ringX = 0, ringY = 0;

  document.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`;
  }, { passive: true });

  function lerp(a, b, t) { return a + (b - a) * t; }

  function animateCursor() {
    ringX = lerp(ringX, mouseX, 0.12);
    ringY = lerp(ringY, mouseY, 0.12);
    ring.style.transform = `translate(${ringX}px, ${ringY}px) translate(-50%, -50%)`;
    requestAnimationFrame(animateCursor);
  }
  animateCursor();

  // Hover states
  document.querySelectorAll('a, button, .btn').forEach(el => {
    el.addEventListener('mouseenter', () => ring.classList.add('hovered'));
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
```

Call `initCursor()` in `DOMContentLoaded`.

- [ ] **Step 4: Verify**

Open `index.html` on desktop. Check:
- Small cyan dot follows cursor exactly
- Larger ring follows with a slight lag
- Hovering any link/button expands the ring
- Hovering a project card shows "VIEW" inside the ring
- Mobile (resize to <768px or touch device): cursor elements hidden

- [ ] **Step 5: Commit**

```bash
git add index.html css/style.css js/main.js
git commit -m "feat: custom cursor — lerp ring, hover expand, VIEW mode on project cards"
```

---

### Task 13: Page Transitions (Home → Inner Pages)

**Files:**
- Modify: `index.html` (transition overlay)
- Modify: `css/style.css` (transition CSS)
- Modify: `js/main.js` (transition JS)

- [ ] **Step 1: Add transition overlay HTML to `index.html`**

Add before closing `</body>`:

```html
<div class="page-transition-overlay" id="pageTransition"></div>
```

- [ ] **Step 2: Add transition CSS**

```css
/* ── Page Transitions ── */
.page-transition-overlay {
  position: fixed;
  inset: 0;
  background: var(--accent);
  z-index: 9998;
  transform: translateY(100%);
  pointer-events: none;
}
```

- [ ] **Step 3: Add transition JS**

```javascript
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

      const dur = 0.4;
      // Slide overlay in from bottom
      gsap.fromTo(overlay,
        { y: '100%', pointerEvents: 'all' },
        {
          y: '0%', duration: dur, ease: 'power3.inOut',
          onComplete: () => { window.location.href = href; }
        }
      );
    });
  });

  // On page load, slide overlay out upward
  gsap.set(overlay, { y: '0%', pointerEvents: 'none' });
  gsap.to(overlay, { y: '-100%', duration: 0.4, ease: 'power3.inOut', delay: 0.1 });
}
```

Call `initPageTransitions()` in `DOMContentLoaded`.

- [ ] **Step 4: Mark nav links in `index.html` with `.page-link`**

All `<a>` tags in the navbar and CTA buttons that navigate to other pages should already have `class="page-link"` from Task 2 and Task 8. Verify this is the case. Add `page-link` class to any that are missing.

- [ ] **Step 5: Verify**

Open `index.html`. Check:
- Page loads with cyan overlay sliding out upward (entry animation)
- Click "About" in nav → cyan overlay slides in from bottom → page navigates
- Transition feels snappy (~0.4s total)
- With `prefers-reduced-motion: reduce` set in OS: clicking navigates immediately with no overlay

- [ ] **Step 6: Commit**

```bash
git add index.html css/style.css js/main.js
git commit -m "feat: GSAP page transition overlay — cinematic wipe home to inner pages"
```

---

## Phase 4 — Polish

### Task 14: Global Polish + Scroll-to-Top

**Files:**
- Modify: `css/style.css`
- Modify: `js/main.js`
- Modify: `index.html` (scroll-to-top button)

- [ ] **Step 1: Add section heading base styles to `css/style.css`**

```css
/* ── Section Heading ── */
.section-heading {
  font-family: 'Syne', sans-serif;
  font-weight: 800;
  font-size: clamp(1.8rem, 3vw, 2.8rem);
  color: var(--text);
  line-height: 1.15;
  margin: var(--space-3) 0 0;
}

.section {
  padding: var(--space-24) 0;
}

.container {
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 var(--space-12);
}

@media (max-width: 768px) {
  .section { padding: var(--space-16) 0; }
  .container { padding: 0 var(--space-6); }
}
```

- [ ] **Step 2: Add scroll-to-top button HTML to `index.html`**

Add before closing `</body>`:

```html
<button class="scroll-top" id="scrollTop" aria-label="Scroll to top">↑</button>
```

- [ ] **Step 3: Add scroll-to-top CSS**

```css
/* ── Scroll to Top ── */
.scroll-top {
  position: fixed;
  bottom: var(--space-8);
  right: var(--space-8);
  width: 44px; height: 44px;
  border-radius: 50%;
  background: var(--bg-2);
  border: 1px solid var(--border);
  color: var(--text-dim);
  font-size: 1rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transform: translateY(16px);
  transition: opacity 0.3s, transform 0.3s, border-color 0.2s, color 0.2s;
  z-index: 100;
}

.scroll-top.visible {
  opacity: 1;
  transform: translateY(0);
}

.scroll-top:hover {
  border-color: var(--accent);
  color: var(--accent);
}
```

- [ ] **Step 4: Update scroll-to-top JS in `js/main.js`**

Find any existing scroll-to-top code and replace with:

```javascript
function initScrollTop() {
  const btn = document.getElementById('scrollTop');
  if (!btn) return;
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 300);
  }, { passive: true });
  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}
```

Call `initScrollTop()` in `DOMContentLoaded`.

- [ ] **Step 5: Final visual check**

Open `index.html` and verify the complete home page:
- Navbar with logo, available badge, blur on scroll
- Hero: Clash Display name, cyan underline, particle canvas, CTA buttons, scroll indicator
- Trust strip scrolling
- About preview: stats grid + right column with video placeholder
- Services bento grid with hover effects
- Projects horizontal scroll with drag
- Skills groups
- CTA section with violet tint
- Footer (existing redesigned footer)
- Scroll-to-top button appears after 300px scroll
- Custom cursor on desktop
- All GSAP animations trigger on scroll
- Stat numbers count up

- [ ] **Step 6: Commit**

```bash
git add css/style.css js/main.js index.html
git commit -m "feat: global section styles, scroll-to-top, full home page polish pass"
```

---

## Completion

Plan A covers: design system, navbar, full home page, Three.js hero, GSAP animations, custom cursor, and page transitions.

**Plan B** (`2026-05-28-portfolio-redesign-plan-b.md`) covers the inner pages: `about.html`, `projects.html`, `services.html`, `contact.html`.

---

## Self-Review Checklist

- [x] Design tokens spec: covered in Task 1
- [x] Clash Display CDN: Task 1
- [x] Three.js CDN: Task 1
- [x] GSAP CDN: Task 1
- [x] Navbar redesign + available badge: Task 2
- [x] Hero markup + 2-col layout: Task 3
- [x] Hero CSS with Clash Display: Task 3
- [x] Trust strip restyle: Task 4
- [x] About preview + stats: Task 5
- [x] Services bento grid: Task 6
- [x] Projects horizontal scroll + drag: Task 7
- [x] Skills icon grid: Task 8
- [x] CTA section: Task 8
- [x] Three.js particles (cyan+violet, cursor repel, scroll fade): Task 9
- [x] GSAP hero entry animation: Task 10
- [x] GSAP scroll animations + stat counters: Task 11
- [x] Custom cursor (lerp, hover, VIEW): Task 12
- [x] Page transitions (home→inner only): Task 13
- [x] prefers-reduced-motion handled in all JS: Tasks 9,10,11,12,13
- [x] Button CSS: Task 8
- [x] Section/container utilities: Task 14
- [x] Scroll-to-top: Task 14
- [ ] Inner pages (about, projects, services, contact): Plan B
