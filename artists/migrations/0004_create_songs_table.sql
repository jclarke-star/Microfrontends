-- Migration: Create songs table
CREATE TABLE IF NOT EXISTS songs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  duration_seconds INTEGER,
  track_number INTEGER,
  created_at TEXT DEFAULT (datetime('now'))
);
