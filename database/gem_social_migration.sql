-- UPGRADE GEMS TABLE FOR SOCIAL FEATURES AND POPULATE AUTHENTIC DATA
USE trekko_db;

-- 1. Add new columns safely (ignoring errors if they already exist, though in this case we're resetting anyway)
-- We'll just run the ALTERS directly. If they fail because col exists, the next statements will still run.
-- However, to be cleaner, I will reset the table later anyway.

-- First, clear the table to ensure a clean slate for the authentic data
DELETE FROM gems;
ALTER TABLE gems AUTO_INCREMENT = 1;

-- Now add columns if they are missing
ALTER TABLE gems ADD COLUMN IF NOT EXISTS altitude VARCHAR(20);
ALTER TABLE gems ADD COLUMN IF NOT EXISTS badge VARCHAR(50);
ALTER TABLE gems ADD COLUMN IF NOT EXISTS difficulty VARCHAR(20);

-- 3. Populate with Authentic "Secret Nepal" Hidden Gems from screenshots
INSERT INTO gems (title, location, author, experience, image, likes, date_posted, status, altitude, badge, difficulty) VALUES 
(
    'Lo Manthang hidden royal cave tunnels', 
    'Mustang', 
    'Aashik', 
    'Centuries-old tunnels beneath the city that once served as secret escapes for the royals.', 
    'https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=1200', 
    230, 
    '2024-03-24', 
    'Approved', 
    '4,919m', 
    'Rare', 
    'HARD'
),
(
    'Mong La secret sunrise knoll', 
    'Khumbu', 
    'Elena', 
    'Everyone stops at the stupa, but a 10-minute scramble to this knoll gives a 360-degree Ama Dablam view.', 
    'https://images.unsplash.com/photo-1582261889146-277114757c2a?q=80&w=1200', 
    212, 
    '2024-03-22', 
    'Approved', 
    '2,990m', 
    'Off-Beat', 
    'MODERATE'
),
(
    'Crystal Mountain hidden kora points', 
    'Dolpo', 
    'Mingma', 
    'The sacred circumambulation points hidden in the shadow of the Crystal mountain.', 
    'https://images.unsplash.com/photo-1526718583451-e88ebf985a94?q=80&w=1200', 
    176, 
    '2024-03-20', 
    'Approved', 
    '4,500m', 
    'Secret View', 
    'MODERATE'
),
(
    'Rara hidden pine ridge west shore', 
    'Rara', 
    'Lhakpa', 
    'While tourists stay at the hotels, this ridge on the west offers total silence and the deepest blue views.', 
    'https://images.unsplash.com/photo-1506197603485-610214301987?q=80&w=1200', 
    189, 
    '2024-03-18', 
    'Approved', 
    '4,150m', 
    'Restricted', 
    'HARD'
),
(
    'Rupche hidden waterfall bowl', 
    'Langtang', 
    'Tenzing', 
    'A giant natural bowl behind the cliffs that creates a mist-filled amphitheater during the monsoon exit.', 
    'https://images.unsplash.com/photo-1544717305-2782549b5136?q=80&w=1200', 
    145, 
    '2024-03-15', 
    'Approved', 
    '3,880m', 
    'Hidden', 
    'MODERATE'
),
(
    'Pungyen hidden glacier wall', 
    'Manaslu', 
    'Pasang', 
    'A vertical perspective of the ice wall that only local herders know how to access safely.', 
    'https://images.unsplash.com/photo-1552058544-f2b08422138a?q=80&w=1200', 
    167, 
    '2024-03-12', 
    'Approved', 
    '4,100m', 
    'Sacred', 
    'HARD'
);
