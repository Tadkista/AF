import jwt from 'jsonwebtoken';
import pool from '../config/db.js';

const SECRET_KEY = process.env.JWT_SECRET || 'your_super_secret_key_change_this';

// Verify Token
export const verifyToken = (req, res, next) => {
    const token = req.headers['authorization'];

    if (!token) {
        return res.status(403).json({ message: 'No token provided' });
    }

    // Bearer <token>
    const tokenPart = token.split(' ')[1];
    if (!tokenPart) {
        return res.status(403).json({ message: 'Malformed token' });
    }

    jwt.verify(tokenPart, SECRET_KEY, (err, decoded) => {
        if (err) {
            return res.status(401).json({ message: 'Unauthorized' });
        }
        req.userId = decoded.id;
        req.userRole = decoded.role;
        next();
    });
};

// Check if user is Head Admin
export const isHeadAdmin = async (req, res, next) => {
    try {
        if (req.userRole !== 'HEAD_ADMIN') {
            return res.status(403).json({ message: 'Requires Head Admin privileges' });
        }
        next();
    } catch (error) {
        return res.status(500).json({ message: 'Server error checking permissions' });
    }
};

// Check Permissions Config using DB
export const checkPermission = (permissionName) => {
    return async (req, res, next) => {
        try {
            // If Head Admin, allow everything
            if (req.userRole === 'HEAD_ADMIN') {
                return next();
            }

            const [rows] = await pool.query('SELECT * FROM user_permissions WHERE user_id = ?', [req.userId]);

            if (rows.length === 0) {
                return res.status(403).json({ message: 'No permissions found for user' });
            }

            const permissions = rows[0];

            if (permissions[permissionName]) {
                next();
            } else {
                res.status(403).json({ message: 'Permission denied' });
            }
        } catch (error) {
            console.error('Permission check error:', error);
            res.status(500).json({ message: 'Server error' });
        }
    };
};
