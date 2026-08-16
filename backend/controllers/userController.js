
const db = require('../config/db');
const emailService = require('../services/emailService');

/**
 * USER CONTROLLER
 * Handles User accounts, authentication, and social features like reviews and bookmarks.
 */

// 1. User Login
const login = async (req, res, next) => {
    try {
        const { email, password } = req.body;
        
        const sql = 'SELECT id, username, email, role FROM users WHERE email = ? AND password = ?';
        const [users] = await db.query(sql, [email, password]);

        if (users.length > 0) {
            res.json({ success: true, user: users[0] });
        } else {
            res.status(401).json({ success: false, message: 'Invalid email or password' });
        }
    } catch (err) {
        next(err);
    }
};

// 2. User Registration
const register = async (req, res, next) => {
    try {
        const { username, email, password } = req.body;

        // Check if email is already taken
        const [existing] = await db.query('SELECT id FROM users WHERE email = ?', [email]);
        if (existing.length > 0) {
            return res.status(400).json({ success: false, message: 'This email is already registered.' });
        }

        // Create new user (default role is 'user')
        const sql = 'INSERT INTO users (username, email, password, role) VALUES (?, ?, ?, "user")';
        const [result] = await db.query(sql, [username, email, password]);

        // Send a welcome email
        try {
            await emailService.sendWelcomeEmail(email, username);
        } catch (err) {
            console.log('Welcome email skipped:', err.message);
        }

        res.status(201).json({ success: true, userId: result.insertId });
    } catch (err) {
        next(err);
    }
};

// 3. Get reviews for a specific trek
const getTrekReviews = async (req, res, next) => {
    try {
        const { trekId } = req.params;
        const sql = `
            SELECT r.*, u.username FROM reviews r 
            JOIN users u ON r.user_id = u.id 
            WHERE r.trek_id = ? ORDER BY r.created_at DESC
        `;
        const [rows] = await db.query(sql, [trekId]);
        res.json(rows);
    } catch (err) {
        next(err);
    }
};

// 4. Post a new review
const submitReview = async (req, res, next) => {
    try {
        const { userId, trekId, rating, comment } = req.body;
        const sql = 'INSERT INTO reviews (user_id, trek_id, rating, comment) VALUES (?, ?, ?, ?)';
        await db.query(sql, [userId, trekId, rating, comment]);
        res.json({ success: true, message: 'Review added successfully' });
    } catch (err) {
        next(err);
    }
};

// 5. Get user bookmarks
const getUserBookmarks = async (req, res, next) => {
    try {
        const { userId } = req.params;
        const sql = `
            SELECT b.*, t.name, t.image, t.region FROM bookmarks b
            JOIN treks t ON b.trek_id = t.id
            WHERE b.user_id = ?
        `;
        const [rows] = await db.query(sql, [userId]);
        res.json(rows);
    } catch (err) {
        next(err);
    }
};

// 6. Save a trek to bookmarks
const addBookmark = async (req, res, next) => {
    try {
        const { userId, trekId } = req.body;
        const sql = 'INSERT IGNORE INTO bookmarks (user_id, trek_id) VALUES (?, ?)';
        await db.query(sql, [userId, trekId]);
        res.json({ success: true });
    } catch (err) {
        next(err);
    }
};

// 7. Remove a trek from bookmarks
const deleteBookmark = async (req, res, next) => {
    try {
        const { userId, trekId } = req.params;
        const sql = 'DELETE FROM bookmarks WHERE user_id = ? AND trek_id = ?';
        await db.query(sql, [userId, trekId]);
        res.json({ success: true });
    } catch (err) {
        next(err);
    }
};

module.exports = {
    login,
    register,
    getTrekReviews,
    submitReview,
    getUserBookmarks,
    addBookmark,
    deleteBookmark
};
