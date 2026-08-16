-- POPULATE AUTHENTIC LOCAL GEMS
USE trekko_db;

-- Clearing existing mock gems
DELETE FROM gems;

INSERT INTO gems (title, location, author, experience, image, likes, date_posted) VALUES 
-- EVEREST / KHUMBU
('Thame upper yak trail beyond village', 'Khumbu', 'Mingma Sherpa', 'A secret path used by herders that offers the most intimate view of the valley without any trekkers in sight.', 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=1200', 124, '2024-03-22'),
('Khumjung hidden monastery backside ridge', 'Khumbu', 'Lhakpa Lama', 'Behind the famous monastery lies a ridge walk known only to monks, leading to a perfect prayer flag point.', 'https://images.unsplash.com/photo-1582261889146-277114757c2a?q=80&w=1200', 89, '2024-03-20'),
('Phortse ridge grazing trail', 'Khumbu', 'Pasang Porter', 'Standard trails stay low, but this grazing route hugs the upper ridge for a true eagles-eye view of Tengboche.', 'https://images.unsplash.com/photo-1526718583451-e88ebf985a94?q=80&w=1200', 56, '2024-03-18'),
('Mong La secret sunrise knoll', 'Khumbu', 'Guide Pemba', 'Everyone stops at the stupa, but a 10-minute scramble to this knoll gives a 360-degree Ama Dablam view.', 'https://images.unsplash.com/photo-1506197603485-610214301987?q=80&w=1200', 212, '2024-03-25'),
('Ashok stupa side ridge near Pangboche', 'Khumbu', 'Village Elder', 'The oldest stupa in the region has a side ridge where the ancient meditation caves remain untouched.', 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=1200', 78, '2024-03-15'),

-- LANGTANG / HELAMBU
('Langshisha hidden side valley', 'Langtang', 'Dawa Tamang', 'Beyond the last lodge, this side valley is where the wild blue sheep graze on the edge of the glacier.', 'https://images.unsplash.com/photo-1582261889146-277114757c2a?q=80&w=1200', 94, '2024-03-21'),
('Kyanjin yak pasture upper basin', 'Langtang', 'Cheese Factory Staff', 'Follow the small stream from the factory to find the upper basin where the air is perfectly silent.', 'https://images.unsplash.com/photo-1526718583451-e88ebf985a94?q=80&w=1200', 67, '2024-03-19'),
('Rupche hidden waterfall bowl', 'Langtang', 'Local Shepherd', 'A giant natural bowl behind the cliffs that catches the afternoon sun and mist from a secret fall.', 'https://images.unsplash.com/photo-1506197603485-610214301987?q=80&w=1200', 143, '2024-03-24'),
('Sherpagaon upper monastery trail', 'Langtang', 'Sonam Lama', 'The old monk path connecting original settlements, far above the main river trail.', 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=1200', 52, '2024-03-17'),

-- MANASLU / TSUM / GANESH
('Pungyen hidden glacier wall', 'Manaslu', 'Manaslu Guide', 'A vertical perspective of the ice wall that only those who stray from the base camp path ever see.', 'https://images.unsplash.com/photo-1582261889146-277114757c2a?q=80&w=1200', 115, '2024-03-23'),
('Samagaun old mani-wall village lanes', 'Manaslu', 'Elder Nima', 'Get lost in the original stone corridors of the village where the history of Tsum is carved in stone.', 'https://images.unsplash.com/photo-1526718583451-e88ebf985a94?q=80&w=1200', 88, '2024-03-20'),
('Chumling cave gompa trail', 'Tsum Valley', 'Tsum Scout', 'An ancient route used by pilgrims to reach the meditation caves overlooking the valley.', 'https://images.unsplash.com/photo-1506197603485-610214301987?q=80&w=1200', 64, '2024-03-16'),

-- DOLPO / MUSTANG
('Crystal Mountain hidden kora points', 'Dolpo', 'Bon Monk', 'The sacred circumambulation points hidden in the shadow of the Crystal mountain.', 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=1200', 176, '2024-03-25'),
('Lo Manthang hidden royal cave tunnels', 'Mustang', 'Palace Guard', 'Centuries-old tunnels beneath the city that once served as secret escapes for the royals.', 'https://images.unsplash.com/photo-1582261889146-277114757c2a?q=80&w=1200', 230, '2024-03-26'),
('Yara ghost cliff dwellings', 'Mustang', 'Horseman Tashi', 'Ancient sky caves abandoned by the first settlers, accessible only via a narrow ridge.', 'https://images.unsplash.com/photo-1526718583451-e88ebf985a94?q=80&w=1200', 189, '2024-03-24'),

-- ROLWALING / TSHO ROLPA
('Beding hidden upper mani trail', 'Rolwaling', 'Beding Local', 'The high-altitude prayer wall overlooking the entire village, known only to those who carry wood.', 'https://images.unsplash.com/photo-1506197603485-610214301987?q=80&w=1200', 45, '2024-03-14'),
('Na yak meadow backside ridge', 'Rolwaling', 'Yak Herder', 'Where the yaks go when the weather turns; a ridge offering total isolation and glacial views.', 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=1200', 92, '2024-03-19'),

-- FAR WEST
('Rara hidden pine ridge west shore', 'Rara', 'Park Warden', 'While tourists stay at the hotels, this ridge on the west shore offers the best emerald reflection.', 'https://images.unsplash.com/photo-1582261889146-277114757c2a?q=80&w=1200', 156, '2024-03-25'),
('Murma secret sunset ridge', 'Rara', 'Murma Villager', 'The point where the villagers go to watch the lake turn golden every evening.', 'https://images.unsplash.com/photo-1526718583451-e88ebf985a94?q=80&w=1200', 134, '2024-03-23');
