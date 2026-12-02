const db = require('../config/database');
const bcrypt = require('bcrypt');
const auditLog = require('../models/auditLog');
const login = (req, res) => {
    const { username, password } = req.body;
    const sql = 'SELECT * FROM users WHERE username = ?';

    db.query(sql, [username], async (err, hasil) => {

        if (err) {
            console.error('Kesalahan login:', err);
            return res.send('Terjadi kesalahan pada server.');
        }

        if (hasil.length === 0) {
            return res.send('Username atau password salah!');
        }

        const user = hasil[0];

        const cocok = await bcrypt.compare(password, user.password);

        if (!cocok) {
            return res.send('Username atau password salah!');
        }

        req.session.user = {
            id_user: user.id_user,
            nama: user.nama,
            username: user.username,
            role: user.role
        };

        auditLog.simpanLog({
            user_id: user.id_user,
            aktivitas: 'LOGIN',
            keterangan: `Pengguna ${user.username} berhasil login`
        }, (err) => {
            if (err) console.error('Gagal mencatat audit log:', err);
        });

        console.log('Session login:', req.session.user);

        if (user.role === 'siswa') {
            return res.redirect('/siswa/dashboard');
        }

        if (user.role === 'petugas') {
            return res.redirect('/petugas/dashboard');
        }

    });
};


const register = (req, res) => {
    const { nama, username, password, konfirmasi_password } = req.body;

    // Memeriksa kelengkapan data
    if (!nama || !username || !password || !konfirmasi_password) {
        return res.send('Semua kolom wajib diisi.');
    }

    // Memeriksa kesamaan password
    if (password !== konfirmasi_password) {
        return res.send('Konfirmasi password tidak cocok.');
    }

    // Memeriksa apakah username sudah digunakan
    const cekUsername = 'SELECT * FROM users WHERE username = ?';

    db.query(cekUsername, [username], async (err, hasil) => {
        if (err) {
            console.error('Gagal memeriksa username:', err);
            return res.send('Terjadi kesalahan pada server.');
        }

        if (hasil.length > 0) {
            return res.send('Username sudah digunakan.');
        }

        try {
            // Mengenkripsi password
            const hashPassword = await bcrypt.hash(password, 10);

            // Menyimpan akun baru sebagai siswa
            const sql = `
                INSERT INTO users (nama, username, password, role)
                VALUES (?, ?, ?, 'siswa')
            `;

            db.query(sql, [nama, username, hashPassword], (err, hasilSimpan) => {
                if (err) {
                    console.error('Gagal registrasi:', err);
                    return res.send('Registrasi gagal.');
                }

                // Membuat session pengguna baru
                req.session.user = {
                    id_user: hasilSimpan.insertId,
                    nama: nama,
                    username: username,
                    role: 'siswa'
                };

                // Mencatat aktivitas registrasi
                auditLog.simpanLog({
                    user_id: hasilSimpan.insertId,
                    aktivitas: 'REGISTRASI',
                    keterangan: `Siswa ${username} berhasil membuat akun`
                }, (logErr) => {
                    if (logErr) console.error('Gagal mencatat audit log:', logErr);
                });

                // Langsung masuk dashboard siswa
                res.redirect('/siswa/dashboard');
            });

        } catch (error) {
            console.error('Kesalahan registrasi:', error);
            res.send('Terjadi kesalahan saat membuat akun.');
        }
    });
};


const logout = (req, res) => {

    const user = req.session.user;

    req.session.destroy((err) => {

        if (err) {
            return res.send('Gagal keluar dari aplikasi.');
        }

        if (user) {
            auditLog.simpanLog({
                user_id: user.id_user,
                aktivitas: 'LOGOUT',
                keterangan: `Pengguna ${user.username} berhasil logout`
            }, (logErr) => {
                if (logErr) console.error('Gagal mencatat audit log:', logErr);
            });
        }

        res.redirect('/');
    });

};

module.exports = {
    login,
    register,
    logout
};
