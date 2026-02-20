import { Router } from 'express';
import pool from '../db.js';

const router = Router();

// GET /api/photos — all photos with their keywords
router.get('/', async (req, res) => {
    try {
        const { keyword } = req.query;

        let sql = `
      SELECT p.*, GROUP_CONCAT(k.name) AS keywords
      FROM photos p
      LEFT JOIN photo_keywords pk ON p.id = pk.photo_id
      LEFT JOIN keywords k ON pk.keyword_id = k.id
    `;
        const params = [];

        if (keyword) {
            sql += ' WHERE k.name LIKE ?';
            params.push(`%${keyword}%`);
        }

        sql += ' GROUP BY p.id ORDER BY p.created_at DESC';

        const [rows] = await pool.query(sql, params);

        // Parse keywords string to array
        const photos = rows.map(row => ({
            ...row,
            keywords: row.keywords ? row.keywords.split(',') : [],
        }));

        res.json(photos);
    } catch (err) {
        console.error('Error fetching photos:', err);
        res.status(500).json({ error: 'Błąd serwera' });
    }
});

// GET /api/photos/:id — single photo with keywords
router.get('/:id', async (req, res) => {
    try {
        const [rows] = await pool.query(
            `SELECT p.*, GROUP_CONCAT(k.name) AS keywords
       FROM photos p
       LEFT JOIN photo_keywords pk ON p.id = pk.photo_id
       LEFT JOIN keywords k ON pk.keyword_id = k.id
       WHERE p.id = ?
       GROUP BY p.id`,
            [req.params.id]
        );

        if (rows.length === 0) {
            return res.status(404).json({ error: 'Zdjęcie nie znalezione' });
        }

        const photo = {
            ...rows[0],
            keywords: rows[0].keywords ? rows[0].keywords.split(',') : [],
        };

        res.json(photo);
    } catch (err) {
        console.error('Error fetching photo:', err);
        res.status(500).json({ error: 'Błąd serwera' });
    }
});

export default router;
