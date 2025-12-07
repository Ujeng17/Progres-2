import { apiFetch, showToast } from './api.js';
export async function submitReport(form) {
  const judul = form.judul.value.trim();
  const deskripsi = form.deskripsi.value.trim();
  const lokasi = form.lokasi.value.trim();
  if (!judul || !deskripsi) { showToast('Judul dan deskripsi wajib'); return; }
  try {
    await apiFetch('/reports', { method: 'POST', body: JSON.stringify({ judul, deskripsi, lokasi }) });
    showToast('Laporan terkirim');
    setTimeout(() => location.href = '/pages/riwayat.html', 800);
  } catch (err) { showToast(err.message || 'Gagal kirim laporan'); }
}
