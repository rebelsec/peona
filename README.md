# peona.id

Website statis PEONA. Tidak perlu proses build: unggah isi folder ini apa adanya.

- `index.html`: halaman utama berbahasa Inggris (`peona.id`).
- `id/index.html`: halaman berbahasa Indonesia (`peona.id/id/`). Setiap perubahan isi perlu dilakukan di kedua halaman.
- `404.html`: tampil kalau alamat halaman salah.
- `sitemap.xml`, `robots.txt`: petunjuk untuk Google.
- `_config.yml`: daftar file yang tidak ikut tayang di GitHub Pages.
- `css/style.css`: tampilan.
- `js/main.js`: menu, bahasa, galeri, gerak, dan formulir WhatsApp. Nomor WhatsApp ada di baris `const WA`.
- `js/kuku.js`: gambar kuku di bagian "Rancang set Anda".
- `js/satin.js`: kain satin yang bergerak di pembuka.
- `js/gsap.min.js`, `js/ScrollTrigger.min.js`: pustaka gerak GSAP.
- `assets/karya/`: foto yang tampil. Versi `-kecil` untuk HP, `potong-*` tanpa latar.
- `client/`: foto asli klien. Tidak ikut terunggah karena ada di `.gitignore`.
- `_panduan/IDENTITAS-PEONA.md`: acuan merek PEONA.
- `_versi-lama/`: halaman sebelum desain ulang.

## Yang perlu diisi

- Harga: cari `HARGA` di kedua halaman, hapus tanda komentarnya, lalu isi angkanya.
- Alamat studio: cari `ALAMAT` di kedua halaman.
- Jam buka tertulis dua kali di tiap halaman: di data terstruktur bagian atas dan di bagian "Buat janji". Kalau jam tutup berubah, ubah juga `TUTUP` di `js/main.js`.

## Boleh dihapus

Sudah tidak dipakai: `assets/homepage.mp4`, `assets/*.avif`, `assets/favicon.svg`, `assets/og-peona.webp`, `assets/logo-kata.webp`, `assets/Untitled (512 x 512 px).png`, `assets/fonts/belleza-*`, `assets/fonts/figtree-*`, `assets/karya/titik-1*`, `natal-*`, `proses-*`, `mauve-*`, `makro-*`, `susu-2*`, `titik-3*`, dan `robot.txt`.
