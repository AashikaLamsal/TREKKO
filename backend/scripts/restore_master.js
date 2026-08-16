const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../.env') });

async function runSqlFile(filePath, connection) {
    console.log(`Running ${filePath}...`);
    const sql = fs.readFileSync(filePath, 'utf8');
    
    // Split by semicolon, but be careful with comments and string literals
    // This is a simple parser for this specific master setup file
    const statements = sql
        .split(/;\s*$/m)
        .map(s => s.trim())
        .filter(s => s.length > 0);
    
    for (let statement of statements) {
        try {
            await connection.query(statement);
            // console.log(`Executed: ${statement.substring(0, 50)}...`);
        } catch (err) {
            console.error(`❌ Error in statement: ${statement.substring(0, 100)}...`);
            console.error(err.message);
            // Don't throw, try to continue with other statements
        }
    }
}

async function main() {
    const connection = await mysql.createConnection({
        host: process.env.DB_HOST || '127.0.0.1',
        user: process.env.DB_USER || 'root',
        password: process.env.DB_PASSWORD || '1234',
        multipleStatements: true
    });

    try {
        const sqlPath = path.join(__dirname, 'master_restore.sql');
        await runSqlFile(sqlPath, connection);
        console.log('✅ Database restoration complete!');
        
        // Verification counts
        const [trekRows] = await connection.query('SELECT COUNT(*) as count FROM trekko_db.treks');
        const [gemRows] = await connection.query('SELECT COUNT(*) as count FROM trekko_db.gems');
        console.log(`📊 Statistics: Treks: ${trekRows[0].count}, Gems: ${gemRows[0].count}`);
        
    } catch (err) {
        console.error('❌ Database restoration failed:', err);
    } finally {
        await connection.end();
    }
}

main();
