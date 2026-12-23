-- One row per place. No IP addresses or per-visitor records are kept.
CREATE TABLE IF NOT EXISTS places (
  country  TEXT NOT NULL,
  city     TEXT NOT NULL,
  lat      REAL,
  lon      REAL,
  views    INTEGER NOT NULL DEFAULT 0,
  visitors INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (country, city)
);
