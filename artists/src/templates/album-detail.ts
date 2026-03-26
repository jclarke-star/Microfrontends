import type { Artist, Album, Song } from "../services/db";

// Mount path — must match the route configured in the router's wrangler.jsonc
const BASE = "/artists";

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function formatDuration(seconds: number | null): string {
  if (!seconds) return "--:--";
  const min = Math.floor(seconds / 60);
  const sec = seconds % 60;
  return `${min}:${sec.toString().padStart(2, "0")}`;
}

function totalDuration(songs: Song[]): string {
  const total = songs.reduce((sum, s) => sum + (s.duration_seconds || 0), 0);
  const min = Math.floor(total / 60);
  if (min >= 60) {
    const hr = Math.floor(min / 60);
    const remainMin = min % 60;
    return `${hr} hr ${remainMin} min`;
  }
  return `${min} min`;
}

export function albumDetailPage(
  artist: Artist,
  album: Album,
  songs: Song[]
): string {
  const songRows = songs
    .map(
      (song, idx) => `
      <tr class="border-b border-white/5 hover:bg-white/5 transition-colors">
        <td class="py-3 px-4 text-gray-500 text-sm w-12">${song.track_number || idx + 1}</td>
        <td class="py-3 px-4">
          <div class="flex items-center gap-3">
            <svg class="w-4 h-4 text-gray-600 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55C7.79 13 6 14.79 6 17s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z"/>
            </svg>
            <span class="font-medium">${escapeHtml(song.title)}</span>
          </div>
        </td>
        <td class="py-3 px-4 text-right text-gray-400 text-sm">${formatDuration(song.duration_seconds)}</td>
      </tr>
    `
    )
    .join("");

  return `
    <!-- Album Header -->
    <section class="gradient-bg relative">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20 relative">
        <nav class="flex items-center gap-2 text-sm text-purple-300/60 mb-6 flex-wrap">
          <a href="/" class="hover:text-white transition-colors">Home</a>
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>
          <a href="${BASE}" class="hover:text-white transition-colors">Artists</a>
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>
          <a href="${BASE}/${artist.id}" class="hover:text-white transition-colors">${escapeHtml(artist.name)}</a>
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>
          <span class="text-white">${escapeHtml(album.title)}</span>
        </nav>
        <div class="flex flex-col md:flex-row gap-8 items-start">
          <div class="w-48 h-48 md:w-64 md:h-64 rounded-2xl overflow-hidden bg-gray-800 flex-shrink-0 shadow-2xl">
            <img
              src="${escapeHtml(album.cover_url || "https://placehold.co/300x300/581c87/fb923c?text=Album")}"
              alt="${escapeHtml(album.title)}"
              class="w-full h-full object-cover"
            />
          </div>
          <div class="flex-1">
            <p class="text-sm text-purple-300/60 mb-2 uppercase tracking-wider font-medium">Album</p>
            <h1 class="text-3xl md:text-4xl font-black mb-3">${escapeHtml(album.title)}</h1>
            <div class="flex flex-wrap items-center gap-3 text-sm">
              <a href="${BASE}/${artist.id}" class="text-brand-400 hover:text-brand-300 font-medium transition-colors">${escapeHtml(artist.name)}</a>
              ${album.release_year ? `<span class="text-purple-200/60">${album.release_year}</span>` : ""}
              <span class="text-purple-200/60">${songs.length} track${songs.length !== 1 ? "s" : ""}</span>
              <span class="text-purple-200/60">${totalDuration(songs)}</span>
            </div>
          </div>
        </div>
      </div>
      <div class="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-gray-950 to-transparent"></div>
    </section>

    <!-- Tracklist -->
    <section class="py-12">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 class="text-xl font-bold mb-6">Tracklist</h2>
        ${
          songs.length > 0
            ? `
          <div class="bg-gray-900/50 border border-white/10 rounded-2xl overflow-hidden">
            <table class="w-full">
              <thead>
                <tr class="border-b border-white/10 text-gray-400 text-sm">
                  <th class="py-3 px-4 text-left w-12">#</th>
                  <th class="py-3 px-4 text-left">Title</th>
                  <th class="py-3 px-4 text-right">
                    <svg class="w-4 h-4 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                  </th>
                </tr>
              </thead>
              <tbody>
                ${songRows}
              </tbody>
            </table>
          </div>
        `
            : `<p class="text-gray-400">No tracks found.</p>`
        }

        <!-- Back link -->
        <div class="mt-8">
          <a href="${BASE}/${artist.id}" class="inline-flex items-center gap-2 text-brand-400 hover:text-brand-300 transition-colors font-medium">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 17l-5-5m0 0l5-5m-5 5h12"/></svg>
            Back to ${escapeHtml(artist.name)}
          </a>
        </div>
      </div>
    </section>
  `;
}
