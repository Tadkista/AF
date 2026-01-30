import mysql from 'mysql2/promise';
import bcrypt from 'bcryptjs';
import { dbConfig } from '../config/db.js';

async function resetUsers() {
    console.log('Resetting users...\n');

    const connection = await mysql.createConnection(dbConfig);

    try {
        // Disable foreign key checks temporarily
        await connection.query('SET FOREIGN_KEY_CHECKS = 0');

        // Delete all permissions first
        await connection.query('DELETE FROM user_permissions');
        console.log('✓ Deleted all user permissions');

        // Delete all users
        await connection.query('DELETE FROM users');
        console.log('✓ Deleted all users');

        // Reset auto-increment
        await connection.query('ALTER TABLE users AUTO_INCREMENT = 1');
        console.log('✓ Reset user ID counter');

        // Re-enable foreign key checks
        await connection.query('SET FOREIGN_KEY_CHECKS = 1');

        // Create Head Admin
        const passwordHash = await bcrypt.hash('admin123', 10);

        const [result] = await connection.execute(
            'INSERT INTO users (username, password_hash, full_name, role, is_active) VALUES (?, ?, ?, ?, ?)',
            ['admin', passwordHash, 'Head Administrator', 'HEAD_ADMIN', true]
        );

        const userId = result.insertId;
        console.log('✓ Created Head Admin (ID: ' + userId + ')');

        // Add full permissions for Head Admin
        await connection.execute(
            'INSERT INTO user_permissions (user_id, can_create_posts, can_edit_own_posts, can_delete_own_posts, can_edit_others_posts, can_delete_others_posts) VALUES (?, ?, ?, ?, ?, ?)',
            [userId, true, true, true, true, true]
        );
        console.log('✓ Added full permissions for Head Admin');

        console.log('\n========================================');
        console.log('Head Admin created successfully!');
        console.log('Login: admin');
        console.log('Password: admin123');
        console.log('========================================\n');

    } catch (error) {
        console.error('Error:', error.message);
    } finally {
        await connection.end();
    }
}

resetUsers();
