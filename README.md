# SPIN // 3D Vinyl Archive

An interactive 3D vinyl record collection shelf built with **React**, **TypeScript**, **Tailwind CSS**, **Three.js**, **Motion**, and **Supabase**.

app: https://vinyl-shelf-3d-pxfl.vercel.app/

![Tech Stack](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript)
![Three.js](https://img.shields.io/badge/Three.js-0.170-000000?style=flat-square&logo=threedotjs)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?style=flat-square&logo=tailwindcss)
![Supabase](https://img.shields.io/badge/Supabase-Auth%20%26%20DB-3ECF8E?style=flat-square&logo=supabase)

## ✨ Features

- **Interactive 3D Walnut & Steel Shelf:** Orbit, zoom, and inspect records rendered with `Three.js` (`OrbitControls`, studio lighting, soft shadows, and procedural wood-grain textures).
- **In-App Collection Editor (No Coding Needed):** Add, edit, and delete albums directly from the web UI—including title, artist, year, genre, rating, duration, colors, pattern, and collector notes.
- **Custom 3D Album Covers:** Upload your own cover image from your device or paste an image URL. Custom covers are rendered directly onto the 3D vinyl sleeve with a dark gradient scrim so the artist and title stay legible.
- **Full-Song Tracklist & Favorite Tracks:** Add multiple tracks per album using local audio files (MP3/WAV stored in browser `IndexedDB`) or direct audio URLs, mark favorite tracks with a heart, and play tracks sequentially.
- **Spotify Embed Preview:** Paste any Spotify track, album, or playlist link to embed an interactive Spotify preview player inside the album detail panel.
- **Public Read-Only + Admin Mode (Supabase):** Visitors can browse your 3D shelf, view your favorite tracks, and listen to previews without modifying anything. Logging in via the **Admin lock icon** enables full editing synced to Supabase with Row Level Security (RLS).
- **Vinyl Slide-Out & 33⅓ RPM Spin:** Selecting a record glides the sleeve forward, slides the vinyl disc halfway out, and spins the disc continuously while playing audio.
- **Smooth Motion UI & Keyboard Shortcuts:** Animated detail drawer, genre filter pills (`layoutId`), search across albums/artists/tracks, persistent floating mini-player, `Space` to play/pause, and `Esc` to close the panel.

## 🛠️ Tech Stack

- **Frontend:** React 18, TypeScript, Vite
- **3D Graphics:** Three.js (`THREE.Scene`, `Raycaster`, `CanvasTexture`, `OrbitControls`)
- **Styling & Animation:** Tailwind CSS, Motion (`motion/react`), Lucide Icons
- **Backend & Auth:** Supabase (`@supabase/supabase-js`, PostgreSQL + RLS, Auth)
- **Local Storage:** `localStorage` (collection cache) & `IndexedDB` (local audio files)
- **External API:** iTunes Search API (30-second fallback preview) & Spotify Embed

## 🚀 Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Build for production
npm run build
```

*(On Windows PowerShell with restricted script execution, use `npm.cmd` instead of `npm`.)*

## 🔐 Supabase Setup (Public Read-Only + Admin Edit)

1. Create a project on [Supabase](https://supabase.com).
2. Open **SQL Editor → New query**, paste the contents of [`supabase_setup.sql`](supabase_setup.sql), and click **Run** to create the `albums` table and RLS policies.
3. Go to **Authentication → Users → Add user → Create new user** to create your Admin email & password (check **Auto Confirm User**).
4. Create a `.env` file in the project root (or add them to **Vercel → Settings → Environment Variables**):

```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-publishable-or-anon-key
```

5. Open the app, click the **🔒 (lock)** icon in the top-right corner, and sign in with your Admin account to manage your vinyl collection online.
