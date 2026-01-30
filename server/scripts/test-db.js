import pool from '../config/db.js';

async function test() {
    try {
        console.log('Testing DB connection...');
        const [rows] = await pool.query('SELECT 1 as val');
        console.log('DB Connection OK:', rows);
        process.exit(0);
    } catch (e) {
        console.error('DB Error:', e);
        process.exit(1);
    }
}
test();
