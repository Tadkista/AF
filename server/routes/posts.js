import { Router } from 'express';
import pool from '../db.js';

const router = Router();

// GET /api/posts — list posts with their photos, optional ?category=aktualnosci&limit=2
router.get('/', async (req, res) => {
    try {
        const { category, limit } = req.query;
        let sql = 'SELECT * FROM posts';
        const params = [];

        if (category) {
            sql += ' WHERE category = ?';
            params.push(category);
        }

        sql += ' ORDER BY created_at DESC';

        if (limit) {
            sql += ' LIMIT ?';
            params.push(parseInt(limit));
        }

        const [posts] = await pool.query(sql, params);

        // Fetch photos for each post
        const postIds = posts.map(p => p.id);
        let photosMap = {};

        if (postIds.length > 0) {
            const [photos] = await pool.query(
                `SELECT p.*, GROUP_CONCAT(k.name) AS keywords
                 FROM photos p
                 LEFT JOIN photo_keywords pk ON p.id = pk.photo_id
                 LEFT JOIN keywords k ON pk.keyword_id = k.id
                 WHERE p.post_id IN (?)
                 GROUP BY p.id`,
                [postIds]
            );

            for (const photo of photos) {
                if (!photosMap[photo.post_id]) photosMap[photo.post_id] = [];
                photosMap[photo.post_id].push({
                    ...photo,
                    keywords: photo.keywords ? photo.keywords.split(',') : [],
                });
            }
        }

        const postsWithPhotos = posts.map(post => ({
            ...post,
            photos: photosMap[post.id] || [],
        }));

        res.json(postsWithPhotos);
    } catch (err) {
        console.error('Error fetching posts:', err);
        res.status(500).json({ error: 'Błąd serwera' });
    }
});

// GET /api/posts/:id — single post with photos
router.get('/:id', async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM posts WHERE id = ?', [req.params.id]);
        if (rows.length === 0) {
            return res.status(404).json({ error: 'Post nie znaleziony' });
        }

        const [photos] = await pool.query(
            `SELECT p.*, GROUP_CONCAT(k.name) AS keywords
             FROM photos p
             LEFT JOIN photo_keywords pk ON p.id = pk.photo_id
             LEFT JOIN keywords k ON pk.keyword_id = k.id
             WHERE p.post_id = ?
             GROUP BY p.id`,
            [req.params.id]
        );

        res.json({
            ...rows[0],
            photos: photos.map(p => ({
                ...p,
                keywords: p.keywords ? p.keywords.split(',') : [],
            })),
        });
    } catch (err) {
        console.error('Error fetching post:', err);
        res.status(500).json({ error: 'Błąd serwera' });
    }
});

export default router;
