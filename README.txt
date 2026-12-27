RAFYAN — PORTOFOLIO VERSI 3

CARA MEMBUKA
1. Ekstrak ZIP.
2. Buka folder rafyan-portfolio-v3.
3. Buka index.html menggunakan Chrome atau browser lain.

PERUBAHAN
- Seluruh teks utama menggunakan bahasa Indonesia.
- Foto profil Rafyan sudah disertakan di assets/foto-rafyan.jpg dan ditampilkan utuh (object-fit: contain, tidak dipotong).
- Efek Liquid Glass diterapkan pada navigasi, kartu, panel, tombol ikon, dan bagian dukungan.
- Animasi tulisan/kartu muncul satu per satu ketika halaman digulir.
- Dua kartu karya berdampingan di laptop/desktop dan bertumpuk rapi di HP.
- Ikon sosial media saja, tanpa tulisan.
- Navigasi HP juga menggunakan panel Liquid Glass transparan.

GANTI TAUTAN
Di index.html, cari href="#" untuk Instagram, TikTok, dan GitHub. Ganti dengan alamat akun asli.
Ganti rafyan@example.com dengan email aktif pada tombol dukungan dan ikon email.

FOTO KARYA
Untuk mengganti gambar pratinjau proyek, ubah isi elemen .work-preview pada masing-masing kartu dengan tag img, lalu gunakan CSS:
.work-preview img { width:100%; height:100%; object-fit:contain; }
Dengan contain, gambar rasio lebar/tinggi berbeda tetap terlihat utuh dan tidak terpotong.
