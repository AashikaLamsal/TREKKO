-- Sample Saved Plans for Trekko
USE trekko_db;

-- 1. Ensure plan_data column exists (it might be added via migration)
-- Let's just try to insert and see if it works, or use a script.
-- Based on index.js line 354: SELECT t.*, i.plan_data FROM itinerary i JOIN treks t ON i.trek_id = t.id WHERE i.user_id = ?

INSERT INTO itinerary (trek_id, user_id, status, plan_data) VALUES
(39, 2, 'Planning', '[{"day":1,"activity":"Buy gear in Thamel"}]'), -- EBC for John
(32, 3, 'Draft', '[{"day":1,"activity":"Pack camera for sunrise"}]'); -- Ghorepani for Alice
