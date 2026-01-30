import mysql from 'mysql2/promise';
import { dbConfig } from '../config/db.js';

async function checkOrphans() {
    const connection = await mysql.createConnection(dbConfig);
    try {
        console.log('--- Checking ORPHAN PHOTOS (post_id IS NULL) ---');
        const [orphans] = await connection.query('SELECT id, url, uploaded_at FROM photos WHERE post_id IS NULL ORDER BY id DESC LIMIT 10');
        console.log(JSON.stringify(orphans, null, 2));

        console.log('--- Checking RECENT POSTS ---');
        const [posts] = await connection.query('SELECT id, title, created_at FROM posts ORDER BY id DESC LIMIT 5');
        console.log(JSON.stringify(posts, null, 2));

    } catch (e) { console.error(e); }
    finally { await connection.end(); }
}

checkOrphans();
