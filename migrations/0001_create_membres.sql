CREATE TABLE IF NOT EXISTS membres (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  slug TEXT NOT NULL UNIQUE,
  prenom TEXT NOT NULL,
  nom TEXT NOT NULL,
  fonction TEXT NOT NULL,
  mandat TEXT NOT NULL,
  avatar_seed TEXT NOT NULL DEFAULT '',
  bio TEXT NOT NULL DEFAULT '',
  missions TEXT NOT NULL DEFAULT '[]',
  ordre INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_membres_ordre ON membres (ordre);
