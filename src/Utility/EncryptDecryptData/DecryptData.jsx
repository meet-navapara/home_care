import CryptoJS from "crypto-js";

const SECRET_KEY = "12345678901234567890123456789012";

const IV = "1234567890123456";

export function DecryptData(ciphertext) {
  const key = CryptoJS.enc.Utf8.parse(SECRET_KEY);
  const iv = CryptoJS.enc.Utf8.parse(IV);

  const decrypted = CryptoJS.AES.decrypt(ciphertext, key, {
    iv,
    mode: CryptoJS.mode.CBC,
    padding: CryptoJS.pad.Pkcs7,
  });

  const decryptedText = decrypted.toString(CryptoJS.enc.Utf8);
  return JSON.parse(decryptedText); // If you encrypted a JSON object
}
