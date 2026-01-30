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

// Helper to get next ordinal number
const getNextIconName = (ext) => {
    const files = fs.readdirSync(iconsDir);
    let max = 0;
    files.forEach(file => {
        const match = file.match(/^icon[_\s](\d+)\./);
        if (match) {
            const num = parseInt(match[1]);
            if (num > max) max = num;
        }
    });
    return `icon_${max + 1}${ext}`;
};

// Configure storage
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        // Allow dynamic path, fallback to iconsDir
        const dest = req.uploadPath ? req.uploadPath : iconsDir;
        if (!fs.existsSync(dest)) {
            fs.mkdirSync(dest, { recursive: true });
        }
        cb(null, dest);
    },
    filename: (req, file, cb) => {
        const ext = path.extname(file.originalname);
        // If not expecting icon, uses timestamp + original name for simplicity and uniqueness
        if (req.uploadPath) {
            let ext = path.extname(file.originalname).toLowerCase();
            if (!ext || ext === '.') {
                // Map mimetype to extension
                switch (file.mimetype) {
                    case 'image/jpeg': ext = '.jpg'; break;
                    case 'image/png': ext = '.png'; break;
                    case 'image/gif': ext = '.gif'; break;
                    case 'image/webp': ext = '.webp'; break;
                    case 'image/svg+xml': ext = '.svg'; break;
                    default: ext = ''; // keep empty or default?
                }
            }

            const nameWithoutExt = path.basename(file.originalname, ext);
            const safeName = nameWithoutExt.replace(/[^a-z0-9]/gi, '_').toLowerCase();
            const randomSuffix = Math.round(Math.random() * 1E9);
            cb(null, `img_${Date.now()}_${randomSuffix}_${safeName}${ext}`);
        } else {
            const filename = getNextIconName(ext);
            cb(null, filename);
        }
    }
});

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
