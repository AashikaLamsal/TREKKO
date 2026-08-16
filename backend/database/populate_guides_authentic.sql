-- POPULATE AUTHENTIC GUIDES AND PORTERS
USE trekko_db;

-- Clear existing guides to avoid duplicates
DELETE FROM guides_porters;

INSERT INTO guides_porters (name, role, experience_years, language, phone, story, history_json, specialties_json, rating, photo) VALUES
(
    'Dorje Lama', 
    'Porter', 
    5, 
    'English, Nepali', 
    '+977-9841234567', 
    'I am an experienced trekking guide from Solu-Khumbu with over 5 years of guiding experience in the mountains of Nepal. I have led groups to EBC and Annapurna, ensuring safety and comfort while sharing the rich local Sherpa culture.', 
    '["5 years leading Khumbu expeditions","Successfully crossed Chola Pass with groups","Expert in high-altitude logistics"]', 
    '["Trekking Guide", "High-Altitude Trekking", "Everest Region", "Annapurna Region", "Chola Pass", "Peak Climbing", "Mountain Safety", "First Aid", "Cultural Tours"]', 
    4.7, 
    'https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=800'
),
(
    'Lhakpa Tenzing', 
    'Guide', 
    8, 
    'English, Nepali', 
    '+977-9856789012', 
    'I am a passionate trekking guide with more than 8 years of experience in the mountains of Nepal. I have guided many treks in Everest, Annapurna, and Langtang regions, helping travelers safely reach their goals while enjoying every moment of the journey. I take pride in providing friendly support, sharing local culture, and making each trek a unique and unforgettable experience.', 
    '["8 years as a certified mountain guide","Specialist in Everest Base Camp routes","Lead groups through remote Langtang villages"]', 
    '["Everest Base Camp Trek", "Annapurna Circuit", "Langtang Valley", "High-Altitude Trekking", "Expedition Support", "Local Culture", "Sunrise Viewpoints", "First Aid", "Group Leadership"]', 
    4.8, 
    'https://images.unsplash.com/photo-1506197603485-610214301987?q=80&w=800'
),
(
    'Pasang Sherpa', 
    'Guide', 
    12, 
    'English, Nepali', 
    '+977-9812345678', 
    'I am an adventure-focused trekking guide with 12 years of experience in the Himalayas. I specialize in off-the-beaten-path routes and remote village tours. My goal is to ensure every trekker discovers the hidden beauty of Nepal through high-altitude hiking, photography, and safe mountain management.', 
    '["12 years of Himalayan exploration","Successfully led over 50 groups through Manaslu Circuit","Expert mountain photographer and safety officer"]', 
    '["Manaslu Circuit", "Off-the-beaten-path treks", "Remote Village Tours", "High-Altitude Hiking", "Trek Planning", "Mountain Photography", "Camping Treks", "Safety Management"]', 
    4.9, 
    'https://images.unsplash.com/photo-1582261889146-277114757c2a?q=80&w=800'
);
