-- ADD SOCIAL FEATURES TO GEMS
USE trekko_db;

-- Add rating columns to gems table if they don't exist
ALTER TABLE gems ADD COLUMN rating DECIMAL(3,2) DEFAULT 4.5;
ALTER TABLE gems ADD COLUMN review_count INT DEFAULT 1;

-- Create gem_comments table
CREATE TABLE IF NOT EXISTS gem_comments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    gem_id INT NOT NULL,
    user_name VARCHAR(100) NOT NULL,
    text TEXT NOT NULL,
    date_posted TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (gem_id) REFERENCES gems(id) ON DELETE CASCADE
);

-- Seed some initial comments for Khumbu gems
INSERT INTO gem_comments (gem_id, user_name, text) VALUES 
(1, 'Adventurer Alex', 'Following this trail was the highlight of my trip. Not a single soul in sight!'),
(1, 'Lhakpa S.', 'The yak shelters near the end are a great place to rest.'),
(2, 'Monk Path Finder', 'The view from the ridge is spiritual.'),
(4, 'Sunrise Chaser', 'The scramble is well worth the 360-degree view. Ama Dablam looks massive!');
