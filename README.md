# Multi Karya Digital

Website company profile **Multi Karya Digital (CV Karya Multimedia)**. Situs ini statis (HTML, CSS, dan JS saja) dan di-hosting di GitHub Pages.

## Isi folder

| File | Isi |
|---|---|
| `index.html` | Halaman utama: profil, layanan, paket & harga (kalkulator), portofolio, testimoni, FAQ, kontak |
| `kebijakan-privasi.html` | Halaman Kebijakan Privasi |
| `assets/app.css` | CSS hasil build Tailwind (jangan diedit langsung) |
| `assets/app.js` | Menu mobile, animasi, kalkulator harga, dan form kontak via WhatsApp |
| `assets/fonts/` | Font Plus Jakarta Sans, disimpan sendiri tanpa CDN |
| `src/app.css` | Sumber CSS: warna, font, dan komponen |

## Mengubah isi

Buka `index.html` dengan editor teks, cari teks yang ingin diganti, simpan, lalu commit dan push. Situs akan diperbarui dalam 1–2 menit.

Yang perlu diganti dengan data asli:

- **Nomor WhatsApp:** cari `6281234567890` dan ganti semuanya dengan nomor Anda (format `62…`, tanpa `+` dan spasi).
- **Telepon, email, alamat:** cari `+62 812-3456-7890`, `halo@multikaryadigital.co.id`, dan `Jl. Contoh Raya`.
- **Legalitas:** cari `1234567890123` (NIB), `01.234.567.8-901.000` (NPWP), dan `No. 12, 2016` (akta).
- **Peta:** cari `Monumen%20Nasional` di URL Google Maps, ganti dengan alamat kantor (spasi ditulis `%20`).
- **Klien, testimoni, portofolio:** masih contoh. Ganti dengan data asli, atau hapus bagiannya.
- **Gambar portofolio:** simpan di folder `images/`, lalu ganti blok kerangka di bagian portofolio dengan
  `<img src="images/nama-file.jpg" alt="..." class="size-full object-cover">`.

**Ilustrasi hero:** saat ini memakai gambar sementara `images/hero.svg`. Setelah punya gambar dari ChatGPT:

1. Simpan sebagai `images/hero.png` (PNG dengan latar transparan, potret, sekitar 1024×1280).
2. Di `index.html`, cari `images/hero.svg` lalu ganti menjadi `images/hero.png`.

**Gambar di huruf O ("GO ONLINE"):** setiap O berisi ikon. Untuk memakai foto, ganti `<svg …>…</svg>` di dalam `<span class="hero-o …">` dengan `<img src="images/o-1.jpg" alt="">`. Gunakan gambar persegi, nanti otomatis dipotong bulat.

**Harga paket dan kalkulator** ada di dua tempat, dan keduanya harus diubah bersamaan:

1. Teks harga di kartu paket (cari `Rp2.300.000` dan seterusnya).
2. Data kalkulator di atribut `data-pricing="…"` pada elemen `id="hitung"`.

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
