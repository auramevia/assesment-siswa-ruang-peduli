const bcrypt = require('bcrypt');

async function buatPassword() {
    const daftarPassword = [
        'ian123',
        'ura123',
        'Petugas123'
    ];

    for (const password of daftarPassword) {
        const hash = await bcrypt.hash(password, 10);

        console.log('\nPassword:', password);
        console.log('Hash:', hash);
    }
}

buatPassword();