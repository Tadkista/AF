import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import pool from '../config/db.js';

const SECRET_KEY = process.env.JWT_SECRET || 'your_super_secret_key_change_this';

export const login = async (req, res) => {
    const { username, password } = req.body;

    try {
        const [users] = await pool.query('SELECT * FROM users WHERE username = ?', [username]);

        if (users.length === 0) {
            return res.status(404).json({ message: 'User not found' });
        }

        const user = users[0];

        const isPasswordValid = await bcrypt.compare(password, user.password_hash);

        if (!isPasswordValid) {
            return res.status(401).json({ message: 'Invalid password' });
        }

        if (!user.is_active) {
            return res.status(403).json({ message: 'Account is disabled' });
        }

        const token = jwt.sign({ id: user.id, role: user.role }, SECRET_KEY, {
            expiresIn: '24h'
        });

        // Get permissions to send to frontend
        const [permissions] = await pool.query('SELECT * FROM user_permissions WHERE user_id = ?', [user.id]);

        const baseUrl = `${req.protocol}://${req.get('host')}`;

        res.json({
            token,
            user: {
                id: user.id,
                username: user.username,
                role: user.role,
                fullName: user.full_name,
                avatarUrl: user.avatar_url ? (user.avatar_url.startsWith('http') ? user.avatar_url : `${baseUrl}/icons/${user.avatar_url}`) : null
            },
            permissions: permissions[0] || {}
        });

    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

export const getMe = async (req, res) => {
    try {
        const [users] = await pool.query('SELECT id, username, role, full_name, avatar_url FROM users WHERE id = ?', [req.userId]);
        const [permissions] = await pool.query('SELECT * FROM user_permissions WHERE user_id = ?', [req.userId]);

        if (users.length === 0) {
            return res.status(404).json({ message: 'User not found' });
        }

        const user = users[0];
        const baseUrl = `${req.protocol}://${req.get('host')}`;

        res.json({
            user: {
                ...user,
                avatarUrl: user.avatar_url ? (user.avatar_url.startsWith('http') ? user.avatar_url : `${baseUrl}/icons/${user.avatar_url}`) : null
            },
            permissions: permissions[0] || {}
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};
