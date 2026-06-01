(function () {
  'use strict';

  function buildCard(project) {
    const article = document.createElement('article');
    article.className = 'project-card glass-card fade-in';
    article.dataset.cat = project.category;

    // Image wrapper
    const imgWrap = document.createElement('div');
    imgWrap.className = 'project-card-img';
    if (project.image) {
      const img = document.createElement('img');
      img.src = project.image;
      img.alt = project.title;
      img.loading = 'lazy';
      if (project.imagePosition) img.style.objectPosition = project.imagePosition;
      imgWrap.appendChild(img);
    }

    // Body
    const body = document.createElement('div');
    body.className = 'project-card-body';

    const label = document.createElement('span');
    label.className = 'label-mono';
    label.textContent = project.categoryLabel || project.category;

    const h3 = document.createElement('h3');
    h3.textContent = project.title;

    const desc = document.createElement('p');
    const full = project.description || '';
    desc.textContent = full.length > 120 ? full.slice(0, 120) + '…' : full;

    body.appendChild(label);
    body.appendChild(h3);
    body.appendChild(desc);

    if (project.link) {
      const a = document.createElement('a');
      a.href = project.link;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.className = 'btn-outline';
      a.style.cssText = 'margin-top:0.75rem;display:inline-flex;align-items:center;gap:0.4rem;font-size:0.8125rem;';
      a.textContent = 'View Project ';
      const icon = document.createElement('i');
      icon.className = 'fas fa-external-link-alt project-arrow';
      a.appendChild(icon);
      body.appendChild(a);
    }

    article.appendChild(imgWrap);
    article.appendChild(body);
    return article;
  }

  async function loadProjects() {
    var grid        = document.getElementById('projectsGrid');
    var previewGrid = document.getElementById('projectsPreviewGrid');
    var emptyEl     = document.getElementById('projectsEmpty');
    var previewEmpty = document.getElementById('projectsPreviewEmpty');

    if (!grid && !previewGrid) return;

    var projects;
    try {
      var res = await fetch('/api/projects');
      if (!res.ok) throw new Error('fetch failed');
      projects = await res.json();
    } catch {
      // Relative fetch failed — might be Live Server or file:// preview.
      // Try the Express server directly on its default port.
      try {
        var res2 = await fetch('http://localhost:3000/api/projects');
        if (!res2.ok) throw new Error('fetch failed');
        projects = await res2.json();
      } catch {
        var offlineMsg = document.getElementById('projectsEmpty') || document.getElementById('projectsPreviewEmpty');
        if (offlineMsg) {
          offlineMsg.style.display = 'block';
          var pEl = offlineMsg.querySelector('p');
          if (pEl) pEl.textContent = 'Could not load projects — make sure the server is running (node server.js).';
        }
        return;
      }
    }

    // ── Full projects page ─────────────────────────────────────────────────
    if (grid) {
      if (!projects.length) {
        if (emptyEl) emptyEl.style.display = 'block';
      } else {
        if (emptyEl) emptyEl.style.display = 'none';
        grid.innerHTML = '';
        projects.forEach(function (p) {
          var card = buildCard(p);
          card.classList.add('visible');
          grid.appendChild(card);
        });

        // Re-initialise filter now that cards are in the DOM
        if (typeof initProjectsFilter === 'function') initProjectsFilter();
      }
    }

    // ── Homepage preview (3 most recent) ──────────────────────────────────
    if (previewGrid) {
      var preview = projects.slice(0, 3);
      if (!preview.length) {
        if (previewEmpty) previewEmpty.style.display = 'block';
      } else {
        if (previewEmpty) previewEmpty.style.display = 'none';
        previewGrid.innerHTML = '';
        preview.forEach(function (p) {
          var card = buildCard(p);
          card.classList.add('visible');
          previewGrid.appendChild(card);
        });
      }
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', loadProjects);
  } else {
    loadProjects();
  }
})();
