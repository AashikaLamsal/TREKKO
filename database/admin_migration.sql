-- ADMIN & ROLE-BASED AUTH MIGRATION
USE trekko_db;

-- Add role column to users table
ALTER TABLE users ADD COLUMN role ENUM('admin', 'user') DEFAULT 'user';

-- Update existing user to admin (optional, for testing)
UPDATE users SET role = 'admin' WHERE id = 1;

-- Seed a new admin user: Aashika (as in images)
INSERT INTO users (username, email, password, role) 
VALUES ('admin_aashika', 'aashika@trekko.com', 'admin789', 'admin')
ON DUPLICATE KEY UPDATE role = 'admin';
