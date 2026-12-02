const db = require('../config/database');
const simpanLog = (data, callback) => {
    const sql = `
        INSERT INTO audit_log
        (user_id, aktivitas, keterangan)
        VALUES (?, ?, ?)
    `;

    const nilai = [
        data.user_id,
        data.aktivitas,
        data.keterangan
    ];

    db.query(sql, nilai, callback);
};

const cariSemuaLog = (callback) => {
    const sql = `
        SELECT
            audit_log.*,
            users.nama
        FROM audit_log
        LEFT JOIN users
        ON audit_log.user_id = users.id_user
        ORDER BY audit_log.created_at DESC
    `;

    db.query(sql, callback);
};

module.exports = {
    simpanLog,
    cariSemuaLog
};