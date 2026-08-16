USE trekko_db;

CREATE TABLE IF NOT EXISTS admin_itineraries (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255),
    region VARCHAR(255),
    days INT,
    difficulty VARCHAR(50),
    guide VARCHAR(255),
    arrival DATE,
    departure DATE,
    emergency_info TEXT,
    day_plans_json LONGTEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
