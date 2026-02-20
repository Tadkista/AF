import multer from 'multer';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
// Icons folder in main project directory (two levels up from middleware)
const iconsDir = path.join(__dirname, '../../icons');

// Ensure icons directory exists
if (!fs.existsSync(iconsDir)) {
    fs.mkdirSync(iconsDir, { recursive: true });
}

// Configure storage
const storage = multer.memoryStorage();

// File filter (Images only)
const fileFilter = (req, file, cb) => {
    // Check mime type first
    const allowedMimes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp', 'image/svg+xml'];
    if (allowedMimes.includes(file.mimetype)) {
        return cb(null, true);
    }

    // Fallback to extension check if mime is generic binary (unlikely for images but possible)
    const allowedExts = /jpeg|jpg|png|gif|webp|svg/;
    const extname = allowedExts.test(path.extname(file.originalname).toLowerCase());

    if (extname) {
        return cb(null, true);
    }

    cb(new Error('Only images are allowed'));
};

const upload = multer({
    storage: storage,
    limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
    fileFilter: fileFilter
});

export default upload;
