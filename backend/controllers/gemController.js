
const db = require('../config/db');
const emailService = require('../services/emailService');

/**
 * GEM CONTROLLER
 * Manages the "Hidden Gems" submitted by users and the admin.
 */

// Helper to format gem data
const formatGem = (gem) => ({
    ...gem,
    likes: Number(gem.likes || 0),
    altitude: gem.altitude || 'N/A',
    badge: gem.badge || '',
    difficulty: gem.difficulty || 'MODERATE'
});

// 1. Get hidden gems (Filtered by status for public, all for admin)
const getGems = async (req, res, next) => {
    try {
        const search = req.query.q || '';
        const status = req.query.status || 'Approved';
        
        let sql = 'SELECT * FROM gems WHERE 1=1';
        let params = [];
        
        if (status !== 'all') {
            sql += ' AND status = ?';
            params.push(status);
        }
        
        if (search) {
            sql += ' AND (title LIKE ? OR location LIKE ? OR experience LIKE ?)';
            params.push(`%${search}%`, `%${search}%`, `%${search}%`);
        }
        
        sql += ' ORDER BY date_posted DESC';
        
        const [rows] = await db.query(sql, params);
        res.json(rows.map(formatGem));
    } catch (err) {
        next(err);
    }
};

// 2. Submit a new hidden gem (used by explorers)
const addGem = async (req, res, next) => {
    try {
        const { title, location, author, experience, image, status, altitude, badge, difficulty } = req.body;
        
        const sql = `INSERT INTO gems (title, location, author, experience, image, status, date_posted, altitude, badge, difficulty) 
                    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;
        
        const params = [
            title, 
            location || '', 
            author || 'Local Explorer', 
            experience || '', 
            image || '', 
            status || 'Pending', 
            new Date().toISOString().split('T')[0],
            altitude || '',
            badge || 'New',
            difficulty || 'MODERATE'
        ];

        const [result] = await db.query(sql, params);

        // Notify user if they provided an email
        if (author && author.includes('@')) {
            try {
                await emailService.sendFormSubmissionEmail(author, title);
            } catch (err) {
                console.log('Email skip:', err.message);
            }
        }

        res.status(201).json({ success: true, id: result.insertId });
    } catch (err) {
        next(err);
    }
};

// 3. Edit a gem (Handles partial updates like status only)
const editGem = async (req, res, next) => {
    try {
        const { id } = req.params;
        const updates = req.body;
        
        if (Object.keys(updates).length === 0) {
            return res.status(400).json({ error: 'No fields provided for update' });
        }

        const fields = [];
        const params = [];
        
        for (const [key, value] of Object.entries(updates)) {
            // Only allow valid columns
            if (['title', 'location', 'experience', 'status', 'image', 'altitude', 'badge', 'difficulty'].includes(key)) {
                fields.push(`${key} = ?`);
                params.push(value);
            }
        }
        
        if (fields.length === 0) {
            return res.status(400).json({ error: 'No valid fields provided' });
        }

        params.push(id);
        const sql = `UPDATE gems SET ${fields.join(', ')} WHERE id = ?`;
        
        await db.query(sql, params);
        res.json({ success: true, message: 'Gem updated successfully' });
    } catch (err) {
        next(err);
    }
};

// 4. Delete a gem
const removeGem = async (req, res, next) => {
    try {
        const { id } = req.params;
        await db.query('DELETE FROM gems WHERE id = ?', [id]);
        res.json({ success: true, message: 'Gem removed' });
    } catch (err) {
        next(err);
    }
};

module.exports = {
    getGems,
    addGem,
    editGem,
    removeGem
};
