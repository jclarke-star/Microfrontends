-- Migration: Create artist_album pivot table
CREATE TABLE IF NOT EXISTS artist_album (
  artist_id INTEGER NOT NULL REFERENCES artists(id) ON DELETE CASCADE,
  album_id INTEGER NOT NULL REFERENCES albums(id) ON DELETE CASCADE,
  PRIMARY KEY (artist_id, album_id)
);
