
const db = require('../config/db');

/**
 * UTILITY CONTROLLER
 * Handles common features like category lists and global search.
 */

// 1. Fetch all trek categories
const fetchCategories = async (req, res, next) => {
    try {
        const sql = 'SELECT * FROM categories ORDER BY name ASC';
        const [rows] = await db.query(sql);
        res.json(rows);
    } catch (err) {
        next(err);
    }
};

// 2. Global Search (Search across Treks, Gems, and Guides)
const handleSearch = async (req, res, next) => {
    try {
        const query = req.query.q || '';
        if (!query) return res.json({ treks: [], gems: [], guides: [], total: 0 });

        const searchVal = `%${query}%`;

        // Search Treks
        const [treks] = await db.query(
            `SELECT id, name, region, image as photo FROM treks WHERE name LIKE ? OR region LIKE ? LIMIT 5`, 
            [searchVal, searchVal]
        );
        
        // Search Hidden Gems
        const [gems] = await db.query(
            `SELECT id, title as name, location as region, image as photo FROM gems WHERE (title LIKE ? OR location LIKE ?) AND status="Approved" LIMIT 5`, 
            [searchVal, searchVal]
        );
        
        // Search Guides
        const [guides] = await db.query(
            `SELECT id, name, role as region, photo FROM guides_porters WHERE name LIKE ? OR role LIKE ? LIMIT 5`, 
            [searchVal, searchVal]
        );

        res.json({
            treks,
            gems,
            guides,
            total: treks.length + gems.length + guides.length
        });
    } catch (err) {
        next(err);
    }
};

// 3. Fetch Trekking Resources (Permits, Gear, FAQs)
const fetchResources = async (req, res, next) => {
    try {
        // Since resources are relatively static, we return them directly
        // In a larger app, these would come from the DB
        res.json({
            permits: {
                foreigners: [
                    { name: 'TIMS Card', requirement: 'Mandatory for all trekking regions', fee: 'NPR 2,000' },
                    { name: 'National Park Permit', requirement: 'Required for EBC, Langtang, etc.', fee: 'NPR 3,000' },
                    { name: 'ACAP Permit', requirement: 'Required for Annapurna region', fee: 'NPR 3,000' }
                ],
                nepali: [
                    { name: 'Identity Verification', requirement: 'Citizenship or Passport', fee: 'Free' },
                    { name: 'National Park Entry', requirement: 'Mandatory at checkpoints', fee: 'NPR 100' },
                    { name: 'Local Area Registration', requirement: 'Only in specific restricted hubs', fee: 'Nominal' }
                ]
            }
        });
    } catch (err) {
        next(err);
    }
};

module.exports = {
    fetchCategories,
    handleSearch,
    fetchResources
};
