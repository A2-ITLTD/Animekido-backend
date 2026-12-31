// src/lib/localUpload.js
import fs from "fs/promises";
import path from "path";
import crypto from "crypto";

const UPLOAD_ROOT = process.env.UPLOAD_ROOT || "/var/www/uploads";

export async function processAndSaveImage(buffer, folder = "products") {
  const dir = path.join(UPLOAD_ROOT, folder);
  await fs.mkdir(dir, { recursive: true });
  const ext = ".jpg"; // or detect from mimetype
  const name = `${Date.now()}-${crypto.randomBytes(6).toString("hex")}${ext}`;
  await fs.writeFile(path.join(dir, name), buffer);
  return {
    url: `/uploads/${folder}/${name}`,
    public_id: `${folder}/${name}`,
  };
}
