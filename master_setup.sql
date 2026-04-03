-- MASTER DATABASE SETUP FOR TREKKO
-- Step 1: Create and use the database
CREATE DATABASE IF NOT EXISTS trekko_db;
USE trekko_db;

-- Step 2: Create the tables
CREATE TABLE IF NOT EXISTS treks (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    region VARCHAR(100),
    days INT,
    difficulty VARCHAR(50),
    maxAltitude INT,
    description TEXT,
    image VARCHAR(500),
    lat DECIMAL(10, 8),
    lng DECIMAL(11, 8),
    amenities TEXT,
    safety_hospital VARCHAR(255),
    safety_contact VARCHAR(100)
);

CREATE TABLE IF NOT EXISTS gems (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    location VARCHAR(255),
    author VARCHAR(100),
    experience TEXT,
    image VARCHAR(500),
    likes INT DEFAULT 0,
    date_posted VARCHAR(50)
);

CREATE TABLE IF NOT EXISTS itinerary (
    id INT AUTO_INCREMENT PRIMARY KEY,
    trek_id INT,
    user_id INT,
    status VARCHAR(50)
);

-- Step 3: Populate with ALL Trek details
-- Clearing existing data first to avoid duplicates
DELETE FROM treks;

INSERT INTO treks (name, region, days, difficulty, maxAltitude, description, image, lat, lng, amenities, safety_hospital, safety_contact) VALUES 
-- SHORT TREKS (1-5 Days)
('Nagarkot Panorama', 'Kathmandu Valley', 2, 'Easy', 2175, 'A short trek with breathtaking sunrise and mountain views.', 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=1200', 27.7172, 85.5214, 'Hotels, WiFi', 'Nagarkot Hospital', '100'),
('Chisapani Hike', 'Kathmandu Valley', 3, 'Easy', 2215, 'Entry point to Langtang, great for nature lovers.', 'https://images.unsplash.com/photo-1582261889146-277114757c2a?q=80&w=1200', 27.8200, 85.4500, 'Tea Houses', 'Kathmandu Medical College', '100'),
('Dhampus Village', 'Annapurna', 2, 'Easy', 1650, 'A beautiful ethnic Gurung village trek near Pokhara.', 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=1200', 28.2980, 83.8420, 'Homestays, Electricity', 'Pokhara Hospital', '100'),
('Australian Camp', 'Annapurna', 3, 'Easy', 2060, 'Very easy trek with stunning Machhapuchhre views.', 'https://images.unsplash.com/photo-1506197603485-610214301987?q=80&w=1200', 28.3000, 83.8333, 'Lodges', 'Pokhara Hospital', '100'),
('Ghorepani Poon Hill', 'Annapurna', 5, 'Easy', 3210, 'One of the most popular short treks in Nepal.', 'https://images.unsplash.com/photo-1582261889146-277114757c2a?q=80&w=1200', 28.4000, 83.7000, 'Luxury Tea Houses', 'Pokhara Hospital', '100'),
('Ghandruk Village', 'Annapurna', 3, 'Easy', 2012, 'Traditional Gurung cultural heritage site.', 'https://images.unsplash.com/photo-1526718583451-e88ebf985a94?q=80&w=1200', 28.3747, 83.8055, 'Museums, Homestays', 'Pokhara Hospital', '100'),

-- MODERATE TREKS (6-12 Days)
('Tsho Rolpa Lake', 'Rolwaling', 9, 'Moderate', 4580, 'A hidden gem involving a stunning glacial lake.', 'https://images.unsplash.com/photo-1582261889146-277114757c2a?q=80&w=1200', 27.8550, 86.4670, 'Remote Lodges', 'Charikot Hospital', '1144'),
('Langtang Valley', 'Langtang', 8, 'Moderate', 4984, 'The valley of glaciers, cultural and scenic.', 'https://images.unsplash.com/photo-1506197603485-610214301987?q=80&w=1200', 28.2100, 85.5600, 'Tea Houses, Cheese Factory', 'Bamboo Clinic', '103'),
('Mardi Himal', 'Annapurna', 7, 'Moderate', 4500, 'Up-close views of the Fishtail mountain on a relatively new trail.', 'https://images.unsplash.com/photo-1526718583451-e88ebf985a94?q=80&w=1200', 28.4842, 83.8964, 'Forest Camps', 'Pokhara Hospital', '100'),
('Gosaikunda Lake', 'Langtang', 7, 'Moderate', 4380, 'Holy alpine lakes with religious significance.', 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=1200', 28.1000, 85.4000, 'Basic Tea Houses', 'Dhunche Hospital', '100'),
('Annapurna Base Camp', 'Annapurna', 10, 'Moderate', 4130, 'Classic trek to the heart of the Annapurna massif.', 'https://images.unsplash.com/photo-1582261889146-277114757c2a?q=80&w=1200', 28.5300, 83.8700, 'Full Service Lodges', 'Pokhara Hospital', '100'),

-- LONG / EXTREME TREKS (13+ Days)
('Everest Base Camp', 'Khumbu', 12, 'Hard', 5364, 'Legendary trek to the roof of the world.', 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=1200', 27.8012, 86.7214, 'Internet, Tea Houses', 'Pheriche Clinic', '1144'),
('Everest Three Passes', 'Khumbu', 20, 'Extreme', 5535, 'The ultimate challenge in the Everest region.', 'https://images.unsplash.com/photo-1582261889146-277114757c2a?q=80&w=1200', 27.9700, 86.7400, 'High Altitude Lodges', 'Pheriche Clinic', '1144'),
('Manaslu Circuit Full', 'Manaslu', 18, 'Extreme', 5106, 'A remote circuit around the world’s 8th highest peak.', 'https://images.unsplash.com/photo-1526718583451-e88ebf985a94?q=80&w=1200', 28.5500, 84.5500, 'Larkya Pass, Restricted', 'Sama Gaon Clinic', '1144'),
('Upper Mustang', 'Mustang', 14, 'Hard', 3840, 'Walking through the ancient Kingdom of Lo.', 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=1200', 29.1800, 83.9500, 'Tibetan Culture, Caves', 'Jomsom Hospital', '100'),
('Kanchenjunga Circuit', 'East Nepal', 22, 'Extreme', 5143, 'Wild and remote trek to the far eastern border.', 'https://images.unsplash.com/photo-1506197603485-610214301987?q=80&w=1200', 27.7000, 88.0000, 'Camping, Wilderness', 'Taplejung Hospital', '100'),
('Rara Lake Expedition', 'Far West', 14, 'Moderate', 2990, 'Trekking to the largest lake in Nepal.', 'https://images.unsplash.com/photo-1526718583451-e88ebf985a94?q=80&w=1200', 29.5200, 82.0800, 'Remote Camping', 'Jumla Hospital', '100');

-- POPULATE GEMS
INSERT INTO gems (title, location, author, experience, image, likes, date_posted) VALUES 
('Secret Waterfall', 'Shivapuri', 'Aashik', 'Found this amazing waterfall just 2 hours from Kathmandu!', 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=1200', 24, '2024-03-20'),
('Local Homestay', 'Bandipur', 'Elena', 'The best Dal Bhat I ever had. Highly recommended!', 'https://images.unsplash.com/photo-1582261889146-277114757c2a?q=80&w=1200', 42, '2024-03-18');
