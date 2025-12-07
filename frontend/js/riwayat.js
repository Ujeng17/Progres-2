import { apiFetch, escapeHtml } from './api.js';
export async function loadRiwayat(containerId) {
  const container = document.getElementById(containerId);
  container.innerHTML = '';
  try {
    const daftar = await apiFetch('/reports/my');
    if (!Array.isArray(daftar) || daftar.length === 0) {
      container.innerHTML = '<div class="glass p-6">Belum ada laporan</div>';
      return;
    }
    daftar.forEach(l => {
      const statusColor = l.status === 'Selesai' ? 'text-green-400' : 'text-yellow-300';
      container.insertAdjacentHTML('beforeend', `
        <article class="glass p-5 rounded-xl">
          <h3 class="font-semibold">${escapeHtml(l.judul)}</h3>
          <p class="text-sm text-gray-400">${escapeHtml(l.lokasi || '')} • ${new Date(l.created_at).toLocaleString()}</p>
          <p class="${statusColor} mt-2">Status: ${escapeHtml(l.status)}</p>
        </article>
      `);
    });
  } catch (err) {
    container.innerHTML = '<div class="glass p-6">Gagal memuat laporan</div>';
  }
}
