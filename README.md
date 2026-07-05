# 🎉 Happy Birthday Kamil — Luxury Celebration Website

Website ucapan ulang tahun premium untuk **Kamil**, dibuat dengan HTML, CSS, dan
JavaScript murni (tanpa framework, tanpa backend, tanpa database). Siap
di-host langsung di **GitHub Pages**.

## Struktur Project

```
/
├── index.html          → struktur seluruh halaman
├── style.css            → semua styling & animasi
├── script.js             → semua logika interaktif
├── lyrics.js              → data lirik untuk sinkronisasi karaoke
├── music/
│   └── birthday.mp3       → (kamu tambahkan sendiri)
├── assets/
│   ├── favicon.png         → ikon tab browser (sudah dibuat)
│   └── gallery/            → tempat menaruh foto galeri
└── README.md
```

> Catatan desain: background mewah (ballroom, golden lights, fireworks,
> night city, hotel, golden abstract) dibuat murni dengan CSS gradient agar
> tidak butuh file gambar besar dan tetap ringan/cepat dimuat. Jika kamu
> ingin menggantinya dengan foto asli, lihat bagian "Mengganti Background"
> di bawah.

## 1. Cara Menjalankan Website

Karena semua kode berbasis HTML/CSS/JS statis, cukup:

1. Buka folder project.
2. Klik dua kali `index.html`, atau buka lewat browser (Chrome/Firefox/Edge).

Untuk hasil terbaik (terutama agar audio & lirik tersinkron dengan baik),
disarankan menjalankan lewat local server sederhana, contoh:

```bash
# Python 3
python -m http.server 8000
# lalu buka http://localhost:8000
```

Ini karena beberapa browser membatasi fitur tertentu (misalnya membaca file
audio) saat dibuka langsung dari `file://`.

## 2. Cara Mengganti Musik

1. Siapkan file musik ulang tahunmu dalam format **MP3**.
2. Beri nama file tersebut **`birthday.mp3`**.
3. Masukkan ke folder `music/`, menggantikan file placeholder.
4. Selesai — pemutar musik di website otomatis akan membaca file ini.

Jika ingin nama file berbeda, ubah baris berikut di `index.html`:

```html
<audio id="audio" src="music/birthday.mp3" preload="metadata"></audio>
```

Ganti `music/birthday.mp3` dengan path file musikmu.

> Catatan kebijakan browser: musik akan otomatis diputar **setelah**
> pengunjung menekan tombol "Start Celebration" (segel emas di Hero
> Section). Ini wajib karena browser modern memblokir autoplay audio
> sebelum ada interaksi pengguna.

## 3. Cara Mengganti Lirik

Semua lirik disimpan terpisah di file **`lyrics.js`** agar mudah diedit
tanpa menyentuh kode lainnya.

Format setiap baris:

```js
{ time: 8, text: "Baris lirik di sini" },
```

- `time` → detik ke berapa baris ini mulai aktif (harus urut menaik & sesuai
  timestamp asli di file `birthday.mp3`).
- `text` → isi teks lirik yang ditampilkan.

Contoh lengkap:

```js
const LYRICS = [
  { time: 0,  text: "Happy birthday to you" },
  { time: 4,  text: "Happy birthday to you" },
  { time: 8,  text: "Happy birthday, dear Kamil" },
  { time: 13, text: "Happy birthday to you" },
];
```

Tips mencari timestamp: putar `birthday.mp3` di media player apa pun yang
menampilkan waktu berjalan, catat detik saat tiap baris mulai dinyanyikan,
lalu isi ke `lyrics.js`.

## 4. Cara Mengganti Foto (Galeri)

Section **Gallery** saat ini menampilkan 5 slide placeholder. Untuk
menggantinya dengan foto asli:

1. Simpan foto-fotomu di folder `assets/gallery/` (contoh: `foto1.jpg`,
   `foto2.jpg`, dst).
2. Di `index.html`, cari blok berikut di section `<section class="gallery">`:

```html
<figure class="gallery__slide is-active">
  <div class="gallery__placeholder">Foto 1<span>Ganti di <code>assets/gallery/</code></span></div>
</figure>
```

3. Ganti isi `<div class="gallery__placeholder">...</div>` dengan:

```html
<img src="assets/gallery/foto1.jpg" alt="Momen 1 bersama Kamil">
```

4. Ulangi untuk setiap slide (Foto 2, Foto 3, dst). Kamu bisa menambah atau
   mengurangi jumlah slide sesuai jumlah foto yang kamu punya — carousel dan
   dot indicator akan otomatis menyesuaikan.

## 5. Mengganti Background Scene (opsional)

Background section-section besar (ballroom, golden lights, dst) memakai
gradient CSS di `style.css`, pada bagian:

```css
.scene--ballroom{ background: ... }
.scene--goldlights{ background: ... }
```

Jika ingin memakai foto asli sebagai background, tambahkan file gambar ke
`assets/`, lalu ubah salah satu blok tersebut, contoh:

```css
.scene--ballroom{
  background: linear-gradient(rgba(0,0,0,.55), rgba(0,0,0,.55)),
              url("assets/ballroom.jpg") center/cover no-repeat;
}
```

## 6. Kustomisasi Cepat Lainnya

| Ingin ubah apa | Di mana |
|---|---|
| Nama & tanggal ulang tahun | `index.html` → section `.hero` |
| Ucapan/doa | `index.html` → section `.wishes` |
| Tahun & isi timeline | `index.html` → section `.memories` |
| Warna tema (gold/champagne/hitam) | `style.css` → variabel `:root` bagian atas |
| Font | `style.css` → variabel `--font-display`, `--font-serif`, `--font-ui` (dan link Google Fonts di `index.html`) |

## 7. Cara Deploy ke GitHub Pages

1. Buat repository baru di GitHub (bisa publik atau privat, tapi GitHub
   Pages gratis hanya untuk repo publik pada plan free).
2. Upload/push seluruh isi folder project ini (termasuk `music/birthday.mp3`
   dan foto galeri) ke repository tersebut.
   ```bash
   git init
   git add .
   git commit -m "Happy Birthday Kamil website"
   git branch -M main
   git remote add origin https://github.com/USERNAME/NAMA-REPO.git
   git push -u origin main
   ```
3. Di GitHub, buka repo → **Settings** → **Pages**.
4. Pada **Source**, pilih branch `main` dan folder `/ (root)`.
5. Klik **Save**. Tunggu 1–2 menit, GitHub akan memberi URL seperti:
   ```
   https://USERNAME.github.io/NAMA-REPO/
   ```
6. Buka URL tersebut — website siap dilihat dan dibagikan ke Kamil. 🎉

## Catatan Teknis

- Website memakai Google Fonts (Cinzel, Cormorant Garamond, Jost) via CDN,
  jadi membutuhkan koneksi internet saat dibuka. Jika ingin 100% offline,
  unduh font-font tersebut dan muat secara lokal lewat `@font-face` di
  `style.css`.
- Semua animasi (confetti, fireworks, sparkles, dust, ribbon, bokeh, light
  rays) dijalankan lewat satu canvas ringan di `script.js` agar tetap halus
  di perangkat low-end. Pengguna dengan pengaturan "reduce motion" aktif di
  perangkatnya akan otomatis mendapat versi dengan animasi minim.
- Struktur sudah responsif untuk Desktop, Laptop, Tablet, Android, dan
  iPhone (breakpoint utama di `style.css` bagian `RESPONSIVE`).

Selamat merayakan ulang tahun Kamil! ✨
