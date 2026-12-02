const cekLogin = (req, res, next) => {
    if (!req.session.user) {
        return res.redirect('/');
    }

    next();
};

const hanyaSiswa = (req, res, next) => {
    if (!req.session.user || req.session.user.role !== 'siswa') {
        return res.redirect('/');
    }

    next();
};

const hanyaPetugas = (req, res, next) => {
    if (!req.session.user || req.session.user.role !== 'petugas') {
        return res.redirect('/');
    }

    next();
};

module.exports = {
    cekLogin,
    hanyaSiswa,
    hanyaPetugas
};