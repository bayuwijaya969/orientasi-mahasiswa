// Fungsi pindah langkah
function pindahLangkah(no) {
  // Sembunyikan semua langkah
  document.querySelectorAll('.langkah').forEach(langkah => {
    langkah.classList.remove('aktif');
  });
  // Tampilkan langkah yang dipilih
  document.getElementById('langkah' + no).classList.add('aktif');
  // Scroll ke atas
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Ambil data dari penyimpanan
let dataPeserta = JSON.parse(localStorage.getItem('peserta')) || [];

// Tampilkan saat halaman dibuka
tampilkanData();

// === FORM PENDAFTARAN ===
document.getElementById('formulir').addEventListener('submit', function(e) {
  e.preventDefault();
  
  let nama = document.getElementById('nama').value;
  let nim = document.getElementById('nim').value;
  let prodi = document.getElementById('prodi').value;
  let sesi = document.getElementById('sesi').value;
  
  // Simpan data
  let pesertaBaru = { nama, nim, prodi, sesi };
  dataPeserta.push(pesertaBaru);
  localStorage.setItem('peserta', JSON.stringify(dataPeserta));
  
  // Pesan berhasil
  document.getElementById('pesan').innerHTML = '<p class="berhasil">✅ Pendaftaran berhasil! Terima kasih, ' + nama + '.</p>';
  
  // Reset form
  this.reset();
  
  // Perbarui tampilan
  tampilkanData();
});

// Tampilkan daftar peserta
function tampilkanData() {
  let wadah = document.getElementById('hasil');
  
  if (dataPeserta.length === 0) {
    wadah.innerHTML = '<p style="color:#888; font-style:italic;">Belum ada peserta. Jadilah yang pertama mendaftar di Langkah 3!</p>';
    return;
  }
  
  let tabel = '<table><tr><th>No</th><th>Nama</th><th>NIM</th><th>Program Studi</th><th>Kelompok Sesi</th></tr>';
  dataPeserta.forEach((p, i) => {
    tabel += `
      <tr>
        <td>${i + 1}</td>
        <td>${p.nama}</td>
        <td>${p.nim}</td>
        <td>${p.prodi}</td>
        <td>${p.sesi}</td>
      </tr>
    `;
  });
  tabel += '</table>';
  wadah.innerHTML = tabel;
}

// === CEK STATUS DENGAN NIM ===
document.getElementById('formCek').addEventListener('submit', function(e) {
  e.preventDefault();
  let cariNIM = document.getElementById('cekNIM').value.trim();
  
  let ditemukan = dataPeserta.find(p => p.nim === cariNIM);
  
  if (ditemukan) {
    document.getElementById('halamanCek').style.display = 'none';
    document.getElementById('halamanStatus').style.display = 'block';
    document.getElementById('infoNama').textContent = ditemukan.nama;
    document.getElementById('infoNIM').textContent = ditemukan.nim;
    document.getElementById('infoProdi').textContent = ditemukan.prodi;
    document.getElementById('infoSesi').textContent = ditemukan.sesi;
  } else {
    alert('NIM tidak ditemukan. Silakan daftar terlebih dahulu di Langkah 3.');
  }
});

// Tutup tampilan status
function tutupStatus() {
  document.getElementById('halamanCek').style.display = 'block';
  document.getElementById('halamanStatus').style.display = 'none';
  document.getElementById('cekNIM').value = '';
}