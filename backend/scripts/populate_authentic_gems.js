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

const gems = [
    { title: 'Thame upper yak trail beyond village', location: 'Khumbu', author: 'Mingma Sherpa', experience: 'A secret path used by herders that offers the most intimate view of the valley without any trekkers in sight.', image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=1200', likes: 124, date_posted: '2024-03-22', altitude: '3,800m', badge: 'Off-Beat', difficulty: 'MODERATE' },
    { title: 'Khumjung hidden monastery backside ridge', location: 'Khumbu', author: 'Lhakpa Lama', experience: 'Behind the famous monastery lies a ridge walk known only to monks, leading to a perfect prayer flag point.', image: 'https://images.unsplash.com/photo-1582261889146-277114757c2a?q=80&w=1200', likes: 89, date_posted: '2024-03-20', altitude: '3,790m', badge: 'Sacred', difficulty: 'EASY' },
    { title: 'Phortse ridge grazing trail', location: 'Khumbu', author: 'Pasang Porter', experience: 'Standard trails stay low, but this grazing route hugs the upper ridge for a true eagles-eye view of Tengboche.', image: 'https://images.unsplash.com/photo-1526718583451-e88ebf985a94?q=80&w=1200', likes: 56, date_posted: '2024-03-18', altitude: '3,810m', badge: 'Rare', difficulty: 'HARD' },
    { title: 'Mong La secret sunrise knoll', location: 'Khumbu', author: 'Guide Pemba', experience: 'Everyone stops at the stupa, but a 10-minute scramble to this knoll gives a 360-degree Ama Dablam view.', image: 'https://images.unsplash.com/photo-1506197603485-610214301987?q=80&w=1200', likes: 212, date_posted: '2024-03-25', altitude: '3,975m', badge: 'Secret View', difficulty: 'MODERATE' },
    { title: 'Ashok stupa side ridge near Pangboche', location: 'Khumbu', author: 'Village Elder', experience: 'The oldest stupa in the region has a side ridge where the ancient meditation caves remain untouched.', image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=1200', likes: 78, date_posted: '2024-03-15', altitude: '3,930m', badge: 'Sacred', difficulty: 'MODERATE' },
    { title: 'Langshisha hidden side valley', location: 'Langtang', author: 'Dawa Tamang', experience: 'Beyond the last lodge, this side valley is where the wild blue sheep graze on the edge of the glacier.', image: 'https://images.unsplash.com/photo-1582261889146-277114757c2a?q=80&w=1200', likes: 94, date_posted: '2024-03-21', altitude: '4,100m', badge: 'Hidden', difficulty: 'HARD' },
    { title: 'Kyanjin yak pasture upper basin', location: 'Langtang', author: 'Cheese Factory Staff', experience: 'Follow the small stream from the factory to find the upper basin where the air is perfectly silent.', image: 'https://images.unsplash.com/photo-1526718583451-e88ebf985a94?q=80&w=1200', likes: 67, date_posted: '2024-03-19', altitude: '3,850m', badge: 'Rare', difficulty: 'EASY' },
    { title: 'Rupche hidden waterfall bowl', location: 'Langtang', author: 'Local Shepherd', experience: 'A giant natural bowl behind the cliffs that catches the afternoon sun and mist from a secret fall.', image: 'https://images.unsplash.com/photo-1506197603485-610214301987?q=80&w=1200', likes: 143, date_posted: '2024-03-24', altitude: '3,500m', badge: 'Hidden', difficulty: 'MODERATE' },
    { title: 'Sherpagaon upper monastery trail', location: 'Langtang', author: 'Sonam Lama', experience: 'The old monk path connecting original settlements, far above the main river trail.', image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=1200', likes: 52, date_posted: '2024-03-17', altitude: '2,500m', badge: 'Rare', difficulty: 'EASY' },
    { title: 'Pungyen hidden glacier wall', location: 'Manaslu', author: 'Manaslu Guide', experience: 'A vertical perspective of the ice wall that only those who stray from the base camp path ever see.', image: 'https://images.unsplash.com/photo-1582261889146-277114757c2a?q=80&w=1200', likes: 115, date_posted: '2024-03-23', altitude: '4,050m', badge: 'Restricted', difficulty: 'HARD' },
    { title: 'Samagaun old mani-wall village lanes', location: 'Manaslu', author: 'Elder Nima', experience: 'Get lost in the original stone corridors of the village where the history of Tsum is carved in stone.', image: 'https://images.unsplash.com/photo-1526718583451-e88ebf985a94?q=80&w=1200', likes: 88, date_posted: '2024-03-20', altitude: '3,530m', badge: 'Rare', difficulty: 'MODERATE' },
    { title: 'Chumling cave gompa trail', location: 'Tsum Valley', author: 'Tsum Scout', experience: 'An ancient route used by pilgrims to reach the meditation caves overlooking the valley.', image: 'https://images.unsplash.com/photo-1506197603485-610214301987?q=80&w=1200', likes: 64, date_posted: '2024-03-16', altitude: '2,385m', badge: 'Sacred', difficulty: 'MODERATE' },
    { title: 'Crystal Mountain hidden kora points', location: 'Dolpo', author: 'Bon Monk', experience: 'The sacred circumambulation points hidden in the shadow of the Crystal mountain.', image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=1200', likes: 176, date_posted: '2024-03-25', altitude: '4,850m', badge: 'Restricted', difficulty: 'HARD' },
    { title: 'Lo Manthang hidden royal cave tunnels', location: 'Mustang', author: 'Palace Guard', experience: 'Centuries-old tunnels beneath the city that once served as secret escapes for the royals.', image: 'https://images.unsplash.com/photo-1582261889146-277114757c2a?q=80&w=1200', likes: 230, date_posted: '2024-03-26', altitude: '3,840m', badge: 'Secret', difficulty: 'MODERATE' },
    { title: 'Yara ghost cliff dwellings', location: 'Mustang', author: 'Horseman Tashi', experience: 'Ancient sky caves abandoned by the first settlers, accessible only via a narrow ridge.', image: 'https://images.unsplash.com/photo-1526718583451-e88ebf985a94?q=80&w=1200', likes: 189, date_posted: '2024-03-24', altitude: '3,650m', badge: 'Rare', difficulty: 'HARD' },
    { title: 'Beding hidden upper mani trail', location: 'Rolwaling', author: 'Beding Local', experience: 'The high-altitude prayer wall overlooking the entire village, known only to those who carry wood.', image: 'https://images.unsplash.com/photo-1506197603485-610214301987?q=80&w=1200', likes: 45, date_posted: '2024-03-14', altitude: '3,700m', badge: 'Sacred', difficulty: 'MODERATE' },
    { title: 'Na yak meadow backside ridge', location: 'Rolwaling', author: 'Yak Herder', experience: 'Where the yaks go when the weather turns; a ridge offering total isolation and glacial views.', image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=1200', likes: 92, date_posted: '2024-03-19', altitude: '4,150m', badge: 'Rare', difficulty: 'MODERATE' },
    { title: 'Rara hidden pine ridge west shore', location: 'Rara', author: 'Park Warden', experience: 'While tourists stay at the hotels, this ridge on the west shore offers the best emerald reflection.', image: 'https://images.unsplash.com/photo-1582261889146-277114757c2a?q=80&w=1200', likes: 156, date_posted: '2024-03-25', altitude: '2,990m', badge: 'Secret View', difficulty: 'EASY' },
    { title: 'Murma secret sunset ridge', location: 'Rara', author: 'Murma Villager', experience: 'The point where the villagers go to watch the lake turn golden every evening.', image: 'https://images.unsplash.com/photo-1526718583451-e88ebf985a94?q=80&w=1200', likes: 134, date_posted: '2024-03-23', altitude: '3,150m', badge: 'Rare', difficulty: 'MODERATE' }
];

async function run() {
    const connection = await mysql.createConnection(dbConfig);
    try {
        console.log('Clearing existing gems...');
        await connection.execute('DELETE FROM gems');

        console.log(`Inserting ${gems.length} authentic Nepal gems...`);
        for (const gem of gems) {
            await connection.execute(
                `INSERT INTO gems (title, location, author, experience, image, likes, date_posted, status, altitude, badge, difficulty) 
                 VALUES (?, ?, ?, ?, ?, ?, ?, 'Approved', ?, ?, ?)`,
                [gem.title, gem.location, gem.author, gem.experience, gem.image, gem.likes, gem.date_posted, gem.altitude, gem.badge, gem.difficulty]
            );
        }
        console.log('✅ Successfully populated authentic local gems!');
    } catch (err) {
        console.error('❌ Error populating gems:', err.message);
    } finally {
        await connection.end();
    }
}

run();
