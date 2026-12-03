<p align="center">
  <img src="./public/favicon.svg" alt="VisuaLab Logo" width="72" height="72" />
</p>

<h1 align="center">VisuaLab</h1>

<p align="center">
  <strong>Media Belajar Interaktif untuk Memahami Logika &amp; Algoritma Dasar Bahasa C</strong>
</p>

---

**VisuaLab** adalah platform belajar visual yang membantu mentor, asisten praktikum, dan mahasiswa baru memahami cara kerja program **Bahasa C** langkah demi langkah. Setiap materi dijelaskan lewat analogi dunia nyata, animasi perpindahan data yang halus, serta narasi bahasa Indonesia yang santai dan mudah dicerna di ruang kelas.

## Fitur Utama

- **6 Modul Dasar Bahasa C** yang mengikuti alur praktikum semester 1, lengkap dengan penanda baris kode yang sedang dijalankan.
- **Kontrol Langkah Fleksibel** — mentor bisa memutar otomatis, menjeda, **maju** atau **mundur satu langkah** kapan saja, mengatur kecepatan, hingga menggeser garis waktu ke langkah tertentu.
- **Mode Pengajar (Edit Kode Langsung)** — pengajar bebas menambahkan catatan di papan kode atau mengubah angka/data langsung di dalam kode Bahasa C agar animasi langsung ikut menyesuaikan.
- **Kotak Memori & Statistik Langsung** — memperlihatkan isi variabel yang berubah di setiap langkah beserta jumlah perbandingan, pertukaran, atau putaran yang terjadi.
- **Sorting Lengkap & Ukuran Data Fleksibel** — mendukung **Bubble Sort**, **Selection Sort**, dan **Insertion Sort** untuk urutan menaik (**Asc**) maupun menurun (**Desc**), lengkap dengan pengaturan jumlah data (`4` sampai `12`) dan tombol acak instan.
- **Efek Suara Interaktif** — bunyi halus yang mengikuti proses animasi agar suasana kelas lebih hidup (bisa dibisukan kapan saja).
- **Mode Terang & Gelap (Dark Mode)** — nyaman ditampilkan di proyektor kelas baik saat ruangan terang maupun gelap, dengan tampilan satu layar penuh tanpa perlu menggulir halaman.

## Materi yang Tersedia (Semester 1)

| No | Modul | Analogi Belajar | Yang Bisa Dicoba |
| :-: | :--- | :--- | :--- |
| 1 | **Conditional** (`if - else if - else`) | Gerbang Pemeriksaan Jalur | Ubah angka nilai (`0–100`) untuk melihat jalur predikat A, B, atau C |
| 2 | **Looping** (`for`, `while`, `do-while`) | Lintasan Lari Berputar & Gerbang Tiket | Bandingkan `for`, `while`, dan `do-while` (termasuk batas `N = 0`) |
| 3 | **Array** | Deretan Loker Bernomor Mulai dari `0` | Baca data, ubah isi loker, dan sisipkan data di tengah sambil melihat loker lain bergeser |
| 4 | **Sorting** | Mengurutkan Tinggi Balok | Pilih Bubble, Selection, atau Insertion Sort; mode Asc/Desc; atur jumlah balok & acak data |
| 5 | **Searching** | Tebak Angka di Deretan Kartu | Bandingkan pencarian satu-satu (Linear) dengan belah dua (Binary Search) |
| 6 | **Function** | Tumpukan Kartu Tugas | Lihat cara fungsi baru menumpuk di atas `main()`, ruang variabel lokalnya, dan pengiriman nilai `return` |

## Pintasan Keyboard untuk Mentor

| Tombol | Fungsi |
| :---: | :--- |
| `Spasi` | Mulai / Jeda animasi |
| `→` | Maju 1 langkah |
| `←` | Mundur 1 langkah |
| `R` | Ulang dari awal |
| `M` | Hidupkan / Matikan suara |

## Rencana Pengembangan (To-Do Modul Semester 2–3)

### Semester 2 — Algoritma Lanjutan & Memori
- [ ] **Pointer & Alamat Memori** — visualisasi alamat memori, panah penunjuk (`*` dan `&`), serta *pass by value* vs *pass by reference*
- [ ] **Rekursi (*Recursion*)** — tumpukan pemanggilan diri sendiri pada Faktorial dan Fibonacci
- [ ] **Struct & Array of Struct** — analogi kartu identitas / data mahasiswa tersusun rapi
- [ ] **Sorting Lanjutan** — visualisasi *Divide & Conquer* pada **Merge Sort** dan **Quick Sort**

### Semester 3 — Struktur Data
- [ ] **Linked List** (*Singly* & *Doubly*) — analogi gerbong kereta yang saling terhubung lewat penunjuk `next`/`prev`
- [ ] **Stack & Queue** — perbandingan *LIFO* (tumpukan piring) dan *FIFO* (antrean kasir) lengkap dengan `push`, `pop`, `enqueue`, dan `dequeue`
- [ ] **Binary Search Tree (BST)** — penyisipan, pencarian, serta penelusuran *Preorder*, *Inorder*, dan *Postorder*
- [ ] **Graph Traversal (BFS & DFS)** — analogi peta kota untuk melihat penjelajahan melebar dan mendalam
- [ ] **Hash Table** — analogi lemari arsip cepat beserta penanganan tabrakan data (*collision*)
