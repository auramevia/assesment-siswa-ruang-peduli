## Aplikasi Pendataan Kondisi dan Dukungan Siswa

## Deskripsi Aplikasi

Aplikasi Pendataan Kondisi dan Dukungan Siswa merupakan aplikasi berbasis web yang digunakan untuk membantu sekolah dalam melakukan pendataan kondisi siswa.

Aplikasi ini memungkinkan siswa mengisi formulir kondisi diri dan memantau perkembangan pengajuan. Petugas sekolah dapat melihat data pengajuan, memperbarui status, serta memberikan pesan kepada siswa.

## Tujuan Aplikasi

1. Mempermudah proses pendataan kondisi siswa.
2. Membantu sekolah mengelola data pengajuan siswa.
3. Memudahkan siswa memantau status pengajuan.
4. Mendukung pengelolaan data secara terstruktur dan terkomputerisasi.


## Fitur Aplikasi

### 1. Fitur Siswa
- Login dan logout.
- Mengisi formulir kondisi siswa.
- Melihat riwayat pengajuan.
- Mengedit data pengajuan.
- Melihat status pengajuan.
- Melihat pesan dari petugas.

### 2. Fitur Petugas
- Login dan logout.
- Melihat dashboard petugas.
- Melihat seluruh data pengajuan siswa.
- Melihat detail pengajuan siswa.
- Memperbarui status pengajuan.
- Memberikan pesan kepada siswa.
- Melihat rekapitulasi pengajuan.
- Mengunduh laporan dalam format PDF.

### 3. Fitur Sistem
- Pembagian hak akses berdasarkan peran pengguna.
- Penyimpanan data menggunakan MySQL.
- Pencatatan aktivitas pengguna melalui audit log.
- Pembatasan akses data pengajuan berdasarkan kepemilikan akun.


## Teknologi yang Digunakan

| Teknologi | Kegunaan |
|---|---|
| HTML | Membuat struktur halaman web |
| CSS | Mengatur tampilan halaman web |
| JavaScript | Menjalankan logika aplikasi |
| Node.js | Menjalankan JavaScript di sisi server |
| Express.js | Mengelola routing dan request |
| EJS | Menampilkan halaman secara dinamis |
| MySQL | Menyimpan data aplikasi |
| bcrypt | Melakukan hashing password untuk keamanan akun pengguna |
| express-session | Mengelola sesi login pengguna |
| PDFKit | Membuat laporan PDF |
| mysql2 | Menghubungkan aplikasi Node.js dengan database MySQL |

## Struktur Folder

pendataan_kondisi_siswa/
│
├── akun.dummy/
│   └── akun.sql
│
├── config/
│   └── database.js
│
├── controllers/
│   ├── authController.js
│   ├── pengajuanController.js
│   └── petugasController.js
│
├── database/
│   └── skema.sql
│
├── middleware/
│   └── aksesPengguna.js
│
├── models/
│   ├── auditLog.js
│   └── pengajuan.js
│
├── public/
│   └── css/
│       └── main.css
│

├── views/
│   ├── auth/
│   │   └── login.ejs
│   │
│   ├── petugas/
│   │   ├── dashboardPetugas.ejs
│   │   ├── dataPengajuan.ejs
│   │   ├── detailPengajuan.ejs
│   │   └── rekapPengajuan.ejs
│   │
│   └── siswa/
│       ├── dashboard.ejs
│       ├── editpengajuan.ejs
│       ├── formulir.ejs
│       └── riwayat.ejs
│
├── .env
├── .gitignore
├── index.js
├── package.json
├── package-lock.json
├── password.js
└── README.md

## Akun Pengujian

Aplikasi ini memiliki dua jenis pengguna, yaitu siswa dan petugas sekolah. Keduanya memiliki hak akses dan fitur yang berbeda.

Berikut akun yang bisa digunakan untuk mencoba aplikasi:

| Nama Pengguna | Username | Role |
|---|---|---|
| Farras | Farrasaja | Siswa |
| Mevia | Meviaja | Siswa |
| Petugas Sekolah | petugasaja | Petugas |

Password menggunakan password yang sudah disiapkan pada database pengujian.

## Pengujian Aplikasi

Beberapa pengujian sudah dilakukan untuk memastikan fitur aplikasi berjalan sesuai fungsinya, antara lain:

1. Menguji login menggunakan username dan password.
2. Memastikan siswa hanya bisa mengakses halaman siswa.
3. Memastikan petugas hanya bisa mengakses halaman petugas.
4. Menguji pengiriman dan pengeditan formulir siswa.
5. Memastikan siswa tidak bisa mengakses pengajuan milik akun lain.
6. Menguji perubahan status dan pemberian pesan oleh petugas.
7. Menguji pencatatan aktivitas melalui audit log.
8. Menguji unduhan laporan dalam format PDF.
9. Memastikan catatan internal petugas tidak ditampilkan kepada siswa.

Pengujian dilakukan untuk memeriksa fungsi utama aplikasi sekaligus memastikan pembatasan akses berjalan dengan baik.
