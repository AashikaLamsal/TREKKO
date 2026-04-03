const express = require('express');
const cors = require('cors');
const path = require('path');
const mysql = require('mysql2/promise'); 
require('dotenv').config({ path: path.join(__dirname, '.env') });

const app = express();
const PORT = 5001; 

app.use(cors());
app.use(express.json());

// Create the MySQL Database Pool connection
const db = mysql.createPool({
    socketPath: process.env.DB_SOCKET || '/tmp/mysql.sock',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '1234',
    database: process.env.DB_NAME || 'trekko_db',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// Test the connection when the server starts
db.getConnection()
    .then((connection) => {
        console.log('✅ Connected to MySQL Database!');
        connection.release();
    })
    .catch((err) => {
        console.error('❌ MySQL Connection Error:', err.message);
    });

// Root route for server verification
app.get('/', (req, res) => {
    res.send('<h1>🏔️ Trekko Backend is Online! (MySQL Mode)</h1><p>The API is now fetching data from your database.</p>');
});

// --- API ROUTES ---

// Route 1: Get all treks from Database
app.get('/api/treks', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM treks');
        
        const formattedTreks = rows.map(trek => ({
            id: trek.id.toString(),
            name: trek.name,
            region: trek.region,
            days: trek.days,
            difficulty: trek.difficulty,
            maxAltitude: trek.maxAltitude,
            description: trek.description,
            image: trek.image,
            coordinates: { 
                lat: parseFloat(trek.lat), 
                lng: parseFloat(trek.lng) 
            },
            amenities: trek.amenities ? trek.amenities.split(', ') : [],
            safety: { 
                nearestHospital: trek.safety_hospital, 
                emergencyContact: trek.safety_contact 
            }
        }));
        
        res.json(formattedTreks);
    } catch (err) {
        console.error('API Error:', err.message);
        res.status(500).json({ error: 'Database query failed' });
    }
});

// Route 2: Get all hidden gems from Database
app.get('/api/gems', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM gems');
        res.json(rows);
    } catch (err) {
        console.error('API Error:', err.message);
        res.status(500).json({ error: 'Database query failed' });
    }
});

// Route 3: Get user's current plan from database
app.get('/api/itinerary', async (req, res) => {
    try {
        const [rows] = await db.query(`
            SELECT t.* FROM itinerary i
            JOIN treks t ON i.trek_id = t.id
            WHERE i.user_id = 1
        `);
        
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
            safety: { nearestHospital: trek.safety_hospital, emergencyContact: trek.safety_contact }
        }));
        
        res.json(formatted);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Route 4: Save the plan to the database
app.post('/api/itinerary', async (req, res) => {
    const treks = req.body; 
    const connection = await db.getConnection();
    
    try {
        await connection.beginTransaction();
        await connection.query('DELETE FROM itinerary WHERE user_id = 1');
        
        if (treks.length > 0) {
            const values = treks.map(t => [t.id, 1, 'planned']);
            await connection.query('INSERT INTO itinerary (trek_id, user_id, status) VALUES ?', [values]);
        }
        
        await connection.commit();
        res.json({ message: 'Plan saved to database!', count: treks.length });
    } catch (err) {
        await connection.rollback();
        res.status(500).json({ error: err.message });
    } finally {
        connection.release();
    }
});

// Start the server
app.listen(PORT, () => {
    console.log(`Student Backend is running on http://localhost:${PORT}`);
});
