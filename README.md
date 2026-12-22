# SPIN // 3D Vinyl Archive

An interactive 3D vinyl record collection shelf built with **React**, **TypeScript**, **Tailwind CSS**, **Three.js**, and **Motion**.

app: https://vinyl-shelf-3d-pxfl-s6t1j3pcy-natt234.vercel.app/

![Tech Stack](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript)
![Three.js](https://img.shields.io/badge/Three.js-0.170-000000?style=flat-square&logo=threedotjs)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?style=flat-square&logo=tailwindcss)

## ✨ Features

- **Interactive 3D Walnut & Steel Shelf:** Orbit, zoom, and inspect records rendered with `Three.js` (`OrbitControls`, studio lighting, soft shadows, and procedural wood-grain textures).
- **Procedural Cover Art + Live iTunes Enrichment:** Every 3D sleeve uses crisp zero-CORS procedural `CanvasTexture` art so the WebGL scene loads reliably offline, while the detail drawer fetches real album covers and **30-second audio previews** from the public iTunes Search API.
- **Vinyl Slide-Out & 33⅓ RPM Spin:** Selecting a record glides the sleeve forward, slides the vinyl disc halfway out, and spins the disc continuously while playing audio.
- **Smooth Motion UI:** Animated detail drawer, genre filter pills (`layoutId`), and a persistent floating mini-player powered by `Motion`.
- **Keyboard Shortcuts:** `Space` to play/pause audio preview, `Esc` to close the detail panel.

## 🛠️ Tech Stack

- **Frontend:** React 18, TypeScript, Vite
- **3D Graphics:** Three.js (`THREE.Scene`, `Raycaster`, `CanvasTexture`, `OrbitControls`)
- **Styling & Animation:** Tailwind CSS, Motion (`motion/react`), Lucide Icons
- **External API:** iTunes Search API (no API key required)

## 🚀 Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Build for production
npm run build
```

## 🎨 Customizing Your Collection

Edit [`src/data/albums.ts`](src/data/albums.ts) to add your own favorite albums, change accent colors, write personal liner notes, or customize `itunesQuery` to pull previews for any track.
