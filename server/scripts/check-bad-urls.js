import mysql from 'mysql2/promise';
import { dbConfig } from '../config/db.js';

async function checkBadUrls() {
    const connection = await mysql.createConnection(dbConfig);
    try {
        console.log('--- Checking PHOTOS ---');
        const [badPhotos] = await connection.query(`
            SELECT id, url FROM photos 
            WHERE url NOT LIKE '%.jpg' 
            AND url NOT LIKE '%.png' 
            AND url NOT LIKE '%.jpeg' 
            AND url NOT LIKE '%.gif'
        `);
        if (badPhotos.length > 0) {
            console.log('Found broken photo URLs:', badPhotos);
        } else {
            console.log('No broken photo URLs found (all have extensions).');
        }

        console.log('--- Checking POSTS (featured_image) ---');
        const [badPosts] = await connection.query(`
            SELECT id, featured_image FROM posts 
            WHERE featured_image IS NOT NULL 
            AND featured_image != ''
            AND featured_image NOT LIKE '%.jpg' 
            AND featured_image NOT LIKE '%.png' 
            AND featured_image NOT LIKE '%.jpeg' 
            AND featured_image NOT LIKE '%.gif'
        `);
        if (badPosts.length > 0) {
            console.log('Found broken post URLs:', badPosts);
        } else {
            console.log('No broken post URLs found.');
        }

        // Also list recent uploads to see what they look like
        console.log('--- Recent 5 Photos ---');
        const [recent] = await connection.query('SELECT id, url FROM photos ORDER BY id DESC LIMIT 5');
        console.log(recent);

    } catch (e) {
        console.error(e);
    } finally {
        await connection.end();
    }
}

checkBadUrls();
