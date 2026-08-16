const mysql = require('mysql2/promise');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../.env') });

const dbConfig = {
    host: process.env.DB_HOST === 'localhost' ? '127.0.0.1' : (process.env.DB_HOST || '127.0.0.1'),
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '1234',
    database: process.env.DB_NAME || 'trekko_db',
    port: Number(process.env.DB_PORT || 3306)
};

async function updateDB() {
    try {
        const connection = await mysql.createConnection(dbConfig);
        
        await connection.query('UPDATE guides_porters SET photo = ? WHERE id = 1', ['https://images.unsplash.com/photo-1544717305-2782549b5136?q=80&w=800']);
        await connection.query('UPDATE guides_porters SET photo = ? WHERE id = 2', ['https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=800']);
        await connection.query('UPDATE guides_porters SET photo = ? WHERE id = 3', ['https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?q=80&w=800']);
        
        console.log('Successfully updated guide photos.');
        process.exit(0);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
}
updateDB();
