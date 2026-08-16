const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../.env') });

const fileName = process.argv[2];

if (!fileName) {
    console.error('Please specify a SQL file to run (relative to scripts directory).');
    process.exit(1);
}

async function runSqlFile(filePath, connection) {
    console.log(`Running ${filePath}...`);
    const sql = fs.readFileSync(filePath, 'utf8');
    
    // Split by semicolon
    const statements = sql
        .split(/;\s*$/m)
        .map(s => s.trim())
        .filter(s => s.length > 0);
    
    for (let statement of statements) {
        try {
            await connection.query(statement);
        } catch (err) {
            console.error(`❌ Error in statement: ${statement.substring(0, 100)}...`);
            console.error(err.message);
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
        const sqlPath = path.join(__dirname, fileName);
        await runSqlFile(sqlPath, connection);
        console.log(`✅ ${fileName} execution complete!`);
        
    } catch (err) {
        console.error(`❌ ${fileName} execution failed:`, err);
    } finally {
        await connection.end();
    }
}

main();
