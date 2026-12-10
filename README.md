# Multi Karya Digital

Website company profile **Multi Karya Digital (CV Multi Karya Kencana)**. Situs ini statis (HTML, CSS, dan JS saja) dan di-hosting di GitHub Pages.

## Isi folder

| File | Isi |
|---|---|
| `index.html` | Halaman utama: profil, layanan, paket & harga (kuis "Cari paket yang pas"), portofolio, FAQ, kontak |
| `kebijakan-privasi.html` | Halaman Kebijakan Privasi |
| `assets/app.css` | CSS hasil build Tailwind (jangan diedit langsung) |
| `assets/app.js` | Menu mobile, animasi, kuis rekomendasi paket, dan form kontak via WhatsApp |
| `assets/fonts/` | Font Plus Jakarta Sans, disimpan sendiri tanpa CDN |
| `src/app.css` | Sumber CSS: warna, font, dan komponen |

## Mengubah isi

Buka `index.html` dengan editor teks, cari teks yang ingin diganti, simpan, lalu commit dan push. Situs akan diperbarui dalam 1–2 menit.

Yang perlu diganti dengan data asli:

- **Nomor WhatsApp:** `6283829886861` (utama, dipakai di semua tombol) dan `6285545273945` (nomor kedua di Kontak dan footer) (format `62…`, tanpa `+` dan spasi). Untuk mengganti, cari angka itu dan ganti semuanya.
- **Telepon dan email:** sudah memakai data resmi dari NIB (`cvmultikaryakencana@gmail.com`). Alamat kantor: Jl. Kampus STAN No. 77, Jurang Mangu Timur, Pondok Aren, Tangerang Selatan.
- **Legalitas:** SK Kemenkumham, NIB, dan NPWP sudah berisi data asli CV Multi Karya Kencana. Ubah di kartu legalitas pada bagian Tentang jika ada perubahan.
- **Peta:** URL Google Maps di bagian Kontak mencari `Jl. Kampus STAN No. 77, Jurang Mangu Timur`. Ganti dengan alamat yang lebih tepat jika perlu (spasi ditulis `%20`).
- **Klien:** baris "Dipercaya oleh" di hero berisi klien asli. Bagian testimoni dihapus sampai ada kutipan asli dari klien.
- **Portofolio:** berisi proyek asli (Creathink Fest Preneur, Desa Sukasari, Zanki Dausat Flower, Informia, Desa Cibetok, dan arsip PMII Komfuspertum). Untuk menambah proyek, salin satu kartu `<article>` di bagian portofolio, lalu simpan screenshot-nya di `images/`.

**Ilustrasi hero:** `images/hero.webp` (latar transparan, potret). Untuk menggantinya, timpa file itu dengan gambar baru berukuran sama, atau ubah `src`, `width`, dan `height` pada `<img>` di bagian hero `index.html`.

**Maskot dan stiker:** karakter berkepala monitor muncul di Harga (`images/maskot-harga.webp`, mengintip di atas kuis), FAQ (`maskot-faq.webp`), dan Kontak (`maskot-kontak.webp`, di belakang form). Stiker `stiker-kursor`, `stiker-mug` (pita kuning), `stiker-tombol` (Layanan), dan `stiker-kurung` (Portofolio). Semua berlatar transparan. Untuk mengganti, timpa file dengan gambar transparan berproporsi mirip.

**Ikon Layanan:** `images/ikon-*.webp` (256×256, transparan), satu per kartu layanan. **Banner ajakan** sebelum FAQ memakai `images/meja-kerja.webp` (desktop, latar penuh) dan `images/meja-kerja-hp.webp` (HP, di bawah teks). **Lelehan cat** di tepi atas Layanan dan Kontak: `images/lelehan-biru.webp` dan `images/lelehan-kuning.webp` (diulang mendatar).

**Benda 3D kartu dan ikon tombol:** `images/kartu-*.webp` (piala, magnet, kasir, perisai, lampu, pesawat) menempel di pojok kartu harga, kuis, dan form. `images/tombol-*.webp` (panah, chat, pesawat, roket) adalah ikon di dalam tombol.

**Gambar di huruf O ("GO ONLINE"):** `images/o-ketik.webp` dan `images/o-kursor.webp`. Gunakan gambar persegi (sekitar 360×360), nanti otomatis dipotong bulat.

**Harga paket** ada di dua tempat, dan keduanya harus diubah bersamaan:

1. Teks di kartu paket, Paket Rawat, dan fitur tambahan (cari `Rp3.500.000` dan seterusnya).
2. Data kuis di atribut `data-quiz="…"` pada elemen `id="cari-paket"` (harga paket dan Paket Rawat dalam rupiah, tanpa titik).

## Kalau menambah class Tailwind baru

`assets/app.css` hanya berisi class yang sudah dipakai. Kalau Anda menambah class baru di HTML, build ulang CSS-nya:

```bash
npm install
npm run build
```

Untuk mengedit sambil melihat hasilnya langsung, jalankan `npm run dev`.

## Form kontak

GitHub Pages tidak punya server, jadi form kontak **tidak menyimpan pesan**. Saat pengunjung menekan *Kirim via WhatsApp*, WhatsApp terbuka dengan pesan yang sudah terisi (nama, email, layanan, dan isi pesan) ke nomor perusahaan.

## Menampilkan di GitHub Pages

1. Buka repo di GitHub, lalu masuk ke **Settings → Pages**.
2. Di **Build and deployment**, set **Source** ke *Deploy from a branch*.
3. Pilih **Branch** `main` dengan folder `/ (root)`, lalu klik **Save**.
4. Tunggu 1–2 menit. Situs tampil di `https://fajri2301.github.io/multikaryadigital/`.

**Domain sendiri (opsional):** di Settings → Pages → *Custom domain*, isi misalnya `multikaryadigital.co.id`. Lalu, di pengelola DNS domain, buat record `CNAME` `www` → `fajri2301.github.io`, atau record `A` ke IP GitHub Pages. Setelah itu centang **Enforce HTTPS**.
