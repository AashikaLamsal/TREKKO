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
        console.log('--- Database: treks ---');
        const [treks] = await connection.execute("DESCRIBE treks");
        console.table(treks);
        
        console.log('--- Database: gems ---');
        const [gems] = await connection.execute("DESCRIBE gems");
        console.table(gems);
    } catch (err) {
        console.error('❌ Error checking schema:', err.message);
    } finally {
        await connection.end();
    }
}

run();
