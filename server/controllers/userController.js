import bcrypt from 'bcryptjs';
import pool from '../config/db.js';
import path from 'path';
import { uploadFromBuffer } from '../utils/cloudinary.js';

// Get all users (Head Admin only)
export const getAllUsers = async (req, res) => {
    try {
        const [users] = await pool.query(`
            SELECT u.id, u.username, u.full_name, u.role, u.is_active, u.created_at, u.avatar_url,
                   up.can_create_posts, up.can_edit_own_posts, up.can_delete_own_posts, 
                   up.can_edit_others_posts, up.can_delete_others_posts
            FROM users u
            LEFT JOIN user_permissions up ON u.id = up.user_id
        `);
        // Map users to ensure full URL if needed
        const baseUrl = `${req.protocol}://${req.get('host')}`;
        const usersWithAvatar = users.map(u => {
            const { avatar_url, ...rest } = u; // Remove avatar_url from response
            return {
                ...rest,
                avatarUrl: avatar_url && !avatar_url.startsWith('http') ? `${baseUrl}/icons/${avatar_url}` : avatar_url
            };
        });
        res.json(usersWithAvatar);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};

// Create new admin (Head Admin only)
export const createUser = async (req, res) => {
    // Multer puts fields in body and file in regex
    const { username, password, fullName } = req.body;
    let permissions = req.body.permissions;

    // If permissions came as string (common in FormData), parse it
    if (typeof permissions === 'string') {
        try {
            permissions = JSON.parse(permissions);
        } catch (e) {
            permissions = {};
        }
    }

    const connection = await pool.getConnection();
    try {
        await connection.beginTransaction();

        // Check if username exists
        const [existing] = await connection.query('SELECT id FROM users WHERE username = ?', [username]);
        if (existing.length > 0) {
            return res.status(400).json({ message: 'Username already taken' });
        }



        const passwordHash = await bcrypt.hash(password, 10);

        // Save filename if exists
        let avatarUrl = null;
        if (req.file) {
            const result = await uploadFromBuffer(req.file.buffer, 'mdk5lab/avatars');
            avatarUrl = result.secure_url;
        }

        const [result] = await connection.query(
            'INSERT INTO users (username, password_hash, full_name, avatar_url, role) VALUES (?, ?, ?, ?, "ADMIN")',
            [username, passwordHash, fullName, avatarUrl]
        );

        const userId = result.insertId;

        // Set permissions
        const perms = {
            can_create_posts: permissions?.can_create_posts ?? true,
            can_edit_own_posts: permissions?.can_edit_own_posts ?? true,
            can_delete_own_posts: permissions?.can_delete_own_posts ?? false,
            can_edit_others_posts: permissions?.can_edit_others_posts ?? false,
            can_delete_others_posts: permissions?.can_delete_others_posts ?? false
        };

        await connection.query(
            `INSERT INTO user_permissions 
            (user_id, can_create_posts, can_edit_own_posts, can_delete_own_posts, can_edit_others_posts, can_delete_others_posts) 
            VALUES (?, ?, ?, ?, ?, ?)`,
            [userId, perms.can_create_posts, perms.can_edit_own_posts, perms.can_delete_own_posts, perms.can_edit_others_posts, perms.can_delete_others_posts]
        );

        await connection.commit();
        res.status(201).json({ message: 'User created successfully', userId });

    } catch (error) {
        await connection.rollback();
        console.error(error);
        res.status(500).json({ message: 'Server error creating user' });
    } finally {
        connection.release();
    }
};

// Update User (Head Admin only)
export const updateUser = async (req, res) => {
    const userId = req.params.id;
    // Multer puts fields in body
    const { fullName, password, isActive } = req.body;
    let permissions = req.body.permissions;

    if (typeof permissions === 'string') {
        try {
            permissions = JSON.parse(permissions);
        } catch (e) {
            // If invalid json or not provided
        }
    }

    const connection = await pool.getConnection();
    try {
        await connection.beginTransaction();

        // Update basic info
        if (fullName !== undefined) {
            await connection.query('UPDATE users SET full_name = ? WHERE id = ?', [fullName, userId]);
        }

        if (req.file) {
            const result = await uploadFromBuffer(req.file.buffer, 'mdk5lab/avatars');
            await connection.query('UPDATE users SET avatar_url = ? WHERE id = ?', [result.secure_url, userId]);
        }

        if (isActive !== undefined) {
            await connection.query('UPDATE users SET is_active = ? WHERE id = ?', [isActive, userId]);
        }

        if (password) {
            const hash = await bcrypt.hash(password, 10);
            await connection.query('UPDATE users SET password_hash = ? WHERE id = ?', [hash, userId]);
        }

        // Update permissions
        if (permissions) {
            await connection.query(
                `UPDATE user_permissions SET 
                 can_create_posts = ?, can_edit_own_posts = ?, can_delete_own_posts = ?, 
                 can_edit_others_posts = ?, can_delete_others_posts = ?
                 WHERE user_id = ?`,
                [
                    permissions.can_create_posts,
                    permissions.can_edit_own_posts,
                    permissions.can_delete_own_posts,
                    permissions.can_edit_others_posts,
                    permissions.can_delete_others_posts,
                    userId
                ]
            );
        }

        await connection.commit();
        res.json({ message: 'User updated successfully' });

    } catch (error) {
        await connection.rollback();
        console.error(error);
        res.status(500).json({ message: 'Server error updating user' });
    } finally {
        connection.release();
    }
};

// Delete User (Head Admin only)
export const deleteUser = async (req, res) => {
    const userId = req.params.id;
    if (parseInt(userId) === req.userId) {
        return res.status(400).json({ message: 'Cannot delete yourself' });
    }

    try {
        await pool.query('DELETE FROM users WHERE id = ?', [userId]);
        res.json({ message: 'User deleted' });
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};

// getUserAvatar endpoint removed as we use static files now
