<p align="center">
  <img src="./public/favicon.svg" alt="VisuaLab Logo" width="72" height="72" />
</p>

<h1 align="center">VisuaLab</h1>

<p align="center">
  <strong>Platform Web Interaktif Visualisasi Algoritma &amp; Logika Dasar Bahasa C untuk Praktikum Semester 1</strong>
</p>

---

**VisuaLab** dirancang khusus untuk membantu mentor/asisten praktikum menjelaskan konsep pemrograman dasar kepada mahasiswa baru melalui analogi dunia nyata, animasi perpindahan spasial yang mulus, kode **Bahasa C** baris demi baris, serta narasi berbahasa Indonesia sehari-hari.

## Fitur Utama

- **6 Modul Praktikum Bahasa C** dengan highlight baris aktif (`activeLine`) yang sinkron di setiap langkah.
- **Animasi Spasial Mulus (`framer-motion`)** — elemen balok, loker memori, kartu pencarian, dan tumpukan fungsi benar-benar meluncur dan bertukar posisi secara mulus baik saat **Maju** maupun **Mundur**.
- **Pre-Computed Execution Trace** — seluruh langkah eksekusi direkam di awal sehingga tombol *Step Forward*, *Step Backward*, dan *Slider Timeline* berjalan responsif tanpa *bug*.
- **Mode Pengajar (Edit Kode C)** — pengajar dapat mengedit kode Bahasa C langsung di papan kode (menambah catatan atau mengubah nilai variabel/array/operator perbandingan) dan menyinkronkannya langsung ke animasi visual.
- **Sorting Ascending & Descending + Ukuran Dinamis (`n`)** — mendukung **Bubble Sort**, **Selection Sort**, dan **Insertion Sort** untuk urutan `Asc ↑` maupun `Desc ↓`, dengan kontrol jumlah elemen `n = 4..12` yang terintegrasi penuh ke tombol `Acak`, `Terbalik`, dan `Hampir Urut`.
- **Efek Audio Edukatif (Web Audio API)** — suara lembut yang mengikuti tinggi balok/status kondisi untuk menghidupkan suasana kelas (dapat dibisukan kapan saja).
- **Dark Mode & Tata Letak Proyektor Tanpa Scroll** — tampilan 3 panel (*Papan Kode*, *Panggung Visual*, *Kotak Memori*) yang muat dalam satu layar desktop (`100vh`) dengan tema terang dan gelap.

## Daftar Modul Pembelajaran

| No | Modul | Analogi Visual | Fitur Interaktif |
| :-: | :--- | :--- | :--- |
| 1 | **Conditional** (`if - else if - else`) | Gerbang Pemeriksaan & Percabangan Jalur | Input nilai bebas (`0–100`) & preset predikat A/B/C |
| 2 | **Looping** (`for`, `while`, `do-while`) | Lintasan Lari Berputar & Gerbang Tiket | Pilih jenis loop & batas `N` (`0–5`, termasuk `N = 0` untuk demo `do-while`) |
| 3 | **Array** | Deretan Loker Memori Bernomor (`0..n-1`) | Mode **Baca**, **Ubah**, dan **Sisipkan** (animasi geser elemen ke kanan) |
| 4 | **Sorting** | Mengurutkan Tinggi Balok | **Bubble**, **Selection**, & **Insertion Sort**, mode **Asc/Desc**, ukuran `n = 4..12`, preset `Acak` / `Terbalik` / `Hampir Urut` |
| 5 | **Searching** | Tebak Angka di Deretan Kartu | **Linear** vs **Binary Search** dengan penunjuk `KIRI (Low)`, `MID`, `KANAN (High)`, ukuran `n = 4..12`, tombol cepat `Ada` / `Tidak Ada` |
| 6 | **Function** | Tumpukan Kartu Tugas (*Call Stack*) | Animasi *push/pop* fungsi, ruang variabel lokal terpisah, dan lencana nilai `return` |

## Pintasan Keyboard Mentor

Saat tidak sedang mengetik di kolom input atau editor kode:

| Tombol | Fungsi |
| :---: | :--- |
| `Spasi` | Play / Pause animasi otomatis |
| `→` | Maju 1 langkah (*Step Forward*) |
| `←` | Mundur 1 langkah (*Step Backward*) |
| `R` | Reset ke langkah awal |
| `M` | Aktifkan / bisukan efek audio |

## Tech Stack

- **React 18** + **Vite** (JavaScript murni / `.jsx`)
- **Tailwind CSS v4** (termasuk dukungan Dark Mode)
- **Framer Motion** (transisi `layout` & `AnimatePresence`)
- **Lucide React** (ikon antarmuka)
- **Web Audio API** (sintesis efek suara bawaan browser tanpa aset eksternal)

## Struktur Folder

```text
visualab/
├── public/
│   └── favicon.svg               # Ikon vektor V+L VisuaLab
├── src/
│   ├── components/
│   │   ├── layout/               # Navbar, VisuaLabLogo, Workspace, PlaybackBar
│   │   ├── panels/               # CodePanel (Bahasa C + Mode Pengajar), InspectorPanel, ExplanationBanner
│   │   └── visualizers/          # ConditionalViz, LoopingViz, ArrayViz, SortingViz, SearchingViz, FunctionStackViz
│   ├── engine/                   # Generator rekaman langkah (trace) murni untuk 6 modul
│   ├── hooks/
│   │   └── useTracePlayer.js     # Hook pengatur playback, step maju/mundur, dan kecepatan
│   ├── utils/                    # colorLegend, soundEngine, teacherCodeParser
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## Cara Menjalankan Secara Lokal

Pastikan **Node.js** (disarankan versi 18+) sudah terpasang.

```bash
# 1. Install dependensi
npm install

# 2. Jalankan server pengembangan
npm run dev

# 3. Build untuk produksi
npm run build
```

Buka URL lokal yang ditampilkan Vite di terminal (umumnya `http://localhost:5173`).
