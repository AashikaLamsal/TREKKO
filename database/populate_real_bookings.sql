-- Sample Real Bookings for Trekko
USE trekko_db;

-- 1. Ensure we have some users if they don't exist
INSERT IGNORE INTO users (id, username, email, password, role) VALUES
(2, 'johndoe', 'john@example.com', 'password123', 'user'),
(3, 'alice_trekker', 'alice@gmail.com', 'password123', 'user'),
(4, 'mountain_lover', 'mountain@trek.com', 'password123', 'user');

-- 2. Clear existing bookings to avoid duplicates if re-running
TRUNCATE TABLE bookings;

-- 3. Add some bookings with valid IDs
-- Assuming Dorje Lama (7), Lhakpa Tenzing (8)
INSERT INTO bookings (trek_id, user_id, staff_id, booking_date, explorer_email, status) VALUES
(39, 2, 7, '2024-11-15', 'john@example.com', 'Confirmed'), -- EBC
(38, 3, 8, '2024-10-20', 'alice@gmail.com', 'Completed'), -- ABC
(32, 4, 7, '2024-12-05', 'mountain@trek.com', 'Confirmed'), -- Ghorepani
(33, 2, 8, '2024-09-10', 'john@example.com', 'Completed'); -- Ghandruk
