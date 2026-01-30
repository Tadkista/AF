import mysql from 'mysql2/promise';
import { dbConfig } from '../config/db.js';

async function fixDatabase() {
    console.log('Checking database schema...');

    const connection = await mysql.createConnection(dbConfig);

    try {
        // Check if photos table exists
        const [tables] = await connection.query("SHOW TABLES LIKE 'photos'");
        if (tables.length === 0) {
            console.log('Photos table missing! Creating...');
            await connection.query(`
                CREATE TABLE photos (
                    id INT AUTO_INCREMENT PRIMARY KEY,
                    url VARCHAR(255) NOT NULL,
                    caption VARCHAR(255),
                    gallery_id INT,
                    post_id INT,
                    uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    FOREIGN KEY (gallery_id) REFERENCES galleries(id) ON DELETE CASCADE,
                    FOREIGN KEY (post_id) REFERENCES posts(id) ON DELETE SET NULL
                )
            `);
            console.log('Photos table created.');
        } else {
            console.log('Photos table exists. Checking columns...');
            const [columns] = await connection.query("SHOW COLUMNS FROM photos LIKE 'post_id'");
            if (columns.length === 0) {
                console.log('Adding post_id column to photos table...');
                await connection.query("ALTER TABLE photos ADD COLUMN post_id INT");
                await connection.query("ALTER TABLE photos ADD CONSTRAINT fk_photos_post_id FOREIGN KEY (post_id) REFERENCES posts(id) ON DELETE SET NULL");
                console.log('Column post_id added.');
            } else {
                console.log('Column post_id already exists.');
            }
        }

        // Check content of photos table
        const [count] = await connection.query('SELECT COUNT(*) as count FROM photos');
        console.log('Current photos count:', count[0].count);

        const [lastPhotos] = await connection.query('SELECT id, url, post_id, uploaded_at FROM photos ORDER BY id DESC LIMIT 5');
        console.log('Last 5 photos:', lastPhotos);

    } catch (error) {
        console.error('Error fixing database:', error);
    } finally {
        await connection.end();
    }
}

fixDatabase();
