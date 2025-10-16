BEGIN;

ALTER TABLE penduduk
  ADD COLUMN IF NOT EXISTS tamatan text;

-- enforce default '' and NOT NULL on tamatan so it matches 004 table definition
ALTER TABLE penduduk ALTER COLUMN tamatan SET DEFAULT '';
UPDATE penduduk SET tamatan = '' WHERE tamatan IS NULL;
ALTER TABLE penduduk ALTER COLUMN tamatan SET NOT NULL;

COMMIT;
