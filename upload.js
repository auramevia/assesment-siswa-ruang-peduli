
const multer = require('multer');
const path = require('path');

// Mengatur lokasi penyimpanan foto
const penyimpanan = multer.diskStorage({
    destination: (req, file, cb) => {
    cb(null, path.join(__dirname, '..', 'uploads'));
},

    filename: (req, file, cb) => {
        const namaFile = Date.now() + path.extname(file.originalname);
        cb(null, namaFile);
    }
});

// Memeriksa jenis file yang diunggah
const upload = multer({
    storage: penyimpanan,
    limits: {
        fileSize: 2 * 1024 * 1024
    },
    fileFilter: (req, file, cb) => {
        const jenisFile = /jpeg|jpg|png/;

        const sesuai = jenisFile.test(
            path.extname(file.originalname).toLowerCase()
        ) && jenisFile.test(file.mimetype);

        if (sesuai) {
            cb(null, true);
        } else {
            cb(new Error('File harus berupa JPG atau PNG.'));
        }
    }
});

module.exports = upload;
