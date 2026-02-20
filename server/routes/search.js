import { Router } from 'express';
import pool from '../db.js';

const router = Router();

// GET /api/search?q=... — search posts (title, content) and photos (keywords, caption)
router.get('/', async (req, res) => {
    try {
        const { q } = req.query;

        if (!q || q.trim().length === 0) {
            return res.json({ posts: [], photos: [] });
        }

        const searchTerm = `%${q.trim()}%`;

        // Search posts
        const [posts] = await pool.query(
            `SELECT * FROM posts
       WHERE title LIKE ? OR content LIKE ? OR summary LIKE ?
       ORDER BY created_at DESC
       LIMIT 20`,
            [searchTerm, searchTerm, searchTerm]
        );

        // Search photos by keyword name or caption
        const [photos] = await pool.query(
            `SELECT p.*, GROUP_CONCAT(k.name) AS keywords
       FROM photos p
       LEFT JOIN photo_keywords pk ON p.id = pk.photo_id
       LEFT JOIN keywords k ON pk.keyword_id = k.id
       WHERE p.caption LIKE ? OR k.name LIKE ?
       GROUP BY p.id
       ORDER BY p.created_at DESC
       LIMIT 20`,
            [searchTerm, searchTerm]
        );

        const photosWithKeywords = photos.map(row => ({
            ...row,
            keywords: row.keywords ? row.keywords.split(',') : [],
        }));

        res.json({ posts, photos: photosWithKeywords });
    } catch (err) {
        console.error('Error searching:', err);
        res.status(500).json({ error: 'Błąd wyszukiwania' });
    }
});

export default router;
