USE trekko_db;

DROP PROCEDURE IF EXISTS add_column_if_missing;
DELIMITER //
CREATE PROCEDURE add_column_if_missing(
  IN p_table VARCHAR(64),
  IN p_column VARCHAR(64),
  IN p_definition TEXT
)
BEGIN
  IF NOT EXISTS (
    SELECT 1
    FROM information_schema.COLUMNS
    WHERE TABLE_SCHEMA = DATABASE()
      AND TABLE_NAME = p_table
      AND COLUMN_NAME = p_column
  ) THEN
    SET @sql = CONCAT('ALTER TABLE ', p_table, ' ADD COLUMN ', p_column, ' ', p_definition);
    PREPARE stmt FROM @sql;
    EXECUTE stmt;
    DEALLOCATE PREPARE stmt;
  END IF;
END //
DELIMITER ;

CALL add_column_if_missing('guides_porters', 'role', "ENUM('Guide','Porter') NULL");
CALL add_column_if_missing('guides_porters', 'experience_years', 'INT NULL');
CALL add_column_if_missing('guides_porters', 'language', 'VARCHAR(255) NULL');
CALL add_column_if_missing('guides_porters', 'phone', 'VARCHAR(50) NULL');
CALL add_column_if_missing('guides_porters', 'story', 'TEXT NULL');
CALL add_column_if_missing('guides_porters', 'history_json', 'TEXT NULL');
CALL add_column_if_missing('guides_porters', 'specialties_json', 'TEXT NULL');
CALL add_column_if_missing('guides_porters', 'photo', 'VARCHAR(500) NULL');
CALL add_column_if_missing('guides_porters', 'created_at', 'TIMESTAMP DEFAULT CURRENT_TIMESTAMP');

DROP PROCEDURE IF EXISTS add_column_if_missing;

-- Backfill from old schema if present
UPDATE guides_porters
SET role = COALESCE(role, type)
WHERE role IS NULL;

UPDATE guides_porters
SET experience_years = COALESCE(
  experience_years,
  CAST(REGEXP_SUBSTR(experience, '[0-9]+') AS UNSIGNED),
  0
)
WHERE experience_years IS NULL;

UPDATE guides_porters
SET photo = COALESCE(photo, image)
WHERE photo IS NULL;

UPDATE guides_porters
SET history_json = COALESCE(history_json, '[]')
WHERE history_json IS NULL;

UPDATE guides_porters
SET specialties_json = COALESCE(specialties_json, '[]')
WHERE specialties_json IS NULL;

UPDATE guides_porters
SET story = COALESCE(story, '')
WHERE story IS NULL;

UPDATE guides_porters
SET language = COALESCE(language, 'English, Nepali')
WHERE language IS NULL;
