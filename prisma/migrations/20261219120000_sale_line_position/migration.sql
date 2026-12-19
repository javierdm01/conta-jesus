ALTER TABLE "SaleLine" ADD COLUMN "position" INTEGER NOT NULL DEFAULT 0;
WITH ranked AS (
  SELECT "id", ROW_NUMBER() OVER (PARTITION BY "saleId" ORDER BY "id") - 1 AS position
  FROM "SaleLine"
)
UPDATE "SaleLine" AS line SET "position" = ranked.position
FROM ranked WHERE line."id" = ranked."id";
