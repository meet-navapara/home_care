import CryptoJS from "crypto-js";





const SECRET_KEY = '12345678901234567890123456789012';

const IV = '1234567890123456';
 
export function EncryptData(data) {

  const key = CryptoJS.enc.Utf8.parse(SECRET_KEY);

  const iv = CryptoJS.enc.Utf8.parse(IV);

  const encrypted = CryptoJS.AES.encrypt(JSON.stringify(data), key, {

    iv,

    mode: CryptoJS.mode.CBC,

    padding: CryptoJS.pad.Pkcs7

  });

  return encrypted.toString();

}

 