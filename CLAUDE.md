# CLAUDE.md — Vincent Akajiaku Portfolio

## Project Overview

Portfolio website for Vincent Akajiaku, a web developer and digital growth strategist. Frontend is pure HTML + CSS + Vanilla JS. Backend is a lightweight Node.js/Express server that powers a protected admin panel and serves project data to the public site via a JSON API.

**To run the project:** `node server.js` (or `npm start`) — then visit `http://localhost:3000/`.
The public website **must** be accessed through the server, not by opening HTML files directly from the file system (the project API calls would fail silently).

## GitHub Repository

**URL:** https://github.com/Vizzy-WebDev/vincent-akajiaku-portfolio
**Branch:** `main` (default)

## File Structure

```
Second-portfolio/
├── index.html              ← Home (8 sections)
├── about.html
├── projects.html
├── services.html
├── contact.html
├── css/style.css           ← All styles (single file, CSS custom properties)
├── js/
│   ├── main.js             ← All frontend JS (nav, scroll, filter, forms, animations)
│   └── projects-loader.js  ← Fetches /api/projects and injects cards into the public pages
├── admin/
│   ├── login.html          ← Admin login page
│   ├── dashboard.html      ← Projects table with service filter dropdown
│   ├── add-project.html    ← Add project form (title, desc, category, image, link)
│   ├── edit-project.html   ← Edit existing project
│   ├── recycle-bin.html    ← Soft-deleted projects (restore or permanently delete)
│   ├── admin.css           ← Admin-only styles
│   └── admin.js            ← Shared admin utilities (toast, confirm dialog)
├── data/
│   ├── projects.json       ← Live projects data store (flat JSON array)
│   ├── recycle-bin.json    ← Soft-deleted projects
│   └── db.js               ← Read/write helpers for projects.json and recycle-bin.json
├── uploads/                ← Project images (served at /uploads/:filename)
├── server.js               ← Express server (auth, API routes, static serving)
├── validate.js             ← Pre-merge validation script (run via npm test)
├── package.json
├── .env                    ← ADMIN_USERNAME, ADMIN_PASSWORD, SESSION_SECRET (never commit)
├── .env.example            ← Safe template to commit
├── README.md               ← Public repo description
├── docs/
│   └── about-fullpage.png  ← Screenshot reference
└── assets/images/          ← Placeholder for real photos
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

- **index.html** — Hero → Trust Strip → About Preview → Services Preview (4 cards) → Projects Preview (3 most recent, loaded from API) → Skills badges → Testimonials (scroll-driven stack) → CTA → Footer
- **about.html** — Bio (2-col with avatar placeholder + stats) → Skills cloud → Why Work With Me (3 cards) → CTA
- **projects.html** — Filter bar (All + 8 service categories) → projects grid dynamically loaded from `/api/projects`
- **services.html** — 8 service cards in 2-col grid, each with icon box + description + "Get Started →" link
- **contact.html** — 2-col: contact info (email, availability, social icons) + form card (name, email, subject dropdown, message, submit)

## JavaScript Features (`js/main.js`)

- **Mobile nav**: hamburger toggles full-viewport overlay, locks body scroll
- **Active nav link**: compares `window.location.pathname` to each link href
- **Scroll-to-top**: appears at 300px scroll
- **Fade-in**: `IntersectionObserver` adds `.visible` to `.fade-in` elements (threshold 0.12) — for static page elements only
- **Projects filter**: `initProjectsFilter()` — `data-cat` attribute on cards, `data-filter` on buttons, toggles `.hidden` class; re-initialised after dynamic card injection
- **Contact form**: validates name (≥2 chars), email (regex), subject (required), message (≥20 chars); shows `#formSuccess` on valid submit (no backend)
- **Service card tilt**: `initServiceCardTilt()` — 3D mousemove tilt effect on `.service-card` elements in index.html (resets on mouseleave)
- **Testimonials stack**: `initTestimonialsStack()` — scroll-driven stacked card animation (3 cards, CSS smoothStep easing, dot indicators)
- **Contact enhancements**: copy-email button, message character counter, subject float label

## Dynamic Projects (`js/projects-loader.js`)

Runs on both `index.html` (preview: 3 most recent) and `projects.html` (full grid).

- Fetches `GET /api/projects` on page load; if the relative fetch fails (Live Server / file:// access), automatically retries against `http://localhost:3000/api/projects`
- Builds `<article class="project-card glass-card fade-in">` elements with `data-cat` for the filter
- **Cards get `.visible` added immediately on injection** — dynamic content must not rely on IntersectionObserver since timing is unreliable for API-loaded elements
- Applies `project.imagePosition` as `img.style.objectPosition` when present — lets each card show the correct focal crop
- If the server is unreachable, shows an error message in the empty-state area: *"Could not load projects — make sure the server is running (node server.js)"*
- After card injection, calls `initProjectsFilter()` to re-wire the filter buttons to the new cards

## Admin Panel

Protected at `/admin/` — requires login (`ADMIN_USERNAME` / `ADMIN_PASSWORD` from `.env`).

### Routes
| Route | Description |
|---|---|
| `GET /admin/login` | Login page |
| `POST /admin/login` | Authenticate (timing-safe compare) |
| `POST /admin/logout` | Destroy session |
| `GET /admin/dashboard` | Projects table with service filter |
| `GET /admin/add-project` | Add project form |
| `GET /admin/edit-project/:id` | Edit project form |
| `GET /admin/recycle-bin` | Soft-deleted projects |

### API Routes (protected)
| Method + Route | Description |
|---|---|
| `GET /api/projects` | Public — returns all live projects as JSON. Sets CORS `Access-Control-Allow-Origin` for any `localhost:*` origin so Live Server previews work. |
| `GET /api/projects/:id` | Single project (admin only) |
| `POST /api/projects` | Create project (multipart: image upload via multer) |
| `PUT /api/projects/:id` | Update project |
| `DELETE /api/projects/:id` | Soft-delete (moves to recycle bin) |
| `GET /api/recycle-bin` | List soft-deleted projects |
| `POST /api/recycle-bin/:id/restore` | Restore to live |
| `DELETE /api/recycle-bin/:id` | Permanently delete + remove image file |

### Dashboard Filter
The dashboard has a service category `<select id="catFilter">` dropdown. Each `<tr>` in the table carries `data-cat` matching the project's category slug. `applyFilter()` shows/hides rows client-side — runs on page load and on every dropdown change.

### Data Storage
Flat JSON files in `data/` — no database. `db.js` wraps `fs.readFileSync` / `fs.writeFileSync`.

### Image Uploads
- Stored in `uploads/` (created automatically, never committed)
- Served at `/uploads/:filename` via `express.static`
- 5 MB limit enforced server-side (multer) and client-side (FileReader size check before upload)
- JPEG/PNG/WebP only
- Old image deleted from disk when a project is updated with a new image or permanently deleted
- **Focal point**: `imagePosition` field stored as a CSS `object-position` value (e.g. `"40% 60%"`). Admin forms show a 16:9 drag-to-reposition picker. Frontend applies it via `img.style.objectPosition`. Defaults to `"50% 50%"` for new projects.

### Description Limit
- Max 300 characters enforced both client-side (textarea `maxlength`, live counter) and server-side (400 error if exceeded)
- Counter colour: grey → gold at 250 chars → red at 300 chars

### CSS Paths in Admin HTML
- All admin pages except `edit-project.html` use relative paths (`../css/style.css`, `admin.css`)
- `edit-project.html` **must** use absolute paths (`/css/style.css`, `/admin/admin.css`, `/admin/admin.js`) because its URL has two segments after `/admin/` (`/admin/edit-project/:id`), which breaks relative resolution

## Service Category Slugs

Used in `data-cat`, API payloads, and admin dropdowns — must stay in sync across all files.

| Slug | Label |
|---|---|
| `custom-website` | Custom Website Development |
| `wordpress` | WordPress Website Development |
| `web-app` | Web App Development with Third-Party Integrations |
| `copywriting` | Website Copywriting |
| `slide-deck` | Slide Deck and Presentation Design |
| `resume` | Resume and LinkedIn Optimization |
| `chatbot` | Chatbot Setup for Businesses |
| `automation` | Workflow Automation |

## Important Notes

### Placeholder Content (still needs real data)
- Social link `href="#"` on all pages — needs real URLs (GitHub, LinkedIn, Twitter/X, Instagram)
- About page avatar: replace `.about-avatar-box` div with `<img src="..." alt="Vincent Akajiaku">`
- Hero avatar (index.html): `.avatar` div showing "VA" initials — replace with real photo if desired
- Projects page: "View Project" buttons use `project.link` from the database — set real URLs when adding projects via the admin panel

### Animation Details
- Hero text/visual use direct CSS `@keyframes heroUp` — NOT the IntersectionObserver (intentional, so hero is always visible)
- Trust strip marquee: two identical `trust-track-inner` divs inside one `trust-track`; animates `translateX(-50%)` for seamless loop
- Avatar rings: `.avatar-ring-outer` (20s) and `.avatar-ring-inner` (14s reverse) use `spinRing` keyframes
- `prefers-reduced-motion` supported — all animations disabled when user prefers it
- **Dynamic cards skip the fade-in animation** — they get `.visible` immediately on injection to avoid IntersectionObserver timing issues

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

### Security Decisions
- Admin password compared with `crypto.timingSafeEqual` to prevent timing attacks
- Session uses `httpOnly` cookies; `SESSION_SECRET` must be set in `.env` for production
- `data/` directory is blocked from direct HTTP access (`403`)
- `.env` files blocked via middleware
- All admin HTML generation uses DOM API methods (no `innerHTML` with user data) to prevent XSS

## Development Workflow

Before merging any feature branch into `main`:

1. Create a branch from `main` with a descriptive name (e.g. `feat/...`, `fix/...`, `chore/...`)
2. Commit changes with a detailed message
3. Run `npm test` — must pass all 21 checks before proceeding
4. Scan the diff for secrets: `.env` must never appear in git history (`git log --all -- .env` should return nothing)
5. Push the branch, then merge into `main` with `--no-ff`, then push `main`

**`npm test` (`node validate.js`) checks:**
- All required HTML, CSS, JS, and admin files exist
- JS files pass `node --check` syntax validation
- `.env` is confirmed not tracked by git

Do not merge if `npm test` exits non-zero.

## Contact Email
`vizzyexchange4141@gmail.com` — hardcoded in contact.html line 71
