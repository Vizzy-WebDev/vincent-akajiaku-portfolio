'use strict';

// Verify session is still active on every admin page load
(async function checkAuth() {
  try {
    const res = await fetch('/api/auth/check');
    if (!res.ok) window.location.href = '/admin/login';
  } catch {
    window.location.href = '/admin/login';
  }
})();

// Builds the confirm dialog entirely with DOM methods — no innerHTML with user data
function showConfirmDialog(title, message, onConfirm, confirmLabel, isDanger) {
  confirmLabel = confirmLabel || 'Confirm';
  isDanger     = (isDanger === undefined) ? true : isDanger;

  const overlay = document.createElement('div');
  overlay.className = 'admin-modal-overlay';

  const modal = document.createElement('div');
  modal.className = 'admin-modal';

  const h3 = document.createElement('h3');
  h3.textContent = title;

  const p = document.createElement('p');
  // message is always a plain-text string; any user data must be pre-escaped by caller
  p.textContent = message;

  const actions = document.createElement('div');
  actions.className = 'admin-modal-actions';

  const cancelBtn = document.createElement('button');
  cancelBtn.className = 'admin-btn admin-btn-outline';
  cancelBtn.textContent = 'Cancel';

  const confirmBtn = document.createElement('button');
  confirmBtn.className = 'admin-btn ' + (isDanger ? 'admin-btn-danger' : 'admin-btn-primary');
  confirmBtn.textContent = confirmLabel;

  actions.appendChild(cancelBtn);
  actions.appendChild(confirmBtn);
  modal.appendChild(h3);
  modal.appendChild(p);
  modal.appendChild(actions);
  overlay.appendChild(modal);
  document.body.appendChild(overlay);

  requestAnimationFrame(function () { overlay.classList.add('visible'); });

  function close() { overlay.remove(); }
  cancelBtn.addEventListener('click', close);
  overlay.addEventListener('click', function (e) { if (e.target === overlay) close(); });
  confirmBtn.addEventListener('click', function () {
    close();
    onConfirm();
  });
}

function showToast(message, type) {
  type = type || 'success';
  const toast = document.createElement('div');
  toast.className = 'admin-toast admin-toast-' + type;
  toast.textContent = message;
  document.body.appendChild(toast);
  requestAnimationFrame(function () { toast.classList.add('visible'); });
  setTimeout(function () {
    toast.classList.remove('visible');
    setTimeout(function () { toast.remove(); }, 300);
  }, 3000);
}

function escHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function formatDate(iso) {
  return new Date(iso).toLocaleDateString('en-GB', {
    day: 'numeric', month: 'short', year: 'numeric'
  });
}
