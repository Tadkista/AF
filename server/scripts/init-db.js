import mysql from 'mysql2/promise';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import bcrypt from 'bcryptjs';
import { dbConfig } from '../config/db.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

async function initializeDatabase() {
    console.log('Initializing database...');

    // Connect without database selected first to create it if needed
    const { database, ...connectionConfig } = dbConfig;
    const connection = await mysql.createConnection(connectionConfig);

    try {
        // Read schema file
        const schemaPath = path.join(__dirname, '../database/schema.sql');
        const schema = fs.readFileSync(schemaPath, 'utf8');

        console.log('Executing schema...');
        // Execute schema (includes CREATE DATABASE)
        await connection.query(schema);

        console.log('Schema executed successfully.');

        // Now connect to the database to seed initial data
        await connection.changeUser({ database: dbConfig.database });

        // Seed Head Admin if not exists
        const [rows] = await connection.execute('SELECT * FROM users WHERE role = "HEAD_ADMIN" LIMIT 1');

        if (rows.length === 0) {
            console.log('Creating default Head Admin account...');
            const passwordHash = await bcrypt.hash('admin123', 10);

            // Insert Head Admin
            const [result] = await connection.execute(
                'INSERT INTO users (username, password_hash, full_name, role) VALUES (?, ?, ?, ?)',
                ['admin', passwordHash, 'Head Administrator', 'HEAD_ADMIN']
            );

            const userId = result.insertId;

            // Give full permissions to Head Admin
            await connection.execute(
                'INSERT INTO user_permissions (user_id, can_create_posts, can_edit_own_posts, can_delete_own_posts, can_edit_others_posts, can_delete_others_posts) VALUES (?, ?, ?, ?, ?, ?)',
                [userId, true, true, true, true, true]
            );

            console.log('Head Admin created. Login: admin / admin123');
        } else {
            console.log('Head Admin already exists.');
        }

    } catch (error) {
        console.error('Error initializing database:', error);
    } finally {
        await connection.end();
    }
}

initializeDatabase();
