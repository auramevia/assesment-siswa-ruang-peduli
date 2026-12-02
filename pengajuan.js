const db = require('../config/database');
const simpanPengajuan = (data, callback) => {
    const sql = `
        INSERT INTO pengajuan
        (
            user_id,
            alamat,
            status_tinggal,
            kondisi_hunian,
            kondisi_keluarga,
            kondisi_ekonomi,
            foto
        )
        VALUES (?, ?, ?, ?, ?, ?, ?)
    `;

    const nilai = [
        data.user_id,
        data.alamat,
        data.status_tinggal,
        data.kondisi_hunian,
        data.kondisi_keluarga,
        data.kondisi_ekonomi,
        data.foto
    ];

    db.query(sql, nilai, callback);
};

const cariPengajuanSiswa = (user_id, callback) => {

    const sql = `
        SELECT
            id_pengajuan,
            user_id,
            alamat,
            status_tinggal,
            kondisi_hunian,
            kondisi_keluarga,
            kondisi_ekonomi,
            foto,
            status_pengajuan,
            pesan_siswa,
            created_at,
            updated_at
        FROM pengajuan
        WHERE user_id = ?
        ORDER BY created_at DESC, id_pengajuan DESC
    `;

    db.query(sql, [user_id], callback);
};

const ubahPengajuan = (id_pengajuan, user_id, data, callback) => {

    const sql = `
        UPDATE pengajuan
        SET
            alamat = ?,
            status_tinggal = ?,
            kondisi_hunian = ?,
            kondisi_keluarga = ?,
            kondisi_ekonomi = ?
        WHERE id_pengajuan = ?
        AND user_id = ?
    `;

    const nilai = [
        data.alamat,
        data.status_tinggal,
        data.kondisi_hunian,
        data.kondisi_keluarga,
        data.kondisi_ekonomi,
        id_pengajuan,
        user_id
    ];

    db.query(sql, nilai, callback);
};

const cariSemuaPengajuan = (callback) => {
    const sql = `
        SELECT
            pengajuan.id_pengajuan,
            users.nama,
            pengajuan.status_pengajuan,
            pengajuan.created_at
        FROM pengajuan
        JOIN users
        ON pengajuan.user_id = users.id_user
        ORDER BY pengajuan.created_at DESC
    `;

    db.query(sql, callback);
};

const cariDetailPengajuan = (id_pengajuan, callback) => {
    const sql = `
        SELECT
            pengajuan.*,
            users.nama,
            users.username
        FROM pengajuan
        JOIN users
        ON pengajuan.user_id = users.id_user
        WHERE pengajuan.id_pengajuan = ?
    `;

    db.query(sql, [id_pengajuan], callback);
};

const ubahStatusPengajuan = (id_pengajuan, data, callback) => {
    const sql = `
        UPDATE pengajuan
        SET
            status_pengajuan = ?,
            pesan_siswa = ?
        WHERE id_pengajuan = ?
    `;

    const nilai = [
        data.status_pengajuan,
        data.pesan_siswa,
        id_pengajuan
    ];

    db.query(sql, nilai, callback);
};

const cariSemuaDataPDF = (callback) => {
    const sql = `
        SELECT
            pengajuan.id_pengajuan,
            users.nama,
            pengajuan.alamat,
            pengajuan.status_tinggal,
            pengajuan.kondisi_hunian,
            pengajuan.kondisi_keluarga,
            pengajuan.kondisi_ekonomi,
            pengajuan.status_pengajuan,
            pengajuan.created_at
        FROM pengajuan
        JOIN users
        ON pengajuan.user_id = users.id_user
        ORDER BY pengajuan.created_at DESC
    `;

    db.query(sql, callback);
};

const hitungRekapPengajuan = (callback) => {
    const sql = `
        SELECT
            status_pengajuan,
            COUNT(*) AS jumlah
        FROM pengajuan
        GROUP BY status_pengajuan
    `;

    db.query(sql, callback);
};
// Mengirim fungsi agar bisa digunakan file lain
module.exports = {
    simpanPengajuan,
    cariPengajuanSiswa,
    ubahPengajuan,
    cariSemuaPengajuan,
    cariDetailPengajuan,
    ubahStatusPengajuan,
    cariSemuaDataPDF,
    hitungRekapPengajuan
};
