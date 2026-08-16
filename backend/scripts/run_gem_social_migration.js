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

async function migrate() {
    let connection;
    try {
        connection = await mysql.createConnection(dbConfig);
        console.log('Connected to DB');

        // 1. Add columns safely
        const columnsToAdd = [
            { name: 'altitude', type: 'VARCHAR(20)' },
            { name: 'badge', type: 'VARCHAR(50)' },
            { name: 'difficulty', type: 'VARCHAR(20)' }
        ];

        const [existingColumns] = await connection.query('SHOW COLUMNS FROM gems');
        const columnNames = existingColumns.map(c => c.Field);

        for (const col of columnsToAdd) {
            if (!columnNames.includes(col.name)) {
                console.log(`Adding column ${col.name}...`);
                await connection.query(`ALTER TABLE gems ADD COLUMN ${col.name} ${col.type}`);
            }
        }

        // 2. Clear and Populate
        console.log('Resetting gems table...');
        await connection.query('DELETE FROM gems');
        await connection.query('ALTER TABLE gems AUTO_INCREMENT = 1');

        console.log('Populating authentic gems...');
        const gems = [
            {
                title: 'Lo Manthang hidden royal cave tunnels',
                location: 'Mustang',
                author: 'Aashik',
                experience: 'Centuries-old tunnels beneath the city that once served as secret escapes for the royals.',
                image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=1200',
                likes: 230,
                date_posted: '2024-03-24',
                status: 'Approved',
                altitude: '4,919m',
                badge: 'Rare',
                difficulty: 'HARD'
            },
            {
                title: 'Mong La secret sunrise knoll',
                location: 'Khumbu',
                author: 'Elena',
                experience: 'Everyone stops at the stupa, but a 10-minute scramble to this knoll gives a 360-degree Ama Dablam view.',
                image: 'https://images.unsplash.com/photo-1582261889146-277114757c2a?q=80&w=1200',
                likes: 212,
                date_posted: '2024-03-22',
                status: 'Approved',
                altitude: '2,990m',
                badge: 'Off-Beat',
                difficulty: 'MODERATE'
            },
            {
                title: 'Crystal Mountain hidden kora points',
                location: 'Dolpo',
                author: 'Mingma',
                experience: 'The sacred circumambulation points hidden in the shadow of the Crystal mountain.',
                image: 'https://images.unsplash.com/photo-1526718583451-e88ebf985a94?q=80&w=1200',
                likes: 176,
                date_posted: '2024-03-20',
                status: 'Approved',
                altitude: '4,500m',
                badge: 'Secret View',
                difficulty: 'MODERATE'
            },
            {
                title: 'Rara hidden pine ridge west shore',
                location: 'Rara',
                author: 'Lhakpa',
                experience: 'While tourists stay at the hotels, this ridge on the west offers total silence and the deepest blue views.',
                image: 'https://images.unsplash.com/photo-1506197603485-610214301987?q=80&w=1200',
                likes: 189,
                date_posted: '2024-03-18',
                status: 'Approved',
                altitude: '4,150m',
                badge: 'Restricted',
                difficulty: 'HARD'
            },
            {
                title: 'Rupche hidden waterfall bowl',
                location: 'Langtang',
                author: 'Tenzing',
                experience: 'A giant natural bowl behind the cliffs that creates a mist-filled amphitheater during the monsoon exit.',
                image: 'https://images.unsplash.com/photo-1544717305-2782549b5136?q=80&w=1200',
                likes: 145,
                date_posted: '2024-03-15',
                status: 'Approved',
                altitude: '3,880m',
                badge: 'Hidden',
                difficulty: 'MODERATE'
            },
            {
                title: 'Pungyen hidden glacier wall',
                location: 'Manaslu',
                author: 'Pasang',
                experience: 'A vertical perspective of the ice wall that only local herders know how to access safely.',
                image: 'https://images.unsplash.com/photo-1552058544-f2b08422138a?q=80&w=1200',
                likes: 167,
                date_posted: '2024-03-12',
                status: 'Approved',
                altitude: '4,100m',
                badge: 'Sacred',
                difficulty: 'HARD'
            }
        ];

        for (const gem of gems) {
            await connection.query(
                `INSERT INTO gems (title, location, author, experience, image, likes, date_posted, status, altitude, badge, difficulty) 
                 VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
                [gem.title, gem.location, gem.author, gem.experience, gem.image, gem.likes, gem.date_posted, gem.status, gem.altitude, gem.badge, gem.difficulty]
            );
        }

        console.log('Migration and population successful!');
    } catch (err) {
        console.error('Migration failed:', err);
    } finally {
        if (connection) await connection.end();
    }
}

migrate();
