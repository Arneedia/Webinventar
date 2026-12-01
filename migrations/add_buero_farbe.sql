-- Normalisierte Farbtabelle für Büroinventar
BEGIN;

CREATE TABLE "BueroFarbe" (
    "ID"   SERIAL PRIMARY KEY,
    "Name" TEXT NOT NULL
);

CREATE UNIQUE INDEX "BueroFarbe_Name_key" ON "BueroFarbe" ("Name");

-- Ein paar sinnvolle Standardwerte
INSERT INTO "BueroFarbe" ("Name") VALUES
    ('Schwarz'),
    ('Weiß'),
    ('Grau'),
    ('Silber'),
    ('Buche'),
    ('Eiche'),
    ('Nussbaum'),
    ('Blau'),
    ('Rot'),
    ('Grün');

ALTER TABLE "BueroInventar"
    ADD COLUMN "FarbeID" INTEGER;

ALTER TABLE "BueroInventar"
    ADD CONSTRAINT "BueroInventar_FarbeID_fkey"
    FOREIGN KEY ("FarbeID") REFERENCES "BueroFarbe"("ID") ON DELETE SET NULL;

COMMIT;
