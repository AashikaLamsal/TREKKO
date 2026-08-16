
const db = require('../config/db');

/**
 * TREK CONTROLLER
 * Handles all database operations and logic for Treks.
 * This file connects the API routes to the MySQL database.
 */

// Helper to format trek data for the frontend
const formatTrek = (trek) => ({
    id: trek.id.toString(),
    name: trek.name,
    region: trek.region,
    days: trek.days,
    difficulty: trek.difficulty,
    maxAltitude: trek.maxAltitude,
    description: trek.description,
    image: trek.image,
    heroImage: trek.hero_image,
    regionImage: trek.region_image,
    categoryId: trek.category_id,
    gallery: trek.gallery_images_json ? JSON.parse(trek.gallery_images_json) : [],
    coordinates: { lat: parseFloat(trek.lat), lng: parseFloat(trek.lng) },
    amenities: trek.amenities ? trek.amenities.split(', ') : [],
    safety: { nearestHospital: trek.safety_hospital, emergencyContact: trek.safety_contact },
    hazards: trek.hazards ? JSON.parse(trek.hazards) : [],
    weatherAlert: trek.weather_advisory || '',
    currentWeather: trek.current_weather ? JSON.parse(trek.current_weather) : null
});

// 1. Get all treks (with search and filters)
const getTreks = async (req, res, next) => {
    try {
        const search = req.query.q || '';
        console.log(`🔍 Fetching treks for search: "${search}"`);
        const categoryId = req.query.category || '';
        
        let sql = 'SELECT * FROM treks WHERE 1=1';
        let params = [];

        if (search) {
            sql += ' AND (name LIKE ? OR region LIKE ? OR description LIKE ?)';
            params.push(`%${search}%`, `%${search}%`, `%${search}%`);
        }

        if (categoryId) {
            sql += ' AND category_id = ?';
            params.push(categoryId);
        }

        sql += ' ORDER BY id DESC';

        const [rows] = await db.query(sql, params);
        const [countResult] = await db.query('SELECT COUNT(*) as total FROM treks');

        res.json({
            treks: rows.map(formatTrek),
            total: countResult[0].total
        });
    } catch (err) {
        next(err);
    }
};

// 2. Add a new trek
const addTrek = async (req, res, next) => {
    try {
        const { name, region, days, difficulty, maxAltitude, description, image, lat, lng } = req.body;
        
        const sql = `INSERT INTO treks (name, region, days, difficulty, maxAltitude, description, image, lat, lng) 
                    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`;
        const params = [name, region, days || 0, difficulty || 'Easy', maxAltitude || 0, description || '', image || '', lat || 28.3, lng || 83.9];

        const [result] = await db.query(sql, params);
        res.status(201).json({ success: true, id: result.insertId });
    } catch (err) {
        next(err);
    }
};

// 3. Update an existing trek
const updateTrek = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { name, region, days, difficulty, maxAltitude, description, image } = req.body;

        const sql = `UPDATE treks SET name=?, region=?, days=?, difficulty=?, maxAltitude=?, description=?, image=? WHERE id=?`;
        await db.query(sql, [name, region, days, difficulty, maxAltitude, description, image, id]);

        res.json({ success: true, message: 'Trek updated successfully' });
    } catch (err) {
        next(err);
    }
};

// 4. Delete a trek
const deleteTrek = async (req, res, next) => {
    try {
        const { id } = req.params;
        // First delete itinerary entries for this trek
        await db.query('DELETE FROM itinerary WHERE trek_id = ?', [id]);
        // Then delete the trek
        await db.query('DELETE FROM treks WHERE id = ?', [id]);
        
        res.json({ success: true, message: 'Trek deleted successfully' });
    } catch (err) {
        next(err);
    }
};

module.exports = {
    getTreks,
    addTrek,
    updateTrek,
    deleteTrek
};
