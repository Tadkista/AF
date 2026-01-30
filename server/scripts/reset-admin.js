import mysql from 'mysql2/promise';
import { dbConfig } from '../config/db.js';
import bcrypt from 'bcryptjs';

async function reset() {
    const connection = await mysql.createConnection(dbConfig);
    const hash = await bcrypt.hash('secret123', 10);
    await connection.query('UPDATE users SET password_hash = ? WHERE username = ?', [hash, 'admin']);
    console.log('Admin password reset to: secret123');
    await connection.end();
}
reset();
