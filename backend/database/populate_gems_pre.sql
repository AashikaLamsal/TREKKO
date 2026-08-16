-- POPULATE AUTHENTIC HIDDEN GEMS
USE trekko_db;

-- Clear existing gems to avoid duplicates
DELETE FROM gems;

-- Reset auto-increment
ALTER TABLE gems AUTO_INCREMENT = 1;

-- Add altitude and status and difficulty columns if missing (handled by common pattern in trekko)
-- Since I don't have a direct migration for these columns yet, I will check the schema or just use what's available.
-- Actually, the screenshot shows specific data. I should ensure the gems table can hold it.

-- Let's check the gems table columns first.
