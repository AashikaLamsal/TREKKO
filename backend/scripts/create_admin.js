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
        // Check if admin already exists
        const [existing] = await connection.execute("SELECT id FROM users WHERE email = 'admin@trekko.com'");
        
        if (existing.length > 0) {
            console.log('Admin user already exists. Updating password to admin123...');
            await connection.execute("UPDATE users SET password = 'admin123', role = 'admin' WHERE email = 'admin@trekko.com'");
        } else {
            console.log('Creating new admin user...');
            await connection.execute(
                "INSERT INTO users (username, email, password, role) VALUES ('Admin', 'admin@trekko.com', 'admin123', 'admin')"
            );
        }
        console.log('✅ Admin login created successfully!');
    } catch (err) {
        console.error('❌ Error creating admin:', err.message);
    } finally {
        await connection.end();
    }
}

run();
