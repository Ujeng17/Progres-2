import { apiFetch, showToast } from './api.js';

export function requireAuth() {
  if (!localStorage.getItem('token')) {
    location.href = '/pages/login.html';
  }
}

export async function handleLogin(formEl) {
  const username = formEl.username.value.trim();
  const password = formEl.password.value;
  const role = formEl.role.value;
  if (!username || !password || !role) { showToast('Lengkapi data login'); return; }
  try {
    const data = await apiFetch('/auth/login', { method: 'POST', body: JSON.stringify({ username, password, role }) });
    localStorage.setItem('token', data.token);
    localStorage.setItem('user', JSON.stringify(data.user));
    if (data.user.role === 'admin') location.href = '/pages/admin/dashboard.html';
    else if (data.user.role === 'petugas') location.href = '/pages/petugas/dashboard.html';
    else location.href = '/pages/dashboard.html';
  } catch (err) {
    showToast(err.message || 'Gagal login');
  }
}

export function logout() {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  location.href = '/pages/login.html';
}
