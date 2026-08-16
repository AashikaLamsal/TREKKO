const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../.env') });

async function runMigration() {
    const connection = await mysql.createConnection({
        host: process.env.DB_HOST || '127.0.0.1',
        user: process.env.DB_USER || 'root',
        password: process.env.DB_PASSWORD || '1234',
        database: process.env.DB_NAME || 'trekko_db',
        multipleStatements: true
    });

    console.log('🚀 Starting Itinerary Data Injection...');

    try {
        const sqlPath = path.join(__dirname, '../../database/populate_professional_itineraries.sql');
        const sql = fs.readFileSync(sqlPath, 'utf8');
        
        await connection.query(sql);
        console.log('✅ Authentic Itineraries Successfully Injected!');
    } catch (err) {
        console.error('❌ Data Injection Failed:', err.message);
    } finally {
        await connection.end();
    }
}

runMigration();
