import type { Artist } from "../services/db";

// Mount path — must match the route configured in the router's wrangler.jsonc
const BASE = "/artists";

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function artistsListPage(artists: Artist[]): string {
  const artistCards = artists
    .map(
      (artist) => `
      <a href="${BASE}/${artist.id}" class="card-hover group block bg-gray-900/50 border border-white/10 rounded-2xl overflow-hidden">
        <div class="aspect-square overflow-hidden bg-gray-800">
          <img
            src="${escapeHtml(artist.image_url || "https://placehold.co/400x400/1e1b4b/c084fc?text=Artist")}"
            alt="${escapeHtml(artist.name)}"
            class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            loading="lazy"
          />
        </div>
        <div class="p-5">
          <h3 class="text-lg font-semibold mb-1 group-hover:text-brand-400 transition-colors">${escapeHtml(artist.name)}</h3>
          <div class="flex items-center gap-2 text-sm text-gray-400">
            ${artist.genre ? `<span class="px-2 py-0.5 bg-brand-600/20 text-brand-300 rounded-full text-xs font-medium">${escapeHtml(artist.genre)}</span>` : ""}
            ${artist.formed_year ? `<span>Est. ${artist.formed_year}</span>` : ""}
          </div>
        </div>
      </a>
    `
    )
    .join("");

  return `
    <!-- Hero -->
    <section class="gradient-bg relative">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20 relative">
        <div class="max-w-2xl">
          <nav class="flex items-center gap-2 text-sm text-purple-300/60 mb-4">
            <a href="/" class="hover:text-white transition-colors">Home</a>
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>
            <span class="text-white">Artists</span>
          </nav>
          <h1 class="text-4xl md:text-5xl font-black mb-4">Artists</h1>
          <p class="text-xl text-purple-200/70">Explore our collection of ${artists.length} artists and their discographies.</p>
        </div>
      </div>
      <div class="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-gray-950 to-transparent"></div>
    </section>

    <!-- Artists Grid -->
    <section class="py-12">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          ${artistCards}
        </div>
      </div>
    </section>
  `;
}
