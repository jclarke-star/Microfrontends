import { Hono } from "hono";
import { html, raw } from "hono/html";

const app = new Hono();

// Shared layout
function layout(title: string, content: string, activePage: string = "") {
  return html`<!DOCTYPE html>
<html lang="en" class="scroll-smooth">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${title} | MusicVerse</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <script>
    tailwind.config = {
      theme: {
        extend: {
          colors: {
            brand: { 50: '#faf5ff', 100: '#f3e8ff', 200: '#e9d5ff', 300: '#d8b4fe', 400: '#c084fc', 500: '#a855f7', 600: '#9333ea', 700: '#7e22ce', 800: '#6b21a8', 900: '#581c87' },
            accent: { 400: '#fb923c', 500: '#f97316', 600: '#ea580c' }
          }
        }
      }
    }
  </script>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap');
    body { font-family: 'Inter', sans-serif; }
    .gradient-bg { background: linear-gradient(135deg, #1e1b4b 0%, #581c87 50%, #7e22ce 100%); }
    .gradient-text { background: linear-gradient(135deg, #c084fc, #fb923c); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
    .card-hover { transition: transform 0.2s ease, box-shadow 0.2s ease; }
    .card-hover:hover { transform: translateY(-4px); box-shadow: 0 20px 40px rgba(0,0,0,0.3); }
  </style>
</head>
<body class="bg-gray-950 text-white min-h-screen">
  <!-- Navigation -->
  <nav class="fixed top-0 w-full z-50 bg-gray-950/80 backdrop-blur-xl border-b border-white/10">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-16">
        <a href="/" class="flex items-center gap-2">
          <svg class="w-8 h-8 text-brand-500" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55C7.79 13 6 14.79 6 17s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z"/>
          </svg>
          <span class="text-xl font-bold gradient-text">MusicVerse</span>
        </a>
        <div class="hidden md:flex items-center gap-1">
          <a href="/" class="px-4 py-2 rounded-lg text-sm font-medium transition-colors ${activePage === "home" ? "bg-brand-600/20 text-brand-300" : "text-gray-400 hover:text-white hover:bg-white/5"}">Home</a>
          <a href="/about" class="px-4 py-2 rounded-lg text-sm font-medium transition-colors ${activePage === "about" ? "bg-brand-600/20 text-brand-300" : "text-gray-400 hover:text-white hover:bg-white/5"}">About</a>
          <a href="/contact" class="px-4 py-2 rounded-lg text-sm font-medium transition-colors ${activePage === "contact" ? "bg-brand-600/20 text-brand-300" : "text-gray-400 hover:text-white hover:bg-white/5"}">Contact</a>
          <a href="/artists" class="px-4 py-2 rounded-lg text-sm font-medium bg-brand-600 text-white hover:bg-brand-700 transition-colors ml-2">Browse Artists</a>
        </div>
        <!-- Mobile menu button -->
        <div class="md:hidden">
          <button onclick="document.getElementById('mobile-menu').classList.toggle('hidden')" class="text-gray-400 hover:text-white">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/></svg>
          </button>
        </div>
      </div>
      <!-- Mobile menu -->
      <div id="mobile-menu" class="hidden md:hidden pb-4">
        <a href="/" class="block px-3 py-2 rounded-lg text-sm font-medium text-gray-400 hover:text-white hover:bg-white/5">Home</a>
        <a href="/about" class="block px-3 py-2 rounded-lg text-sm font-medium text-gray-400 hover:text-white hover:bg-white/5">About</a>
        <a href="/contact" class="block px-3 py-2 rounded-lg text-sm font-medium text-gray-400 hover:text-white hover:bg-white/5">Contact</a>
        <a href="/artists" class="block px-3 py-2 rounded-lg text-sm font-medium bg-brand-600 text-white hover:bg-brand-700 mt-2 text-center">Browse Artists</a>
      </div>
    </div>
  </nav>

  <!-- Main content -->
  <main class="pt-16">
    ${raw(content)}
  </main>

  <!-- Footer -->
  <footer class="border-t border-white/10 mt-20">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div class="flex flex-col md:flex-row items-center justify-between gap-4">
        <div class="flex items-center gap-2">
          <svg class="w-6 h-6 text-brand-500" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55C7.79 13 6 14.79 6 17s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z"/>
          </svg>
          <span class="text-lg font-bold gradient-text">MusicVerse</span>
        </div>
        <p class="text-gray-500 text-sm">Built with Cloudflare Workers Microfrontends, Hono.js & Tailwind CSS</p>
      </div>
    </div>
  </footer>
</body>
</html>`;
}

// Home page
app.get("/", (c) => {
  const content = `
    <!-- Hero Section -->
    <section class="gradient-bg relative overflow-hidden">
      <div class="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PHBhdGggZD0iTTM2IDE4YzMuMzE0IDAgNi0yLjY4NiA2LTZzLTIuNjg2LTYtNi02LTYgMi42ODYtNiA2IDIuNjg2IDYgNiA2eiIvPjwvZz48L2c+PC9zdmc+')] opacity-50"></div>
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 relative">
        <div class="text-center max-w-3xl mx-auto">
          <h1 class="text-5xl md:text-7xl font-black mb-6 tracking-tight">
            Discover the<br /><span class="gradient-text">Music You Love</span>
          </h1>
          <p class="text-xl md:text-2xl text-purple-200/80 mb-10 font-light leading-relaxed">
            Explore artists, albums, and songs. Your personal music encyclopedia powered by the edge.
          </p>
          <div class="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/artists" class="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-gray-900 rounded-xl font-semibold text-lg hover:bg-gray-100 transition-all shadow-lg shadow-white/20">
              <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55C7.79 13 6 14.79 6 17s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z"/></svg>
              Browse Artists
            </a>
            <a href="/about" class="inline-flex items-center justify-center gap-2 px-8 py-4 border border-white/20 text-white rounded-xl font-semibold text-lg hover:bg-white/10 transition-all">
              Learn More
            </a>
          </div>
        </div>
      </div>
      <div class="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-gray-950 to-transparent"></div>
    </section>

    <!-- Features Section -->
    <section class="py-20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
          <h2 class="text-3xl md:text-4xl font-bold mb-4">Built on the Edge</h2>
          <p class="text-gray-400 text-lg max-w-2xl mx-auto">Powered by Cloudflare Workers Microfrontends - each section runs as an independent worker for blazing fast performance.</p>
        </div>
        <div class="grid md:grid-cols-3 gap-8">
          <div class="card-hover bg-gray-900/50 border border-white/10 rounded-2xl p-8">
            <div class="w-12 h-12 bg-brand-600/20 rounded-xl flex items-center justify-center mb-6">
              <svg class="w-6 h-6 text-brand-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
            </div>
            <h3 class="text-xl font-semibold mb-3">Lightning Fast</h3>
            <p class="text-gray-400 leading-relaxed">Data cached at the edge with KV storage. Responses served from the nearest data center to you.</p>
          </div>
          <div class="card-hover bg-gray-900/50 border border-white/10 rounded-2xl p-8">
            <div class="w-12 h-12 bg-accent-500/20 rounded-xl flex items-center justify-center mb-6">
              <svg class="w-6 h-6 text-accent-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"/></svg>
            </div>
            <h3 class="text-xl font-semibold mb-3">Microfrontend Architecture</h3>
            <p class="text-gray-400 leading-relaxed">Independent workers for each section. Deploy, scale, and update each piece separately.</p>
          </div>
          <div class="card-hover bg-gray-900/50 border border-white/10 rounded-2xl p-8">
            <div class="w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center mb-6">
              <svg class="w-6 h-6 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4"/></svg>
            </div>
            <h3 class="text-xl font-semibold mb-3">D1 SQL Database</h3>
            <p class="text-gray-400 leading-relaxed">Artist data stored in Cloudflare D1 with proper relational schema, migrations, and indexes.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="py-20">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="bg-gradient-to-r from-brand-900/50 to-brand-800/50 border border-brand-700/30 rounded-3xl p-12 text-center">
          <h2 class="text-3xl md:text-4xl font-bold mb-4">Ready to explore?</h2>
          <p class="text-brand-200/70 text-lg mb-8 max-w-xl mx-auto">Dive into our collection of artists, albums, and songs.</p>
          <a href="/artists" class="inline-flex items-center gap-2 px-8 py-4 bg-brand-600 text-white rounded-xl font-semibold text-lg hover:bg-brand-700 transition-all shadow-lg shadow-brand-600/30">
            Explore Artists
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"/></svg>
          </a>
        </div>
      </div>
    </section>
  `;
  return c.html(layout("Home", content, "home"));
});

// About page
app.get("/about", (c) => {
  const content = `
    <section class="py-20">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
          <h1 class="text-4xl md:text-5xl font-black mb-6 gradient-text">About MusicVerse</h1>
          <p class="text-xl text-gray-400 leading-relaxed">A demonstration of Cloudflare Workers Microfrontend architecture.</p>
        </div>
        <div class="space-y-8">
          <div class="bg-gray-900/50 border border-white/10 rounded-2xl p-8">
            <h2 class="text-2xl font-bold mb-4 flex items-center gap-3">
              <span class="w-10 h-10 bg-brand-600/20 rounded-lg flex items-center justify-center"><svg class="w-5 h-5 text-brand-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"/></svg></span>
              Architecture
            </h2>
            <p class="text-gray-400 leading-relaxed mb-4">This application is split into three independently deployable Cloudflare Workers:</p>
            <ul class="space-y-3 text-gray-400">
              <li class="flex items-start gap-3"><span class="text-brand-400 mt-1">1.</span><strong class="text-white">Router Worker</strong> - Directs traffic to the correct worker based on URL path</li>
              <li class="flex items-start gap-3"><span class="text-brand-400 mt-1">2.</span><strong class="text-white">Site Worker</strong> - Serves the home, about, and contact pages (you're here!)</li>
              <li class="flex items-start gap-3"><span class="text-brand-400 mt-1">3.</span><strong class="text-white">Artists Worker</strong> - Manages artist data with D1 database and KV caching</li>
            </ul>
          </div>
          <div class="bg-gray-900/50 border border-white/10 rounded-2xl p-8">
            <h2 class="text-2xl font-bold mb-4 flex items-center gap-3">
              <span class="w-10 h-10 bg-accent-500/20 rounded-lg flex items-center justify-center"><svg class="w-5 h-5 text-accent-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/></svg></span>
              Tech Stack
            </h2>
            <div class="grid sm:grid-cols-2 gap-4 text-gray-400">
              <div class="flex items-center gap-2"><span class="text-green-400">&#10003;</span> Cloudflare Workers</div>
              <div class="flex items-center gap-2"><span class="text-green-400">&#10003;</span> Service Bindings</div>
              <div class="flex items-center gap-2"><span class="text-green-400">&#10003;</span> Hono.js Framework</div>
              <div class="flex items-center gap-2"><span class="text-green-400">&#10003;</span> D1 SQL Database</div>
              <div class="flex items-center gap-2"><span class="text-green-400">&#10003;</span> KV Cache</div>
              <div class="flex items-center gap-2"><span class="text-green-400">&#10003;</span> Tailwind CSS</div>
              <div class="flex items-center gap-2"><span class="text-green-400">&#10003;</span> Wrangler CLI</div>
              <div class="flex items-center gap-2"><span class="text-green-400">&#10003;</span> D1 Migrations</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
  return c.html(layout("About", content, "about"));
});

// Contact page
app.get("/contact", (c) => {
  const content = `
    <section class="py-20">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
          <h1 class="text-4xl md:text-5xl font-black mb-6 gradient-text">Get in Touch</h1>
          <p class="text-xl text-gray-400 leading-relaxed">We'd love to hear from you.</p>
        </div>
        <div class="max-w-lg mx-auto">
          <div class="bg-gray-900/50 border border-white/10 rounded-2xl p-8">
            <form onsubmit="event.preventDefault(); alert('This is a demo - form submission is not implemented.')" class="space-y-6">
              <div>
                <label class="block text-sm font-medium text-gray-300 mb-2">Name</label>
                <input type="text" placeholder="Your name" class="w-full px-4 py-3 bg-gray-800/50 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-all" />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-300 mb-2">Email</label>
                <input type="email" placeholder="you@example.com" class="w-full px-4 py-3 bg-gray-800/50 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-all" />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-300 mb-2">Message</label>
                <textarea rows="4" placeholder="What's on your mind?" class="w-full px-4 py-3 bg-gray-800/50 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-all resize-none"></textarea>
              </div>
              <button type="submit" class="w-full px-6 py-3 bg-brand-600 text-white rounded-xl font-semibold hover:bg-brand-700 transition-all shadow-lg shadow-brand-600/30">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  `;
  return c.html(layout("Contact", content, "contact"));
});

export default app;
