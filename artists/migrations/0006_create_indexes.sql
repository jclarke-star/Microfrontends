-- Migration: Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_artists_name ON artists(name);
CREATE INDEX IF NOT EXISTS idx_artists_genre ON artists(genre);
CREATE INDEX IF NOT EXISTS idx_albums_title ON albums(title);
CREATE INDEX IF NOT EXISTS idx_albums_release_year ON albums(release_year);
CREATE INDEX IF NOT EXISTS idx_songs_title ON songs(title);
CREATE INDEX IF NOT EXISTS idx_songs_track_number ON songs(track_number);
CREATE INDEX IF NOT EXISTS idx_artist_album_artist ON artist_album(artist_id);
CREATE INDEX IF NOT EXISTS idx_artist_album_album ON artist_album(album_id);
CREATE INDEX IF NOT EXISTS idx_album_song_album ON album_song(album_id);
CREATE INDEX IF NOT EXISTS idx_album_song_song ON album_song(song_id);
