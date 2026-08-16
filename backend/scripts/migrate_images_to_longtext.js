const mysql = require('mysql2/promise');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../.env') });

const dbConfig = {
    host: process.env.DB_HOST || '127.0.0.1',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '1234',
    database: process.env.DB_NAME || 'trekko_db',
    port: Number(process.env.DB_PORT || 3306)
};

async function run() {
    const connection = await mysql.createConnection(dbConfig);
    try {
        console.log('--- Starting Image Column Migration ---');

        console.log('Updating guides_porters.photo...');
        await connection.execute("ALTER TABLE guides_porters MODIFY photo LONGTEXT");

        console.log('Updating treks image columns...');
        await connection.execute("ALTER TABLE treks MODIFY image LONGTEXT");
        await connection.execute("ALTER TABLE treks MODIFY hero_image LONGTEXT");
        await connection.execute("ALTER TABLE treks MODIFY region_image LONGTEXT");

        console.log('Updating gems.image...');
        await connection.execute("ALTER TABLE gems MODIFY image LONGTEXT");

        console.log('✅ Database migration complete! All image columns are now LONGTEXT.');
    } catch (err) {
        console.error('❌ Migration failed:', err.message);
    } finally {
        await connection.end();
    }
}

run();
