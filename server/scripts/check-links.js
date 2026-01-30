import mysql from 'mysql2/promise';
import { dbConfig } from '../config/db.js';

async function checkLinks() {
    const connection = await mysql.createConnection(dbConfig);
    try {
        console.log('--- Checking PHOTO -> POST LINKS ---');
        const [rows] = await connection.query(`
            SELECT p.id AS photo_id, p.url, p.post_id, po.title 
            FROM photos p 
            LEFT JOIN posts po ON p.post_id = po.id 
            ORDER BY p.id DESC LIMIT 10
        `);

        rows.forEach(r => {
            console.log(`Photo #${r.photo_id}: ${r.url} -> Post #${r.post_id} (${r.title || 'NULL'})`);
        });

    } catch (e) { console.error(e); }
    finally { await connection.end(); }
}

checkLinks();
