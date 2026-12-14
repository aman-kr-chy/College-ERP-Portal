const cloudinary = require('cloudinary').v2;
const { CloudinaryStorage } = require('multer-storage-cloudinary');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
require('dotenv').config();

// Ensure local uploads directory exists
const uploadDir = process.env.VERCEL ? path.join('/tmp', 'uploads') : path.join(__dirname, '../uploads');
try {
  if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
  }
} catch (error) {
  console.warn('Could not create uploads directory - running in read-only environment');
}

let storage;

if (process.env.CLOUDINARY_CLOUD_NAME && process.env.CLOUDINARY_API_KEY) {
  // Use Cloudinary if configured
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
  });

  storage = new CloudinaryStorage({
    cloudinary: cloudinary,
    params: {
      folder: 'school-erp',
      allowedFormats: ['jpg', 'png', 'jpeg'],
      transformation: [{ width: 500, height: 500, crop: 'limit' }],
    },
  });
} else {
  // Fallback to local disk storage
  storage = multer.diskStorage({
    destination: function (req, file, cb) {
      cb(null, uploadDir);
    },
    filename: function (req, file, cb) {
      cb(null, Date.now() + path.extname(file.originalname));
    }
  });
}

// Anyone on the internet can post to the public admission form, so uploads are
// capped and restricted by type. Without this, a single request could fill the
// disk or store an executable/HTML payload that is later served back.
const IMAGE_TYPES = /^image\/(jpeg|png|webp)$/;
const DOC_TYPES = /^(image\/(jpeg|png|webp)|application\/pdf)$/;

const fileFilter = (allowed) => (req, file, cb) => {
  if (allowed.test(file.mimetype)) return cb(null, true);
  cb(new Error(`Unsupported file type: ${file.mimetype}`));
};

const upload = multer({
  storage: storage,
  limits: { fileSize: 5 * 1024 * 1024, files: 1 },
  fileFilter: fileFilter(IMAGE_TYPES),
});

let storageAny;
if (process.env.CLOUDINARY_CLOUD_NAME && process.env.CLOUDINARY_API_KEY) {
  storageAny = new CloudinaryStorage({
    cloudinary: cloudinary,
    params: {
      folder: 'school-erp-docs',
      resource_type: 'auto'
    },
  });
} else {
  storageAny = multer.diskStorage({
    destination: function (req, file, cb) {
      cb(null, uploadDir);
    },
    filename: function (req, file, cb) {
      cb(null, Date.now() + '-' + Math.round(Math.random() * 1E9) + path.extname(file.originalname));
    }
  });
}

const uploadAny = multer({
  storage: storageAny,
  limits: { fileSize: 10 * 1024 * 1024, files: 8 },
  fileFilter: fileFilter(DOC_TYPES),
});

module.exports = { cloudinary, upload, uploadAny };
