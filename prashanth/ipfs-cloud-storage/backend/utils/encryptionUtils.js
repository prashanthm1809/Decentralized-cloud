import crypto from "crypto";
import dotenv from "dotenv";

dotenv.config();

const ALGORITHM = "aes-256-cbc";

// ensure a key exists
const SECRET = process.env.JWT_SECRET || "default_super_secret_key";

const SECRET_KEY = crypto
  .createHash("sha256")
  .update(SECRET)
  .digest();

// Generate file hash
export const generateFileHash = (buffer) => {
  return crypto.createHash("sha256").update(buffer).digest("hex");
};

// Encrypt buffer
export const encryptBuffer = (buffer) => {
  const iv = crypto.randomBytes(16);

  const cipher = crypto.createCipheriv(ALGORITHM, SECRET_KEY, iv);

  const encrypted = Buffer.concat([
    cipher.update(buffer),
    cipher.final()
  ]);

  return {
    iv: iv.toString("hex"),
    encryptedData: encrypted
  };
};

// Decrypt buffer
export const decryptBuffer = (encryptedBuffer, ivHex) => {
  const iv = Buffer.from(ivHex, "hex");

  const decipher = crypto.createDecipheriv(ALGORITHM, SECRET_KEY, iv);

  const decrypted = Buffer.concat([
    decipher.update(encryptedBuffer),
    decipher.final()
  ]);

  return decrypted;
};