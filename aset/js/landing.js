// --- 3. Pengaturan Tema (Terang / Gelap) ---
        const themeToggle = document.getElementById('themeToggle');
        const themeIcon = document.getElementById('themeIcon');
        const themeLabel = document.getElementById('themeLabel');

        function applyTheme(theme) {
            if (theme === 'dark') {
                document.documentElement.setAttribute('data-theme', 'dark');
                themeIcon.textContent = '☀️';
                themeLabel.textContent = 'Terang';
            } else {
                document.documentElement.removeAttribute('data-theme');
                themeIcon.textContent = '🌙';
                themeLabel.textContent = 'Gelap';
            }
            try { localStorage.setItem('belajarpas-theme', theme); } catch (e) {}
        }

        themeToggle.addEventListener('click', () => {
            const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
            applyTheme(isDark ? 'light' : 'dark');
        });

        // Inisialisasi tema tersimpan
        let savedTheme; try { savedTheme = localStorage.getItem('belajarpas-theme'); } catch (e) {}
        if (savedTheme === 'dark') applyTheme('dark');

        function scrollToPreview() {
            document.getElementById('vakPreview').scrollIntoView({ behavior: 'smooth' });
        }

function bukaBeli() {
  document.getElementById('pesanKupon').textContent = '';
  document.getElementById('pesanBeli').textContent = '';
  document.getElementById('beli').showModal();
}
document.getElementById('formKupon').addEventListener('submit', e => {
  e.preventDefault();
  const kode = document.getElementById('kupon').value.trim().toLowerCase();
  if (kode === 'prakteklokeraidev') {
    try { sessionStorage.setItem('bp-akses', '1'); } catch (err) {}
    location.href = 'aplikasi/index.html#akses';
  } else {
    document.getElementById('pesanKupon').textContent = kode ? 'Kupon tidak cocok. Cari kupon dulu atau beli dengan diskon 50%.' : 'Masukkan kode kupon dulu.';
  }
});
document.getElementById('tombolBeli').addEventListener('click', () => {
  document.getElementById('pesanBeli').textContent = 'Ini simulasi: pembayaran belum tersedia dan tidak ada uang yang ditarik.';
});
