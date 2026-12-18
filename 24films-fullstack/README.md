# 24Films — Full-Stack Film Discovery & Social Diary

A full-stack cinema logging and discovery web application inspired by Letterboxd, built with **React (Vite) + Tailwind CSS**, **Node.js + Express**, **PostgreSQL + Prisma ORM**, and the **TMDB API**.

## Features
- **Real Film Discovery & Search:** Live trending films, search, cast/crew credits, synopses, and high-res theatrical posters & backdrops via TMDB v3 API.
- **0.5–5.0 Half-Star Rating & Film Diary:** Log screenings with watch dates, half-star ratings, reviews, rewatch badges, spoiler toggles, and likes.
- **Patron-Style Custom Poster Picker:** Per-user poster overrides—choose any official alternate TMDB poster, paste a custom image URL, or upload your own artwork with instant reset to default.
- **Watchlist, Custom Lists & Top 4 Showcase:** Curate film collections, manage your watchlist queue (auto-removes when logged), and pin your Top 4 Favorite Films to your profile.

## Quick Start

### 1. Start PostgreSQL
```bash
docker compose up -d
```

### 2. Backend Setup (`http://localhost:5000`)
```bash
cd backend
cp .env.example .env
# Add your free TMDB v3 API key to TMDB_API_KEY inside .env
npm install
npx prisma generate
npx prisma db push
npm run dev
```

### 3. Frontend Setup (`http://localhost:5173`)
```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

## Attribution
This product uses the TMDB API but is not endorsed or certified by TMDB.
