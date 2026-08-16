USE trekko_db;

-- Drops old duplicate columns from early guides_porters schema.
-- Safe to run multiple times.

DROP PROCEDURE IF EXISTS drop_column_if_exists;
DELIMITER //
CREATE PROCEDURE drop_column_if_exists(
  IN p_table VARCHAR(64),
  IN p_column VARCHAR(64)
)
BEGIN
  IF EXISTS (
    SELECT 1
    FROM information_schema.COLUMNS
    WHERE TABLE_SCHEMA = DATABASE()
      AND TABLE_NAME = p_table
      AND COLUMN_NAME = p_column
  ) THEN
    SET @sql = CONCAT('ALTER TABLE ', p_table, ' DROP COLUMN ', p_column);
    PREPARE stmt FROM @sql;
    EXECUTE stmt;
    DEALLOCATE PREPARE stmt;
  END IF;
END //
DELIMITER ;

CALL drop_column_if_exists('guides_porters', 'type');
CALL drop_column_if_exists('guides_porters', 'experience');
CALL drop_column_if_exists('guides_porters', 'image');

DROP PROCEDURE IF EXISTS drop_column_if_exists;
