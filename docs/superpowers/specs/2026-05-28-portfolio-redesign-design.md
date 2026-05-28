# Portfolio Redesign Design Spec
**Date:** 2026-05-28
**Project:** Vincent Akajiaku — 5-Page Static Portfolio
**Approach:** Kinetic Agency

---

## 1. Design Direction

**Goal feeling:** "Excited to work with them" — sharp, business-forward, conversion-focused. The site should look like Vincent already works at the level of clients he's trying to attract.

**Archetype:** Digital Studio — bold, modern, geometric. The kind of site agencies and startups immediately recognise as "this person gets it."

**Constraint:** Pure HTML + CSS + Vanilla JS. No build tools, no npm, no frameworks. All libraries via CDN.

---

## 2. Design System

### Color Tokens
```css
--bg:           #07090e;
--bg-2:         #0c1018;
--bg-card:      #0f1520;
--accent:       #00e5ff;   /* cyan — primary */
--accent-2:     #7c3aed;   /* violet — new secondary */
--accent-glow:  rgba(0, 229, 255, 0.15);
--violet-glow:  rgba(124, 58, 237, 0.12);
--text:         #e2e8f0;
--text-dim:     #94a3b8;
--text-muted:   #4a5568;
--border:       #1e293b;
--success:      #00e676;
```

### Typography System
| Role | Font | Weight | Size |
|---|---|---|---|
| Display (hero) | Clash Display | 600–700 | 80px–120px fluid |
| H1 (page titles) | Syne | 800 | 48px–72px fluid |
| H2 (section heads) | Syne | 800 | 32px–48px |
| Labels / caps | DM Sans | 600 | 11px, letter-spacing: 0.15em |
| Body | DM Sans | 400 | 16px–18px |
| Small / meta | DM Sans | 400 | 13px–14px |

**CDN Sources:**
- Clash Display: Fontshare CDN (`https://api.fontshare.com/v2/css?f[]=clash-display@600,700&display=swap`)
- Syne + DM Sans: Google Fonts CDN (already in project)

### Spacing Scale (8px base)
`4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 / 96 / 128px`
Every gap, padding, and margin snaps to this scale. No random pixel values.

### Surface Treatment
Cards: `border: 1px solid var(--border)` + `background: linear-gradient(135deg, var(--bg-card), rgba(0,229,255,0.03))`.
Violet appears only on hover states and the secondary CTA button.

---

## 3. Layout Architecture

### Grid System
- **Desktop:** 12-column, `max-width: 1280px`, `gap: 24px`, `padding: 0 48px`
- **Tablet (≤1024px):** 8-column, `padding: 0 32px`
- **Mobile (≤768px):** 4-column, `padding: 0 20px`

Full-bleed breakouts for: hero, trust strip marquee, CTA section, video strip.

### Home Page Section Map
| # | Section | Layout Pattern |
|---|---|---|
| 1 | Hero | Full-viewport, Three.js canvas right, Clash Display headline left |
| 2 | Trust Strip | Full-bleed marquee (restyled) |
| 3 | About Preview | Asymmetric 2-col — 60% stat block, 40% bio + ambient video |
| 4 | Services Preview | Bento grid — asymmetric spans (2 tall + 2 wide) |
| 5 | Projects Preview | Horizontal scroll strip — 3 cards |
| 6 | Skills | Grouped icon grid with category labels |
| 7 | CTA | Full-bleed, Clash Display headline, dual button row |
| 8 | Footer | Existing redesigned footer (keep) |

### Inner Pages Layout Changes
| Page | Key Change |
|---|---|
| `about.html` | 2-col hero with oversized stat numbers, experience timeline (role → year entries), skills as icon grid |
| `projects.html` | Cards become full-width — image left + details right, alternating |
| `services.html` | 2-col bento grid, hover reveals full description |
| `contact.html` | Keep 2-col, elevate form with violet accent on focus states |

---

## 4. Hero Section

### Layout
Two-column split: 55% text (left), 45% Three.js canvas (right).
Mobile: canvas moves behind text at reduced opacity.

### Headline Treatment
```
"Vincent"       — Clash Display 700, ~96px
"Akajiaku."     — Clash Display 700, ~96px, cyan dot
─────────       — 2px cyan line, 60px wide, left-aligned
"Web Developer & Digital Growth Strategist" — DM Sans 400, 20px, text-dim
```

### Hero Entry Animation (GSAP, 0.8s total)
1. `t=0.00` — "Vincent" slides up 30px + fades in
2. `t=0.15` — "Akajiaku." follows
3. `t=0.30` — Cyan underline draws left→right (`scaleX: 0→1`)
4. `t=0.45` — Subtitle fades in
5. `t=0.60` — CTA buttons pop in (`scale: 0.95→1`)
6. `t=0.80` — Scroll indicator bounces in

Above label: small `"Available for work"` pill with green pulse dot.

### Three.js Particle System
- ~1,200 particles, `PointsMaterial`, size 1.5px
- Colors: 70% cyan (`#00e5ff`), 30% violet (`#7c3aed`)
- Idle: slow upward drift, subtle Y-axis rotation
- Cursor: particles within 120px radius gently repel
- Scroll: particles accelerate upward and fade as hero exits
- Library: Three.js r128 via CDN
- `prefers-reduced-motion`: particles freeze — static field only

### Ambient Video (About Preview section, NOT hero)
- Right column of About Preview section on home page
- HTML5 `<video autoplay loop muted playsinline poster="">`
- `<video>` element is built with a cyan→violet gradient poster image as fallback
- `src` attribute left empty until user provides an actual video clip
- 5–10 second dark abstract clip when real video is added
- Signals creativity without competing with 3D hero

---

## 5. Animation Strategy

### Scroll Animations (GSAP ScrollTrigger via CDN)
| Element | Animation | Trigger |
|---|---|---|
| Section headings | Slide up 40px + fade in | 80% viewport |
| Cards | Stagger up 30px, 0.1s apart | 70% viewport |
| Bento grid items | Scale 0.96→1 + fade | Each cell individually |
| Stat numbers | Count up from 0 (snap: 1) | Enter viewport |
| Skills/badges | Cascade left→right | Enter viewport |
| Trust strip | Continuous marquee | Always running |

All triggers use `once: true` — animate in, never replay on scroll back up.

### Hover States
| Element | Effect |
|---|---|
| Primary CTA | Cyan glow expands, text shifts right 4px |
| Secondary CTA | Violet border traces in clockwise |
| Project cards | Lift `translateY(-6px)`, cyan box-shadow |
| Service cards | Icon box fills with `accent-glow`, border brightens |
| Nav links | Underline draws left→right in 0.2s |
| Social icons | Scale 1.1 + color fills muted→cyan |

### Custom Cursor
- 12px cyan dot following mouse with lerp at 0.12
- On hover over links/buttons: expands to 40px circle, `mix-blend-mode: difference`
- On hover over project cards: shows "VIEW" text inside circle
- Mobile: disabled

### Page Transitions (Home → Inner Pages Only)
```
Click link →
  1. Cyan overlay slides in from bottom (0.4s ease-in)
  2. fetch() loads target page during overlay
  3. Swap DOM content
  4. Overlay slides out upward (0.35s ease-out)
  5. New page content fades up (0.3s)
Total perceived time: ~0.75s
```
Inner page → inner page: no transition (clean and fast).

### `prefers-reduced-motion` Rules
- Three.js: particles static, no drift or repel
- GSAP: all durations set to 0, elements appear instantly
- Cursor: standard system cursor
- Page transitions: instant swap, no overlay
- Marquee: paused

---

## 6. Component Details

### Navbar
- Logo: "Vincent Akajiaku" in Syne 800 with cyan dot
- Right side: "Available for work" badge — green pulse dot
- Scroll: `backdrop-filter: blur(20px)` + border-bottom after 80px
- Mobile: hamburger → X with rotation, full-viewport overlay in `--bg-2`

### Services Bento Grid
Asymmetric CSS Grid layout:
```
[  Large card (col-span 2)   ][  Tall card (row-span 2)  ]
[  Wide card (col-span 2)    ][                          ]
```
Hover: icon box fills with `accent-glow`, thin cyan border traces edge via CSS animation, arrow appears bottom-right.

### Projects Horizontal Scroll
- Desktop: GSAP ScrollTrigger pins section, horizontal scroll on vertical scroll
- Mobile: `overflow-x: auto`, `scroll-snap-type: x mandatory`
- Card hover: image scales to 1.04, "View Project →" slides in from left

### About Page Stats
```
2+    Years Experience
20+   Projects Delivered
8     Services Offered
100%  Client Satisfaction
```
Numbers in Clash Display 700, ~72px. Count up animation on viewport entry.

### Contact Form
- Inputs: bottom-border only at rest → full border + violet glow on focus
- Submit: "Send Message" → "Sending..." → "Sent ✓" (CSS transitions only)
- Left column: availability status with live-looking green pulse indicator

### Polish Details
- Scrollbar: 4px thin, dark track, cyan thumb
- Text selection: `::selection { background: rgba(0,229,255,0.2) }`
- Image placeholders: cyan→violet diagonal gradients (better than grey while real photos pending)
- Favicon: "V" monogram on dark background
- Link underlines: `background-size` trick — grows on hover

---

## 7. Files to Modify

All changes are contained within the existing file structure:

| File | Changes |
|---|---|
| `css/style.css` | Full redesign — new tokens, typography scale, all component CSS |
| `js/main.js` | Add Three.js init, GSAP ScrollTrigger, custom cursor, page transitions, stat counters |
| `index.html` | New hero markup, bento services, horizontal projects, updated sections |
| `about.html` | New stat hero, timeline, icon grid skills |
| `projects.html` | Full-width alternating card layout |
| `services.html` | Bento grid layout |
| `contact.html` | Enhanced form states |
| All HTML files | Add Clash Display CDN link, update navbar markup |

New CDN dependencies to add:
- Clash Display (Fontshare)
- Three.js r128
- GSAP + ScrollTrigger (CDN)

---

## 8. Out of Scope

- Backend / form submission (contact form shows success state only)
- Real project screenshots (placeholders stay until user provides)
- Real social media URLs (remain `href="#"` until user provides)
- Real ambient video file (user sources or we generate via nano-banana)
- CMS or content management
