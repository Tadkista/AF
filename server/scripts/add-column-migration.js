import mysql from 'mysql2/promise';
import { dbConfig } from '../config/db.js';

async function migrate() {
    const connection = await mysql.createConnection(dbConfig);
    try {
        console.log('Adding gallery_images column to posts table...');

        // Check if column exists
        const [cols] = await connection.query("SHOW COLUMNS FROM posts LIKE 'gallery_images'");
        if (cols.length === 0) {
            await connection.query("ALTER TABLE posts ADD COLUMN gallery_images LONGTEXT");
            console.log('Column gallery_images (LONGTEXT) added.');
        } else {
            console.log('Column gallery_images already exists.');
        }

        console.log('Migrating existing photos to posts table...');

        // Get all posts
        const [posts] = await connection.query("SELECT id FROM posts");

        for (const post of posts) {
            // Get photos for this post
            const [photos] = await connection.query("SELECT url FROM photos WHERE post_id = ?", [post.id]);
            const urls = photos.map(p => p.url);

            if (urls.length > 0) {
                // Update post
                await connection.query("UPDATE posts SET gallery_images = ? WHERE id = ?", [JSON.stringify(urls), post.id]);
                console.log(`Updated Post #${post.id} with ${urls.length} images.`);
            }
        }

    } catch (e) {
        console.error(e);
    } finally {
        await connection.end();
    }
}

migrate();
