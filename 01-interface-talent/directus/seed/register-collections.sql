-- Register existing tables as Directus collections
-- This script registers the tables created by schema.sql as collections in Directus
-- Run this after Directus has initialized

-- Register target_roles collection
INSERT INTO directus_collections (collection, icon, note, display_template, hidden, singleton, archive_app_filter, accountability, collapse, versioning)
VALUES (
  'target_roles',
  'work',
  'Target roles for talents',
  '{{name}}',
  false,
  false,
  true,
  'all',
  'open',
  false
) ON CONFLICT (collection) DO NOTHING;

-- Register internship_leaders collection
INSERT INTO directus_collections (collection, icon, note, display_template, hidden, singleton, archive_app_filter, accountability, collapse, versioning)
VALUES (
  'internship_leaders',
  'people',
  'Internship leaders',
  '{{position}} - {{department}}',
  false,
  false,
  true,
  'all',
  'open',
  false
) ON CONFLICT (collection) DO NOTHING;

-- Register talents collection
INSERT INTO directus_collections (collection, icon, note, display_template, hidden, singleton, archive_app_filter, archive_value, unarchive_value, sort_field, accountability, collapse, versioning)
VALUES (
  'talents',
  'person',
  'Talents management',
  '{{user_id.first_name}} {{user_id.last_name}}',
  false,
  false,
  true,
  NULL,
  NULL,
  'date_updated',
  'all',
  'open',
  false
) ON CONFLICT (collection) DO NOTHING;
