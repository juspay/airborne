-- A blank tag means "no tag". Older rows stored it as '' (e.g. after removing a
-- tag via PATCH), which the tags API returned as a real tag and which the
-- partial unique index (org_id, app_id, file_path, tag) counted as one.
UPDATE hyperotaserver.files
SET tag = NULL
WHERE tag ~ '^\s*$';
