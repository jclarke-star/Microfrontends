-- Migration: Create albums table
CREATE TABLE IF NOT EXISTS albums (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  release_year INTEGER,
  cover_url TEXT,
  created_at TEXT DEFAULT (datetime('now'))
);
