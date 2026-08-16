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
    image LONGTEXT,
    lat DECIMAL(10, 8),
    lng DECIMAL(11, 8),
    amenities TEXT,
    safety_hospital VARCHAR(255),
    safety_contact VARCHAR(100),
    hazards TEXT,
    weather_advisory TEXT,
    current_weather TEXT
);

CREATE TABLE IF NOT EXISTS gems (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    location VARCHAR(255),
    author VARCHAR(100),
    experience TEXT,
    image LONGTEXT,
    likes INT DEFAULT 0,
    date_posted VARCHAR(50)
);

CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(100) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role ENUM('admin', 'user') DEFAULT 'user',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS itinerary (
    id INT AUTO_INCREMENT PRIMARY KEY,
    trek_id INT,
    user_id INT,
    status VARCHAR(50),
    plan_data LONGTEXT,
    FOREIGN KEY (trek_id) REFERENCES treks(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS guides_porters (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(120) NOT NULL,
    role ENUM('Guide', 'Porter') NOT NULL,
    experience_years INT DEFAULT 0,
    language VARCHAR(255),
    phone VARCHAR(50),
    story TEXT,
    history_json TEXT,
    specialties_json TEXT,
    rating DECIMAL(2,1) DEFAULT 4.8,
    photo VARCHAR(500),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS bookings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    trek_id INT NOT NULL,
    user_id INT NOT NULL,
    staff_id INT NOT NULL,
    booking_date DATE NOT NULL,
    explorer_email VARCHAR(255) NOT NULL,
    status VARCHAR(50) DEFAULT 'Confirmed',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (trek_id) REFERENCES treks(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (staff_id) REFERENCES guides_porters(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS hotel_bookings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    full_name VARCHAR(120) NOT NULL,
    email VARCHAR(255) NOT NULL,
    location VARCHAR(255) NOT NULL,
    check_in DATE NOT NULL,
    check_out DATE NOT NULL,
    guests INT DEFAULT 1,
    accommodation_type VARCHAR(80) DEFAULT 'Any',
    special_requests TEXT,
    status VARCHAR(50) DEFAULT 'Pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS hotels (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    location VARCHAR(255),
    region VARCHAR(100),
    price VARCHAR(100),
    image LONGTEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Step 3: Populate with ALL Trek details
-- Clearing existing data safely
SET FOREIGN_KEY_CHECKS = 0;
TRUNCATE TABLE itinerary;
TRUNCATE TABLE users;
TRUNCATE TABLE bookings;
TRUNCATE TABLE hotel_bookings;
DELETE FROM guides_porters;
DELETE FROM treks;
SET FOREIGN_KEY_CHECKS = 1;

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

-- HIDDEN GEMS
INSERT INTO gems (title, location, author, experience, image, likes, date_posted) VALUES 
('Secret Waterfall', 'Shivapuri', 'Aashik', 'Found this amazing waterfall just 2 hours from Kathmandu!', 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=1200', 24, '2024-03-20'),
('Local Homestay', 'Bandipur', 'Elena', 'The best Dal Bhat I ever had. Highly recommended!', 'https://images.unsplash.com/photo-1582261889146-277114757c2a?q=80&w=1200', 42, '2024-03-18');

-- GUIDES & PORTERS
INSERT INTO guides_porters (name, role, experience_years, language, phone, story, history_json, specialties_json, rating, photo) VALUES
('Tenzing Sherpa', 'Guide', 11, 'English, Nepali, Sherpa', '+977-9800000001', 'I started as a porter and became a certified guide. I focus on safe acclimatization and sharing mountain culture with trekkers.', '["11 years leading Annapurna and Everest groups","Managed high-altitude emergency coordination","Known for beginner-friendly briefing sessions"]', '["Route planning","Altitude safety","Cultural interpretation"]', 4.9, 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?q=80&w=800'),
('Mingma Gurung', 'Guide', 8, 'English, Nepali, Hindi', '+977-9800000002', 'Each trek is a story, not just a destination. I love guiding small groups and teaching mountain readiness.', '["8 years as trekking guide","Specializes in family and mixed-experience groups","Experienced in Langtang and Mardi routes"]', '["Client briefing","Weather-aware navigation","First aid support"]', 4.8, 'https://images.unsplash.com/photo-1552058544-f2b08422138a?q=80&w=800'),
('Pasang Tamang', 'Porter', 9, 'Nepali, Basic English', '+977-9800000003', 'Supporting trekkers is my pride. I keep load balance, pace, and morale steady from start to finish.', '["9 years porter experience","Handles multi-day load logistics","Trusted by repeat expedition teams"]', '["Load support","Camp logistics","Steady pacing"]', 4.8, 'https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?q=80&w=800'),
('Nima Rai', 'Porter', 6, 'Nepali, English', '+977-9800000004', 'I work closely with guides so trekkers can focus on the mountain and enjoy the journey.', '["6 years on Annapurna and Manaslu trails","Strong in difficult weather transitions","Carries technical and camping gear safely"]', '["Technical gear handling","Trail endurance","Team coordination"]', 4.7, 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=800');

-- HOTELS
INSERT INTO hotels (name, location, region, price, image) VALUES
('Namche Bazaar Lodge', 'Namche Bazaar', 'Khumbu', 15.00, 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=1200'),
('Gorak Shep Rest House', 'Gorak Shep', 'Khumbu', 10.00, 'https://images.unsplash.com/photo-1582261889146-277114757c2a?q=80&w=1200'),
('Pokhara Lakeside Inn', 'Pokhara', 'Annapurna', 35.00, 'https://images.unsplash.com/photo-1526718583451-e88ebf985a94?q=80&w=1200'),
('Annapurna View Guest House', 'Ghandruk', 'Annapurna', 12.00, 'https://images.unsplash.com/photo-1506197603485-610214301987?q=80&w=1200'),
('Thamel Boutique Hotel', 'Thamel', 'Kathmandu', 55.00, 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=1200'),
('Lukla Mountain Teahouse', 'Lukla', 'Khumbu', 8.00, 'https://images.unsplash.com/photo-1582261889146-277114757c2a?q=80&w=1200');
