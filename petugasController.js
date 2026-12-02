const PDFDocument = require('pdfkit');
const auditLog = require('../models/auditLog');
const tampilDashboard = (req, res) => {
    res.render('petugas/dashboardPetugas');
};
const tampilPengajuan = (req, res) => {
    const pengajuan = require('../models/pengajuan');

    pengajuan.cariSemuaPengajuan((err, hasil) => {
        if (err) {
            console.error('Gagal mengambil data:', err);
            return res.send('Gagal mengambil data pengajuan.');
        }

        res.render('petugas/dataPengajuan', {
            daftarPengajuan: hasil
        });
    });
};

const tampilDetailPengajuan = (req, res) => {
    const pengajuan = require('../models/pengajuan');

    const id = req.params.id;

    pengajuan.cariDetailPengajuan(id, (err, hasil) => {
        if (err) {
            console.error('Gagal mengambil detail:', err);
            return res.send('Gagal mengambil detail pengajuan.');
        }

        if (hasil.length === 0) {
            return res.send('Data pengajuan tidak ditemukan.');
        }

        res.render('petugas/detailPengajuan', {
            pengajuan: hasil[0]
        });
    });
};

const tampilRekapPengajuan = (req, res) => {
    const pengajuan = require('../models/pengajuan');

    pengajuan.hitungRekapPengajuan((err, hasil) => {
        if (err) {
            console.error('Gagal mengambil rekap:', err);
            return res.send('Gagal mengambil rekap pengajuan.');
        }

        res.render('petugas/rekapPengajuan', {
            daftarRekap: hasil
        });
    });
};

const prosesPengajuan = (req, res) => {
    const pengajuan = require('../models/pengajuan');

    const id = req.params.id;

    const data = {
        status_pengajuan: req.body.status_pengajuan,
        pesan_siswa: req.body.pesan_siswa
    };

    pengajuan.ubahStatusPengajuan(id, data, (err, hasil) => {
        if (err) {
            console.error('Gagal memperbarui pengajuan:', err);
            return res.send('Gagal memperbarui pengajuan.');
        }

        if (hasil.affectedRows === 0) {
            return res.send('Data pengajuan tidak ditemukan.');
        }

        auditLog.simpanLog({
            user_id: req.session.user.id_user,
            aktivitas: 'UBAH STATUS',
            keterangan: `Petugas mengubah status pengajuan ID ${id} menjadi ${data.status_pengajuan}`
        }, (logErr) => {
            if (logErr) console.error('Gagal mencatat audit log:', logErr);
        });

        res.redirect(`/petugas/pengajuan`);
    });
};

const exportPDF = (req, res) => {
    const pengajuan = require('../models/pengajuan');

    pengajuan.cariSemuaDataPDF((err, hasil) => {
        if (err) {
            console.error('Gagal membuat PDF:', err);
            return res.send('Gagal membuat laporan PDF.');
        }

        auditLog.simpanLog({
            user_id: req.session.user.id_user,
            aktivitas: 'DOWNLOAD PDF',
            keterangan: 'Petugas mengunduh laporan pengajuan siswa'
        }, (logErr) => {
            if (logErr) console.error('Gagal mencatat audit log:', logErr);
        });

        const doc = new PDFDocument({
            margin: 40,
            size: 'A4'
        });

        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader(
            'Content-Disposition',
            'attachment; filename="laporan-pengajuan-siswa.pdf"'
        );

        doc.pipe(res);

        doc.fontSize(18).text('LAPORAN PENGAJUAN SISWA', {
            align: 'center'
        });

        doc.moveDown();

        doc.fontSize(10).text(`Tanggal laporan: ${new Date().toLocaleDateString('id-ID')}`);

        doc.moveDown();

        hasil.forEach((item, index) => {
            doc.fontSize(11).text(`${index + 1}. ${item.nama}`);
            doc.fontSize(9).text(`Alamat: ${item.alamat}`);
            doc.text(`Status Tinggal: ${item.status_tinggal}`);
            doc.text(`Kondisi Hunian: ${item.kondisi_hunian}`);
            doc.text(`Kondisi Keluarga: ${item.kondisi_keluarga}`);
            doc.text(`Kondisi Ekonomi: ${item.kondisi_ekonomi}`);
            doc.text(`Status Pengajuan: ${item.status_pengajuan}`);
            doc.moveDown();
        });

        doc.end();
    });
};

module.exports = {
    tampilDashboard,
    tampilPengajuan,
    tampilDetailPengajuan,
    tampilRekapPengajuan,
    prosesPengajuan,
    exportPDF
};