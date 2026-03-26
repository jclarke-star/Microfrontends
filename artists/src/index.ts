import { Hono } from "hono";
import { DbService } from "./services/db";
import { CacheService } from "./services/cache";
import { layout } from "./templates/layout";
import { artistsListPage } from "./templates/artists-list";
import { artistDetailPage } from "./templates/artist-detail";
import { albumDetailPage } from "./templates/album-detail";

// Mount path — must match the route configured in the router's wrangler.jsonc
const BASE = "/artists";

type Bindings = {
  DB: D1Database;
  CACHE: KVNamespace;
};

const app = new Hono<{ Bindings: Bindings }>();

// Artists listing
app.get("/", async (c) => {
  const cache = new CacheService(c.env.CACHE);
  const db = new DbService(c.env.DB);

  // Read-through cache
  const cacheKey = "artists:list";
  let artists = await cache.get<any[]>(cacheKey);

  if (!artists) {
    artists = await db.getAllArtists();
    await cache.set(cacheKey, artists);
  }

  const content = artistsListPage(artists);
  return c.html(layout("All Artists", content));
});

// Artist detail
app.get("/:id", async (c) => {
  const id = parseInt(c.req.param("id"), 10);
  if (isNaN(id)) {
    return c.html(layout("Not Found", `<section class="py-20 text-center"><h1 class="text-3xl font-bold">Artist not found</h1><a href="${BASE}" class="text-brand-400 mt-4 inline-block">Back to Artists</a></section>`), 404);
  }

  const cache = new CacheService(c.env.CACHE);
  const db = new DbService(c.env.DB);

  // Get artist (with cache)
  const artistCacheKey = `artist:${id}`;
  let artist = await cache.get<any>(artistCacheKey);
  if (!artist) {
    artist = await db.getArtistById(id);
    if (artist) await cache.set(artistCacheKey, artist);
  }

  if (!artist) {
    return c.html(layout("Not Found", `<section class="py-20 text-center"><h1 class="text-3xl font-bold">Artist not found</h1><a href="${BASE}" class="text-brand-400 mt-4 inline-block">Back to Artists</a></section>`), 404);
  }

  // Get albums (with cache)
  const albumsCacheKey = `artist:${id}:albums`;
  let albums = await cache.get<any[]>(albumsCacheKey);
  if (!albums) {
    albums = await db.getAlbumsByArtistId(id);
    await cache.set(albumsCacheKey, albums);
  }

  const content = artistDetailPage(artist, albums);
  return c.html(layout(artist.name, content));
});

// Album detail
app.get("/:artistId/albums/:albumId", async (c) => {
  const artistId = parseInt(c.req.param("artistId"), 10);
  const albumId = parseInt(c.req.param("albumId"), 10);
  if (isNaN(artistId) || isNaN(albumId)) {
    return c.html(layout("Not Found", `<section class="py-20 text-center"><h1 class="text-3xl font-bold">Album not found</h1><a href="${BASE}" class="text-brand-400 mt-4 inline-block">Back to Artists</a></section>`), 404);
  }

  const cache = new CacheService(c.env.CACHE);
  const db = new DbService(c.env.DB);

  // Get artist (with cache)
  const artistCacheKey = `artist:${artistId}`;
  let artist = await cache.get<any>(artistCacheKey);
  if (!artist) {
    artist = await db.getArtistById(artistId);
    if (artist) await cache.set(artistCacheKey, artist);
  }

  if (!artist) {
    return c.html(layout("Not Found", `<section class="py-20 text-center"><h1 class="text-3xl font-bold">Artist not found</h1><a href="${BASE}" class="text-brand-400 mt-4 inline-block">Back to Artists</a></section>`), 404);
  }

  // Get album (with cache)
  const albumCacheKey = `album:${albumId}`;
  let album = await cache.get<any>(albumCacheKey);
  if (!album) {
    album = await db.getAlbumById(albumId);
    if (album) await cache.set(albumCacheKey, album);
  }

  if (!album) {
    return c.html(layout("Not Found", `<section class="py-20 text-center"><h1 class="text-3xl font-bold">Album not found</h1><a href="${BASE}/${artistId}" class="text-brand-400 mt-4 inline-block">Back to ${artist.name}</a></section>`), 404);
  }

  // Get songs (with cache)
  const songsCacheKey = `album:${albumId}:songs`;
  let songs = await cache.get<any[]>(songsCacheKey);
  if (!songs) {
    songs = await db.getSongsByAlbumId(albumId);
    await cache.set(songsCacheKey, songs);
  }

  const content = albumDetailPage(artist, album, songs);
  return c.html(layout(`${album.title} - ${artist.name}`, content));
});

export default app;
