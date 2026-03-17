const crypto = require('crypto');
const fs = require('fs');

// Hàm tạo cặp khóa
function generateKeyPair() {
    const { publicKey, privateKey } = crypto.generateKeyPairSync('rsa', {
        modulusLength: 2048,
        publicKeyEncoding: {
            type: 'pkcs1',
            format: 'pem'
        },
        privateKeyEncoding: {
            type: 'pkcs1',
            format: 'pem'
        }
    });

    // Lưu chìa khóa ra thành 2 file .pem
    fs.writeFileSync('rsa.key', privateKey);
    fs.writeFileSync('rsa.key.pub', publicKey);

    console.log('Tao khoa RSA thanh cong!');
}

generateKeyPair();
