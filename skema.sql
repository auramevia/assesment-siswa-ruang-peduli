CREATE DATABASE IF NOT EXISTS pendataan_kondisi_siswa;

USE pendataan_kondisi_siswa;

CREATE TABLE users (
    id_user INT AUTO_INCREMENT PRIMARY KEY,
    nama VARCHAR(100) NOT NULL,
    username VARCHAR(50) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role ENUM('siswa', 'petugas') NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE pengajuan (
    id_pengajuan INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    alamat TEXT NOT NULL,
    status_tinggal VARCHAR(100) NOT NULL,
    kondisi_hunian TEXT NOT NULL,
    kondisi_keluarga TEXT NOT NULL,
    status_pengajuan ENUM(
        'menunggu',
        'diproses',
        'selesai'
    ) DEFAULT 'menunggu',
    pesan_siswa TEXT NULL,
    catatan_internal TEXT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    CONSTRAINT fk_pengajuan_user
        FOREIGN KEY (user_id)
        REFERENCES users(id_user)
        ON DELETE CASCADE
);

CREATE TABLE audit_log (
    id_log INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NULL,
    aktivitas VARCHAR(100) NOT NULL,
    keterangan TEXT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_audit_user
        FOREIGN KEY (user_id)
        REFERENCES users(id_user)
        ON DELETE SET NULL
);
