import mysql from 'mysql2/promise';
import { dbConfig } from '../config/db.js';

async function verifyColumnData() {
    const connection = await mysql.createConnection(dbConfig);
    try {
        console.log('--- Checking post.gallery_images content ---');
        const [posts] = await connection.query(`
            SELECT id, title, gallery_images 
            FROM posts 
            WHERE gallery_images IS NOT NULL 
            AND gallery_images != ''
            ORDER BY id DESC LIMIT 5
        `); // gallery_images should have JSON

        posts.forEach(p => {
            console.log(`Post #${p.id} (${p.title}): ${p.gallery_images}`);
        });

    } catch (e) { console.error(e); }
    finally { await connection.end(); }
}

verifyColumnData();
