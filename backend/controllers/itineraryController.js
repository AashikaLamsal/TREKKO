
const db = require('../config/db');

/**
 * ITINERARY CONTROLLER
 * Manages user-specific trekking plans and saved itineraries.
 */

// 1. Get a user's saved itineraries
const fetchUserItinerary = async (req, res, next) => {
    try {
        const { userId } = req.params;
        const sql = `
            SELECT t.*, i.plan_data FROM itinerary i
            JOIN treks t ON i.trek_id = t.id
            WHERE i.user_id = ?
        `;
        const [rows] = await db.query(sql, [userId]);

        const formatted = rows.map(trek => ({
            id: trek.id.toString(),
            name: trek.name,
            region: trek.region,
            days: trek.days,
            difficulty: trek.difficulty,
            maxAltitude: trek.maxAltitude,
            description: trek.description,
            image: trek.image,
            coordinates: { lat: parseFloat(trek.lat), lng: parseFloat(trek.lng) },
            amenities: trek.amenities ? trek.amenities.split(', ') : [],
            safety: { nearestHospital: trek.safety_hospital, emergencyContact: trek.safety_contact },
            planData: trek.plan_data ? JSON.parse(trek.plan_data) : null
        }));

        res.json(formatted);
    } catch (err) {
        next(err);
    }
};

// 2. Save a custom day-by-day plan for a trek
const updateCustomPlan = async (req, res, next) => {
    try {
        const { userId, trekId, planData } = req.body;
        const jsonPlan = JSON.stringify(planData);

        // Check if it exists
        const checkSql = 'SELECT id FROM itinerary WHERE user_id = ? AND trek_id = ?';
        const [rows] = await db.query(checkSql, [userId, trekId]);

        if (rows.length > 0) {
            // Update existing
            const updateSql = 'UPDATE itinerary SET plan_data = ? WHERE user_id = ? AND trek_id = ?';
            await db.query(updateSql, [jsonPlan, userId, trekId]);
        } else {
            // Insert new
            const insertSql = 'INSERT INTO itinerary (user_id, trek_id, plan_data, status) VALUES (?, ?, ?, ?)';
            await db.query(insertSql, [userId, trekId, jsonPlan, 'Planning']);
        }
        
        res.json({ success: true, message: 'Your plan has been saved.' });
    } catch (err) {
        next(err);
    }
};

// 3. Save the entire itinerary list (Sync)
const saveUserItinerary = async (req, res, next) => {
    try {
        const { userId } = req.params;
        const itinerary = req.body; // Array of treks

        // Transactional update: delete old, insert new
        await db.query('DELETE FROM itinerary WHERE user_id = ?', [userId]);

        if (itinerary && itinerary.length > 0) {
            const values = itinerary.map(trek => [userId, trek.id, JSON.stringify(trek.planData || null)]);
            await db.query('INSERT INTO itinerary (user_id, trek_id, plan_data) VALUES ?', [values]);
        }

        res.json({ success: true, message: 'Itinerary synced successfully.' });
    } catch (err) {
        next(err);
    }
};

module.exports = {
    fetchUserItinerary,
    updateCustomPlan,
    saveUserItinerary
};
