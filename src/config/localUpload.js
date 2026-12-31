const fs = require('fs/promises');
const path = require('path');
const crypto = require('crypto');

const UPLOAD_ROOT = path.resolve(process.env.UPLOAD_ROOT || '/var/www/uploads');

const safeFolder = (folder) => {
  const normalized = String(folder || 'products').replace(/\\/g, '/').replace(/^\/+|\/+$/g, '');
  if (!normalized || normalized.split('/').some((part) => !part || part === '.' || part === '..')) {
    throw new Error('Invalid upload folder');
  }
  return normalized;
};

async function processAndSaveFile(buffer, folder = 'products', originalName = 'upload.bin') {
  if (!Buffer.isBuffer(buffer) || buffer.length === 0) throw new Error('Uploaded file is empty');

  const relativeFolder = safeFolder(folder);
  const extension = path.extname(originalName).toLowerCase().replace(/[^.a-z0-9]/g, '');
  const filename = `${Date.now()}-${crypto.randomBytes(10).toString('hex')}${extension}`;
  const destination = path.resolve(UPLOAD_ROOT, relativeFolder, filename);
  if (!destination.startsWith(`${UPLOAD_ROOT}${path.sep}`)) throw new Error('Invalid upload destination');

  await fs.mkdir(path.dirname(destination), { recursive: true });
  await fs.writeFile(destination, buffer, { flag: 'wx' });

  return {
    url: `/uploads/${relativeFolder}/${filename}`,
    public_id: `${relativeFolder}/${filename}`,
  };
}

const processAndSaveImage = (buffer, folder = 'products', originalName = 'upload.jpg') =>
  processAndSaveFile(buffer, folder, originalName);

module.exports = { UPLOAD_ROOT, processAndSaveFile, processAndSaveImage };
