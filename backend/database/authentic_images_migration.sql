-- UPDATE TREKS WITH AUTHENTIC HIMALAYAN IMAGES
USE trekko_db;

-- Short Treks
UPDATE treks SET image = 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=1200' WHERE name = 'Nagarkot Panorama';
UPDATE treks SET image = 'https://images.unsplash.com/photo-1520113112115-f411d73bb8ec?q=80&w=1200' WHERE name = 'Chisapani Hike';
UPDATE treks SET image = 'https://images.unsplash.com/photo-1506197603485-610214301987?q=80&w=1200' WHERE name = 'Dhampus Village';
UPDATE treks SET image = 'https://images.unsplash.com/photo-1527668752968-14dc70a274dd?q=80&w=1200' WHERE name = 'Australian Camp';
UPDATE treks SET image = 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?q=80&w=1200' WHERE name = 'Ghorepani Poon Hill';
UPDATE treks SET image = 'https://images.unsplash.com/photo-1588661793540-bb742965bf19?q=80&w=1200' WHERE name = 'Ghandruk Village';

-- Moderate Treks
UPDATE treks SET image = 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=1200' WHERE name = 'Tsho Rolpa Lake';
UPDATE treks SET image = 'https://images.unsplash.com/photo-1544735716-392fe2483d0?q=80&w=1200' WHERE name = 'Langtang Valley';
UPDATE treks SET image = 'https://images.unsplash.com/photo-1506197603052-3cc9c3a201bd?q=80&w=1200' WHERE name = 'Mardi Himal'; 
UPDATE treks SET image = 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=1200' WHERE name = 'Gosaikunda Lake';
UPDATE treks SET image = 'https://images.unsplash.com/photo-1521292270410-a8c4d716d518?q=80&w=1200' WHERE name = 'Annapurna Base Camp';

-- Long Treks
UPDATE treks SET image = 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=1200' WHERE name = 'Everest Base Camp';
UPDATE treks SET image = 'https://images.unsplash.com/photo-1582261889146-277114757c2a?q=80&w=1200' WHERE name = 'Everest Three Passes';

-- Ensure all images are valid Unsplash mountains
UPDATE treks SET image = 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=1200' WHERE image LIKE '%photo-1526718583451-e88ebf985a94%'; -- Replace any remaining canyon images
