-- One row per page load. The visitor is a hash that nobody can compute again after its day.
CREATE TABLE IF NOT EXISTS pages(
 id TEXT PRIMARY KEY, visitor TEXT NOT NULL, start INTEGER NOT NULL, last INTEGER NOT NULL, seq INTEGER NOT NULL,
 path TEXT, lang TEXT, ref TEXT, tag TEXT, country TEXT, city TEXT, device TEXT, os TEXT, browser TEXT,
 active INTEGER, ready INTEGER, stage TEXT, facts TEXT
) WITHOUT ROWID;
CREATE INDEX IF NOT EXISTS pages_start ON pages(start);
CREATE TABLE IF NOT EXISTS salts(day TEXT PRIMARY KEY, salt TEXT NOT NULL) WITHOUT ROWID;
