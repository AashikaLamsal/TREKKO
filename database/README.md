# Database Scripts Guide

Use this folder as the single source of truth for Trekko database scripts.

## Script Order

1. `master_setup.sql`
   - Creates core tables
   - Seeds treks, gems, and guide/porter starter data

2. `admin_migration.sql`
   - Adds/administers role setup for users

3. `guides_porters_migration.sql`
   - Compatibility migration for projects that started with the older `guides_porters` schema (`type`, `experience`, `image`)
   - Backfills to newer fields (`role`, `experience_years`, `photo`, `history_json`, etc.)

4. `cleanup_legacy_columns.sql`
   - Optional final cleanup that removes old duplicate columns from `guides_porters` after migration

5. `optional_populate_gems_extended.sql` (optional)
   - Replaces basic gems with a larger curated dataset

## Notes

- Run scripts against `trekko_db`.
- `master_setup.sql` resets portions of seed data (intended for development setup).
- Keep new schema changes in migration scripts instead of duplicating full schema files.
