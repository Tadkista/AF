import mysql from 'mysql2/promise';
import { dbConfig } from '../config/db.js';

async function fixAvatarPaths() {
    const connection = await mysql.createConnection(dbConfig);

    try {
        // Update avatar_url to use underscore instead of space
        await connection.query(`
            UPDATE users 
            SET avatar_url = REPLACE(avatar_url, 'icon ', 'icon_')
            WHERE avatar_url LIKE 'icon %'
        `);

        console.log('Avatar paths updated successfully!');

        // Show updated values
        const [users] = await connection.query('SELECT username, avatar_url FROM users');
        users.forEach(u => {
            console.log(`${u.username}: ${u.avatar_url}`);
        });

    } finally {
        await connection.end();
    }
}

fixAvatarPaths();
