import mysql from 'mysql2/promise';
import { dbConfig } from '../config/db.js';

async function addCategoryToPost() {
    const connection = await mysql.createConnection(dbConfig);

    try {
        console.log('Adding category column to posts table...');

        // Add category column with ENUM type
        await connection.query(`
            ALTER TABLE posts 
            ADD COLUMN IF NOT EXISTS category ENUM('aktualnosci', 'galeria') NOT NULL DEFAULT 'aktualnosci'
            AFTER featured_image
        `);

        console.log('✓ Category column added successfully!');

        // Show current posts
        const [posts] = await connection.query('SELECT id, title, category FROM posts');
        console.log('\nCurrent posts:');
        posts.forEach(p => {
            console.log(`  ${p.id}. ${p.title} [${p.category}]`);
        });

    } catch (error) {
        console.error('Error:', error.message);
    } finally {
        await connection.end();
    }
}

addCategoryToPost();
