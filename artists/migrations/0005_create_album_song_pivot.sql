-- Migration: Create album_song pivot table
CREATE TABLE IF NOT EXISTS album_song (
  album_id INTEGER NOT NULL REFERENCES albums(id) ON DELETE CASCADE,
  song_id INTEGER NOT NULL REFERENCES songs(id) ON DELETE CASCADE,
  PRIMARY KEY (album_id, song_id)
);
