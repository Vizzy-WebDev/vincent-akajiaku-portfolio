# CLAUDE.md — Vincent Akajiaku Portfolio

## Project Overview

5-page static portfolio website for Vincent Akajiaku, a web developer and digital growth strategist. Pure HTML + CSS + Vanilla JS — no build tools, no npm, no frameworks.

## File Structure

```
Second-portfolio/
├── index.html          ← Home (8 sections)
├── about.html
├── projects.html
├── services.html
├── contact.html
├── css/style.css       ← All styles (single file, CSS custom properties)
├── js/main.js          ← All JavaScript (single file)
└── assets/images/      ← Placeholder for real photos
```

## Design System (CSS custom properties in `css/style.css`)

**Midnight/Gold theme** — deep navy backgrounds, warm gold accents.

| Token | Value |
|---|---|
| `--bg` | `#020617` |
| `--bg-2` | `#0a0f1e` |
| `--bg-card` | `rgba(255,255,255,0.03)` |
| `--accent` | `#C5A059` (gold) |
| `--accent-2` | `#F1D394` (light gold) |
| `--accent-glow` | `rgba(197,160,89,0.15)` |
| `--text` | `#ffffff` |
| `--text-dim` | `#7c839b` |
| `--text-muted` | `#45464d` |
| `--border` | `rgba(255,255,255,0.08)` |
| `--border-gold` | `rgba(197,160,89,0.12)` |
| `--success` | `#00e676` |

Type scale tokens: `--text-3xl` through `--text-xs` (fluid clamp values).

**Fonts (Google Fonts CDN):** Space Grotesk 400–700 (`--font-display`) + Inter 300–600 (`--font-body`) + JetBrains Mono (`--font-mono`)
**Icons:** Font Awesome 6.5.0 CDN

## Pages Summary

- **index.html** — Hero → Trust Strip → About Preview → Services Preview (4 cards) → Projects Preview (3 cards) → Skills badges → CTA → Footer
- **about.html** — Bio (2-col with avatar placeholder + stats) → Skills cloud → Why Work With Me (3 cards) → CTA
- **projects.html** — Filter bar (All/Web Dev/WordPress/Web Apps) → 6 project cards with `data-cat` for JS filtering
- **services.html** — 8 service cards in 2-col grid, each with icon box + description + "Get Started →" link
- **contact.html** — 2-col: contact info (email, availability, social icons) + form card (name, email, subject dropdown, message, submit)

## JavaScript Features (`js/main.js`)

- **Mobile nav**: hamburger toggles full-viewport overlay, locks body scroll
- **Active nav link**: compares `window.location.pathname` to each link href
- **Scroll-to-top**: appears at 300px scroll
- **Fade-in**: `IntersectionObserver` adds `.visible` to `.fade-in` elements (threshold 0.12)
- **Projects filter**: `data-cat` attribute on cards, `data-filter` on buttons, toggles `.hidden` class
- **Contact form**: validates name (≥2 chars), email (regex), subject (required), message (≥20 chars); shows `#formSuccess` on valid submit (no backend)

## Important Notes

### Placeholder Content (still needs real data)
- Social link `href="#"` on all pages — needs real URLs (GitHub, LinkedIn, Twitter/X, TikTok, Instagram, Facebook)
- LinkedIn URL `linkedin.com/in/vincentakajiaku` — placeholder text, `href="#"`
- About page avatar: replace `.about-avatar-box` div with `<img src="..." alt="Vincent Akajiaku">`
- Projects page: all Live Demo and GitHub buttons point to `href="#"` — needs real links
- Hero avatar (index.html): `.avatar` div showing "VA" initials — replace with real photo if desired

### Animation Details
- Hero text/visual use direct CSS `@keyframes heroUp` — NOT the IntersectionObserver (intentional, so hero is always visible)
- Trust strip marquee: two identical `trust-track-inner` divs inside one `trust-track`; animates `translateX(-50%)` for seamless loop
- Avatar rings: `.avatar-ring-outer` (20s) and `.avatar-ring-inner` (14s reverse) use `spinRing` keyframes
- `prefers-reduced-motion` supported — all animations disabled when user prefers it

### CSS Architecture Order
1. Custom properties (design tokens)
2. Reset + base
3. Typography
4. Layout utilities (`.container`, `.section`)
5. Shared components (`.btn`, `.badge`, `.card`, `.section-label`)
6. Navbar + mobile drawer
7. Footer
8. Page-specific sections
9. Animations + keyframes
10. Media queries (≤1024px tablet, ≤768px mobile)

## Services List (exact names, used in services.html and contact form dropdown)
1. Custom Website Development
2. WordPress Website Development
3. Web App Development with Third-Party Integrations
4. Website Copywriting
5. Slide Deck and Presentation Design
6. Resume and LinkedIn Optimization
7. Chatbot Setup for Businesses
8. Workflow Automation

## Contact Email
`vizzyexchange4141@gmail.com` — hardcoded in contact.html line 71
