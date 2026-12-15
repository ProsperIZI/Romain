CREATE TABLE IF NOT EXISTS romain_anecdotes (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  titre TEXT NOT NULL,
  categorie TEXT NOT NULL CHECK (categorie IN ('exploit', 'galere')),
  date_contexte TEXT NOT NULL DEFAULT '',
  description TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_romain_anecdotes_categorie ON romain_anecdotes (categorie);
