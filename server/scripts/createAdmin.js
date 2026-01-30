
import pool from '../config/db.js';
import bcrypt from 'bcryptjs';

const createAdmin = async () => {
    try {
        const username = 'admin';
        const password = 'password123';
        const hashedPassword = await bcrypt.hash(password, 10);

        // Check if admin exists
        const [existing] = await pool.query('SELECT * FROM users WHERE username = ?', [username]);
        if (existing.length > 0) {
            console.log('Admin user already exists. updating password...');
            await pool.query('UPDATE users SET password_hash = ? WHERE username = ?', [hashedPassword, username]);

            // Ensure permissions
            const userId = existing[0].id;
            // Check specific permissions via DB
            const [perms] = await pool.query('SELECT * FROM user_permissions WHERE user_id = ?', [userId]);
            if (perms.length === 0) {
                await pool.query(
                    `INSERT INTO user_permissions (user_id, can_create_posts, can_edit_own_posts, can_delete_own_posts, can_edit_others_posts, can_delete_others_posts) 
                 VALUES (?, 1, 1, 1, 1, 1)`,
                    [userId]
                );
            }
            console.log('Admin updated.');
            process.exit(0);
        }

        const [res] = await pool.query(
            `INSERT INTO users (username, full_name, password_hash, role, is_active) 
             VALUES (?, 'Head Admin', ?, 'HEAD_ADMIN', 1)`,
            [username, hashedPassword]
        );

        await pool.query(
            `INSERT INTO user_permissions (user_id, can_create_posts, can_edit_own_posts, can_delete_own_posts, can_edit_others_posts, can_delete_others_posts) 
             VALUES (?, 1, 1, 1, 1, 1)`,
            [res.insertId]
        );

        console.log('Admin user created successfully.');
        console.log('Username: admin');
        console.log('Password: password123');
        process.exit(0);

    } catch (error) {
        console.error('Error creating admin:', error);
        process.exit(1);
    }
};

createAdmin();
