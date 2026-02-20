import express from 'express';
import pool from '../config/db.js';

const router = express.Router();

// GET /api/search?q=...
router.get('/', async (req, res) => {
    try {
        const { q } = req.query;
        if (!q || !q.trim()) {
            return res.json({ posts: [], photos: [] });
        }

        const searchTerm = `%${q.trim()}%`;

        // Search posts
        const [posts] = await pool.query(
            `SELECT p.*, u.full_name as author_name
             FROM posts p
             LEFT JOIN users u ON p.author_id = u.id
             WHERE p.published_at <= NOW()
               AND (p.title LIKE ? OR p.content LIKE ? OR p.excerpt LIKE ?)
             ORDER BY p.published_at DESC
             LIMIT 20`,
            [searchTerm, searchTerm, searchTerm]
        );

        // Attach images to posts
        for (const post of posts) {
            const [photos] = await pool.query('SELECT * FROM photos WHERE post_id = ?', [post.id]);
            post.images = photos;
        }

        // Search photos by title/tags
        const [photos] = await pool.query(
            `SELECT * FROM photos
             WHERE title LIKE ? OR tags LIKE ?
             ORDER BY created_at DESC
             LIMIT 20`,
            [searchTerm, searchTerm]
        );

        res.json({ posts, photos });
    } catch (error) {
        console.error('Search error:', error);
        // If photos table doesn't have title/tags columns, just return posts
        try {
            const searchTerm = `%${req.query.q.trim()}%`;
            const [posts] = await pool.query(
                `SELECT p.*, u.full_name as author_name
                 FROM posts p
                 LEFT JOIN users u ON p.author_id = u.id
                 WHERE p.published_at <= NOW()
                   AND (p.title LIKE ? OR p.content LIKE ? OR p.excerpt LIKE ?)
                 ORDER BY p.published_at DESC
                 LIMIT 20`,
                [searchTerm, searchTerm, searchTerm]
            );
            for (const post of posts) {
                const [photos] = await pool.query('SELECT * FROM photos WHERE post_id = ?', [post.id]);
                post.images = photos;
            }
            res.json({ posts, photos: [] });
        } catch (err2) {
            res.status(500).json({ message: 'Search error', posts: [], photos: [] });
        }
    }
});

export default router;
