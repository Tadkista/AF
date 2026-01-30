import express from 'express';
import { getPosts, getPost, createPost, updatePost, deletePost, deletePostImage } from '../controllers/postController.js';
import { verifyToken, checkPermission } from '../middleware/authMiddleware.js';

import upload from '../middleware/uploadMiddleware.js';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const galleryPath = path.join(__dirname, '../../public/img/gallery');

// Middleware to set upload path
const setGalleryUploadPath = (req, res, next) => {
    req.uploadPath = galleryPath;
    next();
};

const router = express.Router();

// Public routes
router.get('/', getPosts);
router.get('/:id', getPost);

// Protected routes
// Use upload.fields to handle multiple files
const uploadFields = upload.fields([
    { name: 'featuredImageFile', maxCount: 1 },
    { name: 'galleryImages', maxCount: 50 }
]);

router.post('/', verifyToken, checkPermission('can_create_posts'), setGalleryUploadPath, uploadFields, createPost);
router.put('/:id', verifyToken, setGalleryUploadPath, uploadFields, updatePost);
router.delete('/:id', verifyToken, deletePost);
router.delete('/:id/images/:imageId', verifyToken, deletePostImage);

export default router;
