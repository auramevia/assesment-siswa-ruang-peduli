const express = require('express');
const session = require('express-session');
const path = require('path');
require('dotenv').config();

// Memanggil controller autentikasi
const authController = require('./controllers/authController');

// Memanggil konfigurasi upload foto
const upload = require('./config/upload');

// Memanggil middleware akses pengguna
const aksesPengguna = require('./middleware/aksesPengguna');

// Memproses pengiriman formulir siswa
const pengajuanController = require('./controllers/pengajuanController');

// Memanggil controller petugas
const petugasController = require('./controllers/petugasController');

// Memanggil controller audit log
const auditLogController = require('./controllers/auditLogController');

const app = express();
const PORT = 3000;

// Mengatur tampilan EJS
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Membaca data dari form
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Mengakses file CSS, JavaScript, dan gambar
app.use(express.static(path.join(__dirname, 'public')));

// Mengatur session
app.use(session({
    secret: 'kunci-rahasia-aplikasi',
    resave: false,
    saveUninitialized: false
}));

// Menampilkan halaman login
app.get('/', (req, res) => {
    res.render('auth/login');
});

// Memproses login pengguna
app.post('/login', authController.login);

// Menampilkan halaman registrasi siswa
app.get('/register', (req, res) => {
    res.render('auth/register');
});

// Memproses registrasi siswa
app.post('/register', authController.register);

app.post(
    '/siswa/formulir',
    aksesPengguna.hanyaSiswa,
    upload.single('foto'),
    pengajuanController.kirimPengajuan
);

// Memproses logout pengguna
app.get('/logout', authController.logout);

// Menampilkan dashboard siswa
app.get('/siswa/dashboard', aksesPengguna.hanyaSiswa,pengajuanController.tampilDashboard);

// Menampilkan dashboard petugas
app.get('/petugas/dashboard',aksesPengguna.hanyaPetugas,petugasController.tampilDashboard);

// Menampilkan riwayat aktivitas pengguna
app.get(
    '/petugas/audit-log',
    aksesPengguna.hanyaPetugas,
    auditLogController.tampilAuditLog
);

// Menampilkan rekap pengajuan
app.get(
    '/petugas/rekap',
    aksesPengguna.hanyaPetugas,
    petugasController.tampilRekapPengajuan
);

// Mengunduh laporan pengajuan PDF
app.get(
    '/petugas/export-pdf',
    aksesPengguna.hanyaPetugas,
    petugasController.exportPDF
);

// Menampilkan data pengajuan siswa
app.get(
    '/petugas/pengajuan',
    aksesPengguna.hanyaPetugas,
    petugasController.tampilPengajuan
);

// Menampilkan detail pengajuan siswa
app.get(
    '/petugas/pengajuan/:id',
    aksesPengguna.hanyaPetugas,
    petugasController.tampilDetailPengajuan
);

// Menampilkan foto pendukung khusus petugas
app.get(
    '/petugas/foto/:namaFile',
    aksesPengguna.hanyaPetugas,
    (req, res) => {
        const fs = require('fs');
        const namaFile = path.basename(req.params.namaFile);
        const lokasiFoto = path.join(__dirname, 'uploads', namaFile);

        if (!fs.existsSync(lokasiFoto)) {
            return res.status(404).send('Foto tidak ditemukan.');
        }

        res.sendFile(lokasiFoto);
    }
);

// Menampilkan formulir kondisi siswa
app.get('/siswa/formulir', aksesPengguna.hanyaSiswa,(req, res) => {
    res.render('siswa/formulir');
});

// Menampilkan riwayat pengajuan siswa
app.get('/siswa/riwayat', aksesPengguna.hanyaSiswa,pengajuanController.tampilRiwayat);

// Menampilkan halaman edit pengajuan siswa
app.get(
    '/siswa/pengajuan/:id/edit',
    aksesPengguna.hanyaSiswa,
    pengajuanController.tampilEditPengajuan
);

// Memproses perubahan pengajuan siswa
app.post(
    '/siswa/pengajuan/:id/edit',
    aksesPengguna.hanyaSiswa,
    pengajuanController.prosesEditPengajuan
);

// Memproses perubahan pengajuan oleh petugas
app.post(
    '/petugas/pengajuan/:id/proses',
    aksesPengguna.hanyaPetugas,
    petugasController.prosesPengajuan
);

// Menjalankan server
app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
});