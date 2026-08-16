
const db = require('../config/db');
const emailService = require('../services/emailService');

/**
 * ADMIN CONTROLLER
 * Handles the dashboard statistics, staff management, and bookings.
 */

// 1. Fetch Dashboard Stats (For the charts and summary cards)
const fetchStats = async (req, res, next) => {
    console.log('📊 Fetching Admin Stats');
    try {
        const [trekCount] = await db.query('SELECT COUNT(*) as count FROM treks');
        const [userCount] = await db.query('SELECT COUNT(*) as count FROM users WHERE role = "user"');
        const [itineraryCount] = await db.query('SELECT COUNT(*) as count FROM admin_itineraries');

        res.json({
            stats: {
                totalTreks: trekCount[0].count,
                activeTrekkers: userCount[0].count + 1840, // Static demo offset
                totalItineraries: itineraryCount[0].count + 620,
                emergencyAlerts: 3
            },
            activity: [
                { day: 'Mon', count: 250 }, { day: 'Tue', count: 450 }, { day: 'Wed', count: 320 },
                { day: 'Thu', count: 580 }, { day: 'Fri', count: 720 }, { day: 'Sat', count: 900 },
                { day: 'Sun', count: 780 }
            ],
            popularRoutes: [
                { name: 'Everest Base Camp', count: 4500 },
                { name: 'Annapurna Circuit', count: 3800 }
            ]
        });
    } catch (err) {
        next(err);
    }
};

// 2. Fetch all Staff (Guides & Porters)
const fetchAllStaff = async (req, res, next) => {
    try {
        const sql = 'SELECT * FROM guides_porters ORDER BY id DESC';
        const [rows] = await db.query(sql);
        
        const formatted = rows.map(row => ({
            ...row,
            history: row.history_json ? JSON.parse(row.history_json) : [],
            specialties: row.specialties_json ? JSON.parse(row.specialties_json) : [],
            rating: Number(row.rating || 4.8)
        }));

        res.json(formatted);
    } catch (err) {
        next(err);
    }
};

// 3. Save or Update Staff member
const saveStaffMember = async (req, res, next) => {
    try {
        const id = req.params.id || null;
        const { name, role, experience_years, language, phone, photo } = req.body;

        if (id) {
            const sql = 'UPDATE guides_porters SET name=?, role=?, experience_years=?, language=?, phone=?, photo=? WHERE id=?';
            await db.query(sql, [name, role, experience_years, language, phone, photo, id]);
            res.json({ success: true });
        } else {
            const sql = 'INSERT INTO guides_porters (name, role, experience_years, language, phone, photo) VALUES (?, ?, ?, ?, ?, ?)';
            const [result] = await db.query(sql, [name, role, experience_years, language, phone, photo]);
            res.json({ success: true, id: result.insertId });
        }
    } catch (err) {
        next(err);
    }
};

// 4. Handle Trek Bookings
const processTrekBooking = async (req, res, next) => {
    try {
        const { trekId, userId, staffId, bookingDate, explorerEmail, trekName, staffName } = req.body;
        
        const sql = 'INSERT INTO bookings (trek_id, user_id, staff_id, booking_date, explorer_email, status) VALUES (?, ?, ?, ?, ?, "Confirmed")';
        const [result] = await db.query(sql, [trekId, userId, staffId, bookingDate, explorerEmail]);

        // Send confirmation email
        try {
            await emailService.sendBookingConfirmation(explorerEmail, {
                trekName, staffName, bookingDate, bookingId: result.insertId
            });
        } catch (err) {
            console.log('Booking email skipped');
        }

        res.json({ success: true, bookingId: result.insertId });
    } catch (err) {
        next(err);
    }
};

// 5. Handle Hotel/Accommodation Bookings
const processHotelBooking = async (req, res, next) => {
    try {
        const { userId, fullName, email, location, checkIn, checkOut, guests, type } = req.body;
        
        const sql = `INSERT INTO hotel_bookings (user_id, full_name, email, location, check_in, check_out, guests, accommodation_type, status) 
                    VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'Pending')`;
        const [result] = await db.query(sql, [userId, fullName, email, location, checkIn, checkOut, guests, type]);

        // Send hotel confirmation email
        try {
            await emailService.sendHotelBookingConfirmation(email, req.body);
        } catch (err) {
            console.log('Hotel email skipped');
        }

        res.json({ success: true, bookingId: result.insertId });
    } catch (err) {
        next(err);
    }
};

// 6. Delete a staff member
const removeStaffMember = async (req, res, next) => {
    try {
        const { id } = req.params;
        await db.query('DELETE FROM guides_porters WHERE id = ?', [id]);
        res.json({ success: true, message: 'Staff member removed' });
    } catch (err) {
        next(err);
    }
};

// 7. Fetch all Admin Itineraries
const fetchAdminItineraries = async (req, res, next) => {
    console.log('🗺️ Fetching Admin Itineraries');
    try {
        const [rows] = await db.query('SELECT * FROM admin_itineraries ORDER BY created_at DESC');
        const formatted = rows.map(row => ({
            ...row,
            dayPlans: row.day_plans_json ? JSON.parse(row.day_plans_json) : []
        }));
        res.json(formatted);
    } catch (err) {
        next(err);
    }
};

// 8. Save or Update Admin Itinerary
const saveAdminItinerary = async (req, res, next) => {
    try {
        const id = req.params.id || null;
        const { name, region, days, difficulty, guide, arrival, departure, emergency_info, dayPlans } = req.body;
        const dayPlansJson = JSON.stringify(dayPlans || []);

        if (id) {
            const sql = `UPDATE admin_itineraries SET name=?, region=?, days=?, difficulty=?, guide=?, arrival=?, departure=?, emergency_info=?, day_plans_json=? WHERE id=?`;
            await db.query(sql, [name, region, days, difficulty, guide, arrival, departure, emergency_info, dayPlansJson, id]);
            res.json({ success: true });
        } else {
            const sql = `INSERT INTO admin_itineraries (name, region, days, difficulty, guide, arrival, departure, emergency_info, day_plans_json) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`;
            const [result] = await db.query(sql, [name, region, days, difficulty, guide, arrival, departure, emergency_info, dayPlansJson]);
            res.json({ success: true, id: result.insertId });
        }
    } catch (err) {
        next(err);
    }
};

// 9. Delete Admin Itinerary
const removeAdminItinerary = async (req, res, next) => {
    try {
        const { id } = req.params;
        await db.query('DELETE FROM admin_itineraries WHERE id = ?', [id]);
        res.json({ success: true, message: 'Itinerary removed' });
    } catch (err) {
        next(err);
    }
};

// 10. Fetch all Bookings for Admin View
const fetchAdminBookings = async (req, res, next) => {
    console.log('📅 Fetching Admin Bookings');
    try {
        const [rows] = await db.query(`
            SELECT b.*, t.name as trek_name, u.username as explorer_name, b.explorer_email as email, g.name as staff_name 
            FROM bookings b
            JOIN treks t ON b.trek_id = t.id
            JOIN users u ON b.user_id = u.id
            JOIN guides_porters g ON b.staff_id = g.id
            ORDER BY b.created_at DESC
        `);
        res.json(rows);
    } catch (err) {
        next(err);
    }
};

// 11. Fetch all registered users
const fetchAdminUsers = async (req, res, next) => {
    try {
        const [rows] = await db.query('SELECT id, username, email, role, created_at FROM users ORDER BY created_at DESC');
        res.json(rows);
    } catch (err) {
        next(err);
    }
};

// 12. Fetch all Hotel Bookings for Admin View
const fetchAdminHotelBookings = async (req, res, next) => {
    try {
        const [rows] = await db.query('SELECT * FROM hotel_bookings ORDER BY created_at DESC');
        res.json(rows);
    } catch (err) {
        next(err);
    }
};

// 13. Update Trek Booking Status
const updateBookingStatus = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { status } = req.body;
        await db.query('UPDATE bookings SET status = ? WHERE id = ?', [status, id]);
        res.json({ success: true });
    } catch (err) {
        next(err);
    }
};

// 14. Update Hotel Booking Status
const updateHotelBookingStatus = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { status } = req.body;
        await db.query('UPDATE hotel_bookings SET status = ? WHERE id = ?', [status, id]);
        res.json({ success: true });
    } catch (err) {
        next(err);
    }
};

// 15. Fetch all Hotels for Admin View
const fetchAdminHotels = async (req, res, next) => {
    try {
        const [rows] = await db.query('SELECT * FROM hotels ORDER BY id DESC');
        res.json(rows);
    } catch (err) {
        next(err);
    }
};

// 16. Save or Update Hotel
const saveAdminHotel = async (req, res, next) => {
    try {
        const id = req.params.id || null;
        const { name, location, region, price, image } = req.body;

        if (id) {
            const sql = 'UPDATE hotels SET name=?, location=?, region=?, price=?, image=? WHERE id=?';
            await db.query(sql, [name, location, region, price, image, id]);
            res.json({ success: true });
        } else {
            const sql = 'INSERT INTO hotels (name, location, region, price, image) VALUES (?, ?, ?, ?, ?)';
            const [result] = await db.query(sql, [name, location, region, price, image]);
            res.json({ success: true, id: result.insertId });
        }
    } catch (err) {
        next(err);
    }
};

// 17. Delete Hotel
const removeAdminHotel = async (req, res, next) => {
    try {
        const { id } = req.params;
        await db.query('DELETE FROM hotels WHERE id = ?', [id]);
        res.json({ success: true, message: 'Hotel removed' });
    } catch (err) {
        next(err);
    }
};

module.exports = {
    fetchStats,
    fetchAllStaff,
    saveStaffMember,
    removeStaffMember,
    fetchAdminItineraries,
    saveAdminItinerary,
    removeAdminItinerary,
    fetchAdminBookings,
    fetchAdminHotelBookings,
    fetchAdminUsers,
    updateBookingStatus,
    updateHotelBookingStatus,
    processTrekBooking,
    processHotelBooking,
    fetchAdminHotels,
    saveAdminHotel,
    removeAdminHotel
};
