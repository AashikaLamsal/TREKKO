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
        const [rows] = await connection.execute("SELECT username, email, password, role FROM users");
        console.log('All Users:');
        console.table(rows);
    } catch (err) {
        console.error('❌ Error querying users:', err.message);
    } finally {
        await connection.end();
    }
}

run();
