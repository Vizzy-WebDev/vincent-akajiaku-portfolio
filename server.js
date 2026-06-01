'use strict';

require('dotenv').config();
const express = require('express');
const session = require('express-session');
const multer  = require('multer');
const path    = require('path');
const fs      = require('fs');
const crypto  = require('crypto');
const db      = require('./data/db');

const app  = express();
const PORT = process.env.PORT || 3000;

// Ensure runtime directories exist (they're git-ignored so may be absent on fresh clone)
fs.mkdirSync(path.join(__dirname, 'uploads'), { recursive: true });
fs.mkdirSync(path.join(__dirname, 'data'),    { recursive: true });

if (!process.env.ADMIN_USERNAME || !process.env.ADMIN_PASSWORD) {
  console.error('[ERROR] ADMIN_USERNAME and ADMIN_PASSWORD must be set in .env');
  process.exit(1);
}

// ── Multer ───────────────────────────────────────────────────────────────────
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, path.join(__dirname, 'uploads')),
  filename:    (req, file, cb) => {
    const safe = file.originalname.replace(/[^a-zA-Z0-9._-]/g, '-');
    cb(null, `${Date.now()}-${safe}`);
  }
});
const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const ok = ['image/jpeg', 'image/png', 'image/webp'].includes(file.mimetype);
    cb(null, ok);
  }
});

// ── Category labels ──────────────────────────────────────────────────────────
const CATEGORIES = {
  'custom-website': 'Custom Website Development',
  'wordpress':      'WordPress Website Development',
  'web-app':        'Web App Development with Third-Party Integrations',
  'copywriting':    'Website Copywriting',
  'slide-deck':     'Slide Deck and Presentation Design',
  'resume':         'Resume and LinkedIn Optimization',
  'chatbot':        'Chatbot Setup for Businesses',
  'automation':     'Workflow Automation'
};

// ── Middleware ───────────────────────────────────────────────────────────────
if (!process.env.SESSION_SECRET) {
  console.warn('[WARN] SESSION_SECRET not set — sessions are insecure. Set it in .env before deploying.');
}
app.use(session({
  secret:            process.env.SESSION_SECRET || 'dev-secret-change-in-production',
  resave:            false,
  saveUninitialized: false,
  cookie:            { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax' }
}));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// ── Helpers ──────────────────────────────────────────────────────────────────
function safeCompare(a, b) {
  // Hash both to a fixed-length digest so timingSafeEqual always runs in
  // constant time regardless of whether the lengths differ.
  const ha = crypto.createHash('sha256').update(String(a)).digest();
  const hb = crypto.createHash('sha256').update(String(b)).digest();
  return crypto.timingSafeEqual(ha, hb);
}

function requireAuth(req, res, next) {
  if (req.session && req.session.authenticated) return next();
  if (req.path.startsWith('/api/')) return res.status(401).json({ error: 'Unauthorized' });
  return res.redirect('/admin/login');
}

// ════════════════════════════════════════════════════════════════════════════
// PUBLIC ROUTES
// ════════════════════════════════════════════════════════════════════════════

// Frontend reads this to render project cards (no auth required)
// Allows cross-origin from any localhost port so Live Server previews work
app.get('/api/projects', (req, res) => {
  const origin = req.headers.origin;
  if (origin && /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
  }
  res.json(db.readProjects());
});

app.get('/admin', (req, res) => res.redirect('/admin/dashboard'));

app.get('/admin/login', (req, res) => {
  if (req.session && req.session.authenticated) return res.redirect('/admin/dashboard');
  res.sendFile(path.join(__dirname, 'admin', 'login.html'));
});

app.post('/admin/login', (req, res) => {
  const { username = '', password = '' } = req.body;
  const userOk = safeCompare(username, process.env.ADMIN_USERNAME);
  const passOk = safeCompare(password, process.env.ADMIN_PASSWORD);
  if (userOk && passOk) {
    req.session.authenticated = true;
    return res.redirect('/admin/dashboard');
  }
  res.redirect('/admin/login?error=1');
});

app.post('/admin/logout', (req, res) => {
  req.session.destroy(() => res.redirect('/admin/login'));
});

// Session liveness check used by admin client JS
app.get('/api/auth/check', requireAuth, (req, res) => res.json({ ok: true }));

// ════════════════════════════════════════════════════════════════════════════
// PROTECTED ADMIN PAGES
// ════════════════════════════════════════════════════════════════════════════

app.get('/admin/dashboard',        requireAuth, (req, res) =>
  res.sendFile(path.join(__dirname, 'admin', 'dashboard.html')));
app.get('/admin/add-project',      requireAuth, (req, res) =>
  res.sendFile(path.join(__dirname, 'admin', 'add-project.html')));
app.get('/admin/edit-project/:id', requireAuth, (req, res) =>
  res.sendFile(path.join(__dirname, 'admin', 'edit-project.html')));
app.get('/admin/recycle-bin',      requireAuth, (req, res) =>
  res.sendFile(path.join(__dirname, 'admin', 'recycle-bin.html')));

// ════════════════════════════════════════════════════════════════════════════
// PROTECTED API — PROJECTS
// ════════════════════════════════════════════════════════════════════════════

app.get('/api/projects/:id', requireAuth, (req, res) => {
  const project = db.readProjects().find(p => p.id === req.params.id);
  if (!project) return res.status(404).json({ error: 'Not found' });
  res.json(project);
});

app.post('/api/projects', requireAuth, upload.single('image'), (req, res) => {
  const { title, description, category, link, imagePosition } = req.body;
  if (!title || !description || !category) {
    return res.status(400).json({ error: 'title, description, and category are required' });
  }
  if (description.trim().length > 300) {
    return res.status(400).json({ error: 'Description must be 300 characters or less' });
  }
  const project = {
    id:            db.generateId(),
    title:         title.trim(),
    description:   description.trim(),
    category,
    categoryLabel: CATEGORIES[category] || category,
    image:         req.file ? `/uploads/${req.file.filename}` : null,
    imagePosition: imagePosition || '50% 50%',
    link:          link && link.trim() ? link.trim() : null,
    createdAt:     new Date().toISOString(),
    updatedAt:     new Date().toISOString()
  };
  const projects = db.readProjects();
  projects.unshift(project);
  db.writeProjects(projects);
  res.status(201).json(project);
});

app.put('/api/projects/:id', requireAuth, upload.single('image'), (req, res) => {
  const projects = db.readProjects();
  const idx = projects.findIndex(p => p.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Not found' });

  const { title, description, category, link, imagePosition } = req.body;
  if (description && description.trim().length > 300) {
    return res.status(400).json({ error: 'Description must be 300 characters or less' });
  }
  const prev = projects[idx];
  const updated = {
    ...prev,
    title:         title       ? title.trim()       : prev.title,
    description:   description ? description.trim() : prev.description,
    category:      category    || prev.category,
    categoryLabel: category    ? (CATEGORIES[category] || category) : prev.categoryLabel,
    imagePosition: imagePosition || prev.imagePosition || '50% 50%',
    link:          link !== undefined ? (link.trim() || null) : prev.link,
    updatedAt:     new Date().toISOString()
  };

  if (req.file) {
    if (prev.image && prev.image.startsWith('/uploads/')) {
      fs.unlink(path.join(__dirname, prev.image), () => {});
    }
    updated.image = `/uploads/${req.file.filename}`;
  }

  projects[idx] = updated;
  db.writeProjects(projects);
  res.json(updated);
});

// Soft delete — moves to recycle bin
app.delete('/api/projects/:id', requireAuth, (req, res) => {
  const projects = db.readProjects();
  const idx = projects.findIndex(p => p.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Not found' });

  const [project] = projects.splice(idx, 1);
  project.deletedAt = new Date().toISOString();
  db.writeProjects(projects);

  const bin = db.readRecycleBin();
  bin.unshift(project);
  db.writeRecycleBin(bin);
  res.json({ ok: true });
});

// ════════════════════════════════════════════════════════════════════════════
// PROTECTED API — RECYCLE BIN
// ════════════════════════════════════════════════════════════════════════════

app.get('/api/recycle-bin', requireAuth, (req, res) => {
  res.json(db.readRecycleBin());
});

app.post('/api/recycle-bin/:id/restore', requireAuth, (req, res) => {
  const bin = db.readRecycleBin();
  const idx = bin.findIndex(p => p.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Not found' });

  const [project] = bin.splice(idx, 1);
  delete project.deletedAt;
  project.updatedAt = new Date().toISOString();
  db.writeRecycleBin(bin);

  const projects = db.readProjects();
  projects.unshift(project);
  db.writeProjects(projects);
  res.json(project);
});

app.delete('/api/recycle-bin/:id', requireAuth, (req, res) => {
  const bin = db.readRecycleBin();
  const idx = bin.findIndex(p => p.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Not found' });

  const [project] = bin.splice(idx, 1);
  if (project.image && project.image.startsWith('/uploads/')) {
    fs.unlink(path.join(__dirname, project.image), () => {});
  }
  db.writeRecycleBin(bin);
  res.json({ ok: true });
});

// ════════════════════════════════════════════════════════════════════════════
// STATIC FILE SERVING
// ════════════════════════════════════════════════════════════════════════════

// Block direct access to data files and env
app.use('/data', (req, res) => res.status(403).end());
app.use((req, res, next) => {
  if (req.path.match(/\.env/)) return res.status(403).end();
  next();
});

// Block server-side source files from being served as static assets.
// Admin .html files are also blocked — they must go through the auth routes above.
const BLOCKED_PATHS = new Set(['/server.js', '/package.json', '/package-lock.json', '/CLAUDE.md', '/README.md']);
app.use((req, res, next) => {
  if (BLOCKED_PATHS.has(req.path)) return res.status(403).end();
  if (req.path.startsWith('/node_modules/')) return res.status(403).end();
  if (req.path.startsWith('/admin/') && req.path.endsWith('.html')) return res.status(403).end();
  next();
});

app.use(express.static(path.join(__dirname), {
  index:    'index.html',
  dotfiles: 'deny'
}));

// 404 — unknown routes
app.use((req, res) => {
  if (req.path.startsWith('/api/') || req.path.startsWith('/admin/')) {
    return res.status(404).json({ error: 'Not found' });
  }
  res.status(404).sendFile(path.join(__dirname, 'index.html'));
});

// Global error handler — prevents stack-trace leakage on unhandled errors
app.use((err, req, res, next) => { // eslint-disable-line no-unused-vars
  console.error('[ERROR]', err.message || err);
  if (req.path.startsWith('/api/')) {
    return res.status(500).json({ error: 'Internal server error' });
  }
  res.status(500).end();
});

app.listen(PORT, () => {
  console.log(`\n  Portfolio  →  http://localhost:${PORT}`);
  console.log(`  Admin      →  http://localhost:${PORT}/admin/login\n`);
});
