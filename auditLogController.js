const auditLog = require('../models/auditLog');
const tampilAuditLog = (req, res) => {

    auditLog.cariSemuaLog((err, hasil) => {

        if (err) {
            console.error('Gagal mengambil audit log:', err);
            return res.send('Gagal mengambil riwayat aktivitas.');
        }

        res.render('petugas/auditLog', {
            daftarLog: hasil
        });
    });
};

module.exports = {
    tampilAuditLog
};
