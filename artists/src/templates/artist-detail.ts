import type { Artist, Album } from "../services/db";

// Mount path — must match the route configured in the router's wrangler.jsonc
const BASE = "/artists";

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function artistDetailPage(artist: Artist, albums: Album[]): string {
  const albumCards = albums
    .map(
      (album) => `
      <a href="${BASE}/${artist.id}/albums/${album.id}" class="card-hover group block bg-gray-900/50 border border-white/10 rounded-2xl overflow-hidden">
        <div class="aspect-square overflow-hidden bg-gray-800">
          <img
            src="${escapeHtml(album.cover_url || "https://placehold.co/300x300/581c87/fb923c?text=Album")}"
            alt="${escapeHtml(album.title)}"
            class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            loading="lazy"
          />
        </div>
        <div class="p-4">
          <h3 class="font-semibold group-hover:text-brand-400 transition-colors line-clamp-2">${escapeHtml(album.title)}</h3>
          ${album.release_year ? `<p class="text-sm text-gray-400 mt-1">${album.release_year}</p>` : ""}
        </div>
      </a>
    `
    )
    .join("");

  return `
    <!-- Artist Header -->
    <section class="gradient-bg relative">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20 relative">
        <nav class="flex items-center gap-2 text-sm text-purple-300/60 mb-6">
          <a href="/" class="hover:text-white transition-colors">Home</a>
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>
          <a href="${BASE}" class="hover:text-white transition-colors">Artists</a>
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>
          <span class="text-white">${escapeHtml(artist.name)}</span>
        </nav>
        <div class="flex flex-col md:flex-row gap-8 items-start">
          <div class="w-48 h-48 md:w-56 md:h-56 rounded-2xl overflow-hidden bg-gray-800 flex-shrink-0 shadow-2xl">
            <img
              src="${escapeHtml(artist.image_url || "https://placehold.co/400x400/1e1b4b/c084fc?text=Artist")}"
              alt="${escapeHtml(artist.name)}"
              class="w-full h-full object-cover"
            />
          </div>
          <div class="flex-1">
            <h1 class="text-4xl md:text-5xl font-black mb-3">${escapeHtml(artist.name)}</h1>
            <div class="flex flex-wrap items-center gap-3 mb-4">
              ${artist.genre ? `<span class="px-3 py-1 bg-brand-600/20 text-brand-300 rounded-full text-sm font-medium">${escapeHtml(artist.genre)}</span>` : ""}
              ${artist.formed_year ? `<span class="text-purple-200/60 text-sm">Formed ${artist.formed_year}</span>` : ""}
              <span class="text-purple-200/60 text-sm">${albums.length} album${albums.length !== 1 ? "s" : ""}</span>
            </div>
            ${artist.bio ? `<p class="text-purple-200/70 leading-relaxed max-w-2xl">${escapeHtml(artist.bio)}</p>` : ""}
          </div>
        </div>
      </div>
      <div class="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-gray-950 to-transparent"></div>
    </section>

    <!-- Albums -->
    <section class="py-12">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 class="text-2xl font-bold mb-8">Discography</h2>
        ${
          albums.length > 0
            ? `<div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">${albumCards}</div>`
            : `<p class="text-gray-400">No albums found.</p>`
        }
      </div>
    </section>
  `;
}
