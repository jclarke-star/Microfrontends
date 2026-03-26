/**
 * Database service - D1 query helpers for artist data
 */

export interface Artist {
  id: number;
  name: string;
  genre: string | null;
  formed_year: number | null;
  bio: string | null;
  image_url: string | null;
  created_at: string;
  updated_at: string;
}

export interface Album {
  id: number;
  title: string;
  release_year: number | null;
  cover_url: string | null;
  created_at: string;
}

export interface Song {
  id: number;
  title: string;
  duration_seconds: number | null;
  track_number: number | null;
  created_at: string;
}

export class DbService {
  constructor(private db: D1Database) {}

  async getAllArtists(): Promise<Artist[]> {
    const result = await this.db
      .prepare("SELECT * FROM artists ORDER BY name ASC")
      .all<Artist>();
    return result.results;
  }

  async getArtistById(id: number): Promise<Artist | null> {
    const result = await this.db
      .prepare("SELECT * FROM artists WHERE id = ?")
      .bind(id)
      .first<Artist>();
    return result;
  }

  async getAlbumsByArtistId(artistId: number): Promise<Album[]> {
    const result = await this.db
      .prepare(
        `SELECT a.* FROM albums a
         INNER JOIN artist_album aa ON a.id = aa.album_id
         WHERE aa.artist_id = ?
         ORDER BY a.release_year DESC`
      )
      .bind(artistId)
      .all<Album>();
    return result.results;
  }

  async getAlbumById(albumId: number): Promise<Album | null> {
    const result = await this.db
      .prepare("SELECT * FROM albums WHERE id = ?")
      .bind(albumId)
      .first<Album>();
    return result;
  }

  async getSongsByAlbumId(albumId: number): Promise<Song[]> {
    const result = await this.db
      .prepare(
        `SELECT s.* FROM songs s
         INNER JOIN album_song als ON s.id = als.song_id
         WHERE als.album_id = ?
         ORDER BY s.track_number ASC`
      )
      .bind(albumId)
      .all<Song>();
    return result.results;
  }

  async getArtistByAlbumId(albumId: number): Promise<Artist | null> {
    const result = await this.db
      .prepare(
        `SELECT ar.* FROM artists ar
         INNER JOIN artist_album aa ON ar.id = aa.artist_id
         WHERE aa.album_id = ?
         LIMIT 1`
      )
      .bind(albumId)
      .first<Artist>();
    return result;
  }
}
