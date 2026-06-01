# Vincent Akajiaku — Portfolio Website

Personal portfolio for Vincent Akajiaku, web developer and digital growth strategist.

**Live site:** *(deploy URL here)*

---

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Copy environment template and fill in your credentials
cp .env.example .env

# 3. Start the server
npm start
# or: node server.js
```

Then open **http://localhost:3000/** in your browser.

> The public site must be served through the Express server — opening HTML files directly will break the dynamic project API calls.

---

## Pages

| Page | Description |
|---|---|
| `index.html` | Home — hero, services preview, dynamic projects preview, skills, testimonials |
| `about.html` | Bio, skills cloud, why work with me |
| `projects.html` | Filterable project grid loaded from the backend API |
| `services.html` | 8 service cards with descriptions |
| `contact.html` | Contact form + contact info |

---

## Tech Stack

**Frontend**
- Pure HTML5, CSS3, Vanilla JavaScript — no frameworks, no build tools
- Google Fonts: Space Grotesk + Inter + JetBrains Mono
- Font Awesome 6.5.0 (icons)

**Backend**
- Node.js + Express
- `express-session` for admin authentication
- `multer` for image uploads (JPEG/PNG/WebP, 5 MB limit)
- Flat JSON files for data storage (no database required)
- `dotenv` for environment configuration

---

## Admin Panel

Protected at `/admin/login` — requires credentials from `.env`.

| Feature | Description |
|---|---|
| Dashboard | View, filter, and manage all projects |
| Add project | Upload image, set title/description/category/link + focal point |
| Edit project | Update any field; image is optional on edit |
| Recycle bin | Restore soft-deleted projects or permanently delete them |

---

## API Routes

| Method + Route | Auth | Description |
|---|---|---|
| `GET /api/projects` | Public | All live projects as JSON |
| `GET /api/projects/:id` | Admin | Single project |
| `POST /api/projects` | Admin | Create project (multipart/form-data) |
| `PUT /api/projects/:id` | Admin | Update project |
| `DELETE /api/projects/:id` | Admin | Soft-delete (moves to recycle bin) |
| `GET /api/recycle-bin` | Admin | Soft-deleted projects |
| `POST /api/recycle-bin/:id/restore` | Admin | Restore project |
| `DELETE /api/recycle-bin/:id` | Admin | Permanently delete + remove image |

---

## Environment Variables

Copy `.env.example` to `.env` and set real values:

```
ADMIN_USERNAME=your_username
ADMIN_PASSWORD=your_secure_password
SESSION_SECRET=a_long_random_string
PORT=3000
```

**Never commit `.env`** — it is gitignored.

---

## Design System

Midnight/Gold theme — deep navy backgrounds with warm gold accents.

| Token | Value |
|---|---|
| Background | `#020617` |
| Accent (gold) | `#C5A059` |
| Light gold | `#F1D394` |
| Text | `#ffffff` |

---

## Services Offered

1. Custom Website Development
2. WordPress Website Development
3. Web App Development with Third-Party Integrations
4. Website Copywriting
5. Slide Deck and Presentation Design
6. Resume and LinkedIn Optimization
7. Chatbot Setup for Businesses
8. Workflow Automation

---

## Contact

Email: vizzyexchange4141@gmail.com
