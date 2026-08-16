
-- Production Upgrade Migration
USE trekko_db;

-- 1. Create Categories Table
CREATE TABLE IF NOT EXISTS categories (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    slug VARCHAR(100) NOT NULL UNIQUE,
    image_url VARCHAR(500)
);

-- 2. Create Reviews Table
CREATE TABLE IF NOT EXISTS reviews (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    trek_id INT NOT NULL,
    rating INT NOT NULL,
    comment TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (trek_id) REFERENCES treks(id) ON DELETE CASCADE
);

-- 3. Create Bookmarks Table
CREATE TABLE IF NOT EXISTS bookmarks (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    trek_id INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE KEY unique_bookmark (user_id, trek_id),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (trek_id) REFERENCES treks(id) ON DELETE CASCADE
);

-- 4. Update Treks Table
ALTER TABLE treks ADD COLUMN category_id INT;
ALTER TABLE treks ADD COLUMN hero_image VARCHAR(500);
ALTER TABLE treks ADD COLUMN region_image VARCHAR(500);
ALTER TABLE treks ADD COLUMN gallery_images_json TEXT;

-- 5. Update Gems Table with Status
ALTER TABLE gems ADD COLUMN status VARCHAR(20) DEFAULT 'Approved';

-- 6. Seed Categories
INSERT IGNORE INTO categories (name, slug, image_url) VALUES 
('Short Treks', 'short-treks', 'https://images.unsplash.com/photo-1544735716-392fe2489ffa'),
('High Altitude', 'high-altitude', 'https://images.unsplash.com/photo-1521292270410-a8c4d716d518'),
('Luxury Expeditions', 'luxury-expeditions', 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b'),
('Cultural Walks', 'cultural-walks', 'https://images.unsplash.com/photo-1518767128-8f2fdf7f94c0');

-- 7. Initial Data Clean-up
UPDATE treks SET category_id = 1 WHERE category_id IS NULL;
UPDATE treks SET hero_image = image WHERE hero_image IS NULL;
UPDATE treks SET region_image = image WHERE region_image IS NULL;
UPDATE treks SET gallery_images_json = '[]' WHERE gallery_images_json IS NULL;

-- 8. Create Hotel Bookings Table
CREATE TABLE IF NOT EXISTS hotel_bookings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    full_name VARCHAR(255),
    email VARCHAR(255),
    location VARCHAR(255),
    check_in DATE,
    check_out DATE,
    guests INT,
    accommodation_type VARCHAR(100),
    special_requests TEXT,
    status ENUM('Pending', 'Confirmed', 'Cancelled') DEFAULT 'Pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
);
