const API_BASE = (location.hostname === 'localhost') ? 'http://localhost:5000/api' : '/api';

async function apiFetch(path, opts = {}) {
  const token = localStorage.getItem('token');
  const headers = opts.headers || {};
  if (token) headers['Authorization'] = `Bearer ${token}`;
  if (!(opts.body instanceof FormData)) headers['Content-Type'] = headers['Content-Type'] || 'application/json';
  const res = await fetch(API_BASE + path, { credentials: 'include', ...opts, headers });
  if (res.status === 401) { localStorage.removeItem('token'); location.href = '/pages/login.html'; throw new Error('Unauthorized'); }
  const text = await res.text();
  try { return JSON.parse(text); } catch { return text; }
}

function escapeHtml(s=''){ return String(s).replace(/[&<>'"]/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[m])); }

function showToast(msg, timeout = 3000) {
  let t = document.getElementById('_toast');
  if (!t) {
    t = document.createElement('div');
    t.id = '_toast';
    t.style.position = 'fixed';
    t.style.right = '20px';
    t.style.bottom = '20px';
    t.style.zIndex = 9999;
    document.body.appendChild(t);
  }
  const el = document.createElement('div');
  el.textContent = msg;
  el.style.background = 'rgba(0,0,0,0.75)';
  el.style.color = 'white';
  el.style.padding = '10px 14px';
  el.style.marginTop = '8px';
  el.style.borderRadius = '8px';
  t.appendChild(el);
  setTimeout(() => el.remove(), timeout);
}

export { apiFetch, escapeHtml, showToast };
