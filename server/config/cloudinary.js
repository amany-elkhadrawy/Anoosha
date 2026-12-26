const multer = require("multer");
const { CloudinaryStorage } = require("multer-storage-cloudinary");
const cloudinary = require("cloudinary").v2;

cloudinary.config({
  cloud_name: process.env.CLOUD_NAME,
  api_key: process.env.API_KEY,
  api_secret: process.env.API_SECRET,
});

const upload = (folder) => {
    const storage = new CloudinaryStorage({
        cloudinary: cloudinary,
        params: {
            folder: folder,
            allowed_formats: ["jpg", "jpeg", "png", "webp"],
        },
    });

    return multer({
        storage: storage,
        limits: { fileSize: 5 * 1024 * 1024 },
    });
};

module.exports = {upload,cloudinary};