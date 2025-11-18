import cryptoJs from "crypto-js"

export const decrypt = (data, key) => {
    const bytes = cryptoJs.AES.decrypt(data, key);
    const decrypted = bytes.toString(cryptoJs.enc.Utf8);
    return JSON.parse(decrypted);
};
