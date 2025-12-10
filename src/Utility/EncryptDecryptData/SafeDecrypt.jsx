import { DecryptData } from "./DecryptData";

export function SafeDecrypt(value) {
  if (!value || typeof value !== "string") return value; // return as-is if null or not string

  try {
    const decrypted = DecryptData(value);

    // Optional: if you're expecting JSON, you can parse or validate here
    if (typeof decrypted === "string" || typeof decrypted === "object") {
      return decrypted;
    }

    return value; // fallback to original if decrypted is unexpected
  } catch (err) {
    return value; // just return original value without decrypting
  }
}
