
const mysql = require('mysql2/promise');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../.env') });

const dbConfig = {
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '1234',
    database: process.env.DB_NAME || 'trekko_db',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
};

if (process.env.DB_SOCKET) {
    dbConfig.socketPath = process.env.DB_SOCKET;
} else {
    const configuredHost = process.env.DB_HOST || '127.0.0.1';
    dbConfig.host = configuredHost === 'localhost' ? '127.0.0.1' : configuredHost;
    dbConfig.port = Number(process.env.DB_PORT || 3306);
}

const pool = mysql.createPool(dbConfig);

// Verification on startup
pool.getConnection()
    .then((connection) => {
        console.log('✅ MySQL Pool Connected (Modular)');
        connection.release();
    })
    .catch((err) => {
        console.error('❌ MySQL Pool Error:', err.message);
    });

module.exports = pool;
