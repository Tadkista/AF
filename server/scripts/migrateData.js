
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import pool from '../config/db.js';
import bcrypt from 'bcryptjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
// server/scripts -> src/data (up one to server, up one to root, down to src/data)
const DATA_DIR = path.join(__dirname, '../../src/data');

async function migrate() {
    let connection;
    try {
        console.log('Connecting to database...');
        connection = await pool.getConnection();
        console.log('Connected.');

        // 0. Cleanup existing data to start fresh
        console.log('Cleaning up old data...');
        await connection.query('SET FOREIGN_KEY_CHECKS = 0');
        await connection.query('TRUNCATE TABLE photos');
        // Do not truncate categories if they exist, but we aren't using them in this migration directly (using string enum in posts)
        await connection.query('TRUNCATE TABLE posts');
        await connection.query('TRUNCATE TABLE user_permissions');
        await connection.query('TRUNCATE TABLE users');
        await connection.query('SET FOREIGN_KEY_CHECKS = 1');
        console.log('Tables truncated.');

        // 1. Migrate Authors -> Users
        console.log('Migrating Authors...');
        const authorsRaw = await fs.readFile(path.join(DATA_DIR, 'authors.json'), 'utf-8');
        const authors = JSON.parse(authorsRaw);
        const authorMap = {}; // oldId (string) -> newId (int)

        // Default password for all migrated users
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash('password123', salt);

        for (const auth of authors) {
            // Generate username: removing spaces, lowercase
            const username = auth.name.toLowerCase().replace(/\s+/g, '');

            const [res] = await connection.query(
                `INSERT INTO users (username, full_name, password_hash, role, is_active) 
                 VALUES (?, ?, ?, 'ADMIN', 1)`,
                [username, auth.name, hashedPassword]
            );

            authorMap[auth.id] = res.insertId;

            // Grant default permissions
            await connection.query(
                `INSERT INTO user_permissions (user_id, can_create_posts, can_edit_own_posts, can_delete_own_posts) 
                 VALUES (?, 1, 1, 0)`,
                [res.insertId]
            );
        }
        console.log(`Migrated ${authors.length} authors.`);

        // 2. Migrate News -> Posts (category='aktualnosci')
        console.log('Migrating News...');
        const newsRaw = await fs.readFile(path.join(DATA_DIR, 'news.json'), 'utf-8');
        const news = JSON.parse(newsRaw);

        for (const item of news) {
            const authorId = authorMap[item.authorId] || null;
            // Use first image as featured if available
            const featuredImage = (item.images && item.images.length > 0) ? item.images[0].url : null;

            const [res] = await connection.query(
                `INSERT INTO posts (title, slug, excerpt, content, author_id, featured_image, published_at, category) 
                 VALUES (?, ?, ?, ?, ?, ?, ?, 'aktualnosci')`,
                [item.title, item.slug, item.excerpt, item.content, authorId, featuredImage, item.date]
            );
            const postId = res.insertId;

            // Insert related images into photos table
            if (item.images && item.images.length > 0) {
                for (const img of item.images) {
                    await connection.query(
                        `INSERT INTO photos (url, post_id) VALUES (?, ?)`,
                        [img.url, postId]
                    );
                }
            }
        }
        console.log(`Migrated ${news.length} news items.`);

        // 3. Migrate Posts -> Posts (category='galeria')
        console.log('Migrating Gallery Posts...');
        const postsRaw = await fs.readFile(path.join(DATA_DIR, 'posts.json'), 'utf-8');
        const galleryPosts = JSON.parse(postsRaw);

        for (const item of galleryPosts) {
            const authorId = authorMap[item.authorId] || null;

            // Use description as excerpt and content since gallery posts might not have long content
            const content = item.description || '';
            const excerpt = item.description || '';

            const [res] = await connection.query(
                `INSERT INTO posts (title, slug, excerpt, content, author_id, featured_image, published_at, category) 
                 VALUES (?, ?, ?, ?, ?, ?, ?, 'galeria')`,
                [item.title, item.slug, excerpt, content, authorId, item.coverImage, item.date]
            );
            const postId = res.insertId;

            // Insert related images
            if (item.images && item.images.length > 0) {
                for (const img of item.images) {
                    // Try to map tags? Database 'photos' doesn't seem to have tags column.
                    // We will just store url and title/caption.
                    const caption = img.title || '';
                    await connection.query(
                        `INSERT INTO photos (url, caption, post_id) VALUES (?, ?, ?)`,
                        [img.url, caption, postId]
                    );
                }
            }
        }
        console.log(`Migrated ${galleryPosts.length} gallery posts.`);

        console.log('Migration completed successfully.');
        process.exit(0);

    } catch (error) {
        console.error('Migration Error:', error);
        process.exit(1);
    } finally {
        if (connection) connection.release();
    }
}

migrate();
