import cryptoJs from "crypto-js"

export const decrypt = (data) => {
    const secret = process.env.ENCRYPTION_SECRET_KEY;
    const bytes = cryptoJs.AES.decrypt(data, secret);
    const decrypted = bytes.toString(cryptoJs.enc.Utf8);
    return JSON.parse(decrypted);
};
