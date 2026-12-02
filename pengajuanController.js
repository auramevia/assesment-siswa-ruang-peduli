const pengajuan = require('../models/pengajuan');

const auditLog = require('../models/auditLog');

const kirimPengajuan = (req, res) => {

    if (!req.session.user) {
        return res.redirect('/');
    }

    const data = {
        user_id: req.session.user.id_user,
        alamat: req.body.alamat,
        status_tinggal: req.body.status_tinggal,
        kondisi_hunian: req.body.kondisi_hunian,
        kondisi_keluarga: req.body.kondisi_keluarga,
        kondisi_ekonomi: req.body.kondisi_ekonomi,
        foto: req.file ? req.file.filename : null
    };

    if (
        !data.alamat ||
        !data.status_tinggal ||
        !data.kondisi_hunian ||
        !data.kondisi_keluarga
    ) {
        return res.send('Mohon lengkapi data formulir!');
    }

    pengajuan.simpanPengajuan(data, (err, hasil) => {

        if (err) {
            console.error('Gagal menyimpan pengajuan:', err);
            return res.send('Terjadi kesalahan saat menyimpan pengajuan.');
        }

        auditLog.simpanLog({
            user_id: req.session.user.id_user,
            aktivitas: 'KIRIM PENGAJUAN',
            keterangan: 'Siswa mengirim formulir pengajuan'
        }, (logErr) => {
            if (logErr) console.error('Gagal mencatat audit log:', logErr);
        });

        res.redirect('/siswa/dashboard?sukses=1');
            });
};


const tampilDashboard = (req, res) => {
    if (!req.session.user) {
        return res.redirect('/');
    }

    pengajuan.cariPengajuanSiswa(req.session.user.id_user, (err, hasil) => {

        if (err) {
            console.error('Gagal mengambil data pengajuan:', err);
            return res.send('Gagal mengambil data pengajuan.');
        }

        res.render('siswa/dashboard', {
            pesan: req.query.sukses,
            pengajuan: hasil[0] || null,
            riwayat: hasil
        });
    });
};

const tampilRiwayat = (req, res) => {

    if (!req.session.user) {
        return res.redirect('/');
    }

    pengajuan.cariPengajuanSiswa(req.session.user.id_user, (err, hasil) => {

        if (err) {
            console.error('Gagal mengambil riwayat:', err);
            return res.send('Gagal mengambil riwayat pengajuan.');
        }

        res.render('siswa/riwayat', {
            riwayat: hasil
        });
    });
};

const tampilEditPengajuan = (req, res) => {

    if (!req.session.user) {
        return res.redirect('/');
    }

    const id_pengajuan = req.params.id;

    pengajuan.cariPengajuanSiswa(req.session.user.id_user, (err, hasil) => {

        if (err) {
            console.error('Gagal mengambil data pengajuan:', err);
            return res.send('Gagal mengambil data pengajuan.');
        }

        const dataPengajuan = hasil.find(
            (item) => item.id_pengajuan == id_pengajuan
        );

        if (!dataPengajuan) {
            return res.send('Data pengajuan tidak ditemukan.');
        }

        res.render('siswa/editpengajuan', {
            pengajuan: dataPengajuan
        });
    });
};

const prosesEditPengajuan = (req, res) => {

    if (!req.session.user) {
        return res.redirect('/');
    }

    const id_pengajuan = req.params.id;

    const data = {
        alamat: req.body.alamat,
        status_tinggal: req.body.status_tinggal,
        kondisi_hunian: req.body.kondisi_hunian,
        kondisi_keluarga: req.body.kondisi_keluarga,
        kondisi_ekonomi: req.body.kondisi_ekonomi
    };

    if (
        !data.alamat ||
        !data.status_tinggal ||
        !data.kondisi_hunian ||
        !data.kondisi_keluarga
    ) {
        return res.send('Mohon lengkapi data formulir!');
    }

    pengajuan.cariPengajuanSiswa(req.session.user.id_user, (err, hasil) => {

        if (err) {
            console.error('Gagal memeriksa pengajuan:', err);
            return res.send('Terjadi kesalahan pada server.');
        }

        const ditemukan = hasil.find(
            (item) => item.id_pengajuan == id_pengajuan
        );

        if (!ditemukan) {
            return res.send('Data pengajuan tidak ditemukan.');
        }

        pengajuan.ubahPengajuan(
            id_pengajuan,
            req.session.user.id_user,
            data,
            (err) => {

                if (err) {
                    console.error('Gagal memperbarui pengajuan:', err);
                    return res.send('Gagal memperbarui data pengajuan.');
                }

                auditLog.simpanLog({
                    user_id: req.session.user.id_user,
                    aktivitas: 'EDIT PENGAJUAN',
                    keterangan: `Siswa mengubah pengajuan ID ${id_pengajuan}`
                }, (logErr) => {
                    if (logErr) console.error('Gagal mencatat audit log:', logErr);
                });

                res.redirect('/siswa/riwayat');
                            }
        );
    });
};

module.exports = {
    kirimPengajuan,
    tampilDashboard,
    tampilRiwayat,
    tampilEditPengajuan,
    prosesEditPengajuan
};