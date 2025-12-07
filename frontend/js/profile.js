import { apiFetch, showToast } from './api.js';
export async function saveProfile(form) {
  const nama = form.nama.value.trim();
  const nik = form.nik.value.trim();
  const alamat = form.alamat.value.trim();
  try {
    await apiFetch('/users/me', { method: 'PUT', body: JSON.stringify({ full_name: nama, nik, alamat }) });
    showToast('Profil diperbarui');
  } catch (err) { showToast(err.message || 'Gagal menyimpan'); }
}
