import mysql from 'mysql2/promise';
import fs from 'fs';
import path from 'path';
import bcrypt from 'bcryptjs';
import { fileURLToPath } from 'url';
import { dbConfig } from '../config/db.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Read JSON data
const readJson = (filename) => {
    const filePath = path.join(__dirname, '../../src/data', filename);
    return JSON.parse(fs.readFileSync(filePath, 'utf-8'));
};

const authorsData = readJson('authors.json');
const newsData = readJson('news.json');
const galleryData = readJson('posts.json');

async function migrate() {
    console.log('Starting migration...');
    const connection = await mysql.createConnection(dbConfig);

    try {
        await connection.beginTransaction();

        // 1. Migrate Users
        console.log('Migrating authors...');
        const authorIdMap = {}; // jsonId -> dbId

        for (const author of authorsData) {
            const username = author.name.split(' ')[0].toLowerCase();
            const passwordHash = await bcrypt.hash('password123', 10);

            // Check if user exists
            const [rows] = await connection.query('SELECT id FROM users WHERE username = ?', [username]);

            let userId;
            if (rows.length > 0) {
                userId = rows[0].id;
                console.log(`User ${username} already exists (ID: ${userId})`);
            } else {
                const [res] = await connection.query(
                    'INSERT INTO users (username, password_hash, full_name, role) VALUES (?, ?, ?, ?)',
                    [username, passwordHash, author.name, 'ADMIN']
                );
                userId = res.insertId;

                // Add permissions
                await connection.query(
                    'INSERT INTO user_permissions (user_id) VALUES (?)',
                    [userId]
                );
                console.log(`Created user ${username} (ID: ${userId})`);
            }
            authorIdMap[author.id] = userId;
        }

        // 2. Migrate News (Aktualności)
        console.log('Migrating news...');
        for (const news of newsData) {
            const authorId = authorIdMap[news.authorId] || null; // Handle missing author

            // Convert date only (YYYY-MM-DD) to Valid timestamp format? 
            // The DB expects TIMESTAMP. YYYY-MM-DD works fine usually, but let's be safe.
            const publishedAt = new Date(news.date);

            const [res] = await connection.query(
                `INSERT INTO posts (title, slug, excerpt, content, author_id, published_at, category, featured_image) 
                 VALUES (?, ?, ?, ?, ?, ?, 'aktualnosci', ?)`,
                [
                    news.title,
                    news.slug,
                    news.excerpt,
                    news.content,
                    authorId,
                    publishedAt,
                    // Use first image as featured image if available
                    news.images.length > 0 ? news.images[0].url : null
                ]
            );
            const postId = res.insertId;

            // Insert photos
            if (news.images && news.images.length > 0) {
                for (const img of news.images) {
                    await connection.query(
                        'INSERT INTO photos (url, post_id) VALUES (?, ?)',
                        [img.url, postId]
                    );
                }
            }
        }

        // 3. Migrate Gallery Posts (Wizje artystyczne)
        console.log('Migrating gallery posts...');
        for (const post of galleryData) {
            const authorId = authorIdMap[post.authorId] || null;
            const publishedAt = new Date(post.date);

            const [res] = await connection.query(
                `INSERT INTO posts (title, slug, excerpt, content, author_id, published_at, category, featured_image) 
                 VALUES (?, ?, ?, ?, ?, ?, 'galeria', ?)`,
                [
                    post.title,
                    post.slug,
                    post.description, // Map description to excerpt
                    post.description, // Map description to content as well (since it was minimal in JSON)
                    authorId,
                    publishedAt,
                    post.coverImage
                ]
            );
            const postId = res.insertId;

            // Insert photos
            if (post.images && post.images.length > 0) {
                for (const img of post.images) {
                    await connection.query(
                        'INSERT INTO photos (url, caption, post_id) VALUES (?, ?, ?)',
                        [img.url, img.title, postId]
                    );
                }
            }
        }

        await connection.commit();
        console.log('Migration completed successfully!');

    } catch (error) {
        await connection.rollback();
        console.error('Migration failed:', error);
    } finally {
        await connection.end();
    }
}

migrate();
