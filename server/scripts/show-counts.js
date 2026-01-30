import mysql from 'mysql2/promise';
import { dbConfig } from '../config/db.js';

async function showCounts() {
    const connection = await mysql.createConnection(dbConfig);
    console.log("Weryfikacja relacji Post <-> Zdjęcia:");
    const [rows] = await connection.query(`
        SELECT p.id, p.title, COUNT(ph.id) as photo_count 
        FROM posts p 
        LEFT JOIN photos ph ON p.id = ph.post_id 
        GROUP BY p.id 
        ORDER BY p.id DESC LIMIT 5
    `);
    console.table(rows);
    await connection.end();
}
showCounts();
