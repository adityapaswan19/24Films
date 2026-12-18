# 24Films, A Film Discovery & Social Diary

A full-stack cinema logging and discovery web application inspired by Letterboxd, built with **React (Vite) + Tailwind CSS**, **Node.js + Express**, **PostgreSQL + Prisma ORM**, and the **TMDB API**.

---

## Features

- **Live Film Discovery & Search:** Browse trending films, search by title, and explore detailed pages with cast/crew credits, synopses, runtimes, and high-res theatrical posters & backdrops via the TMDB v3 API.
- **0.5–5.0 Half-Star Ratings & Film Diary:** Log screenings with watch dates, half-star ratings, written reviews, rewatch badges, spoiler toggles, and likes.
- **Custom Poster Picker:** Override default posters per film—choose an official alternate TMDB poster, paste a custom image URL, or upload your own artwork with instant reset to default.
- **Watchlist & Custom Lists:** Manage your watchlist queue (auto-removes films once logged) and curate ranked or unranked film collections.
- **Profile & Top 4 Showcase:** Track personal film stats and pin your Top 4 Favorite Films to your profile.
- **Authentication:** Secure JWT-based registration and login with bcrypt password hashing.

---

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Frontend** | React 18, Vite, React Router, Tailwind CSS, Axios, Lucide Icons |
| **Backend** | Node.js, Express.js, JWT, bcryptjs |
| **Database & ORM** | PostgreSQL 16, Prisma ORM |
| **External API** | TMDB (The Movie Database) v3 API |
| **Deployment** | Vercel (Frontend), Render / Railway (Backend & PostgreSQL) |

---

## Project Structure

```text
24Films/
├── backend/
│   ├── prisma/
│   │   └── schema.prisma      # Database models (User, DiaryLog, Watchlist, FilmList, CustomPoster)
│   ├── src/
│   │   ├── middleware/        # JWT authentication middleware
│   │   ├── routes/            # REST API routes (auth, movies, diary, watchlist, lists, posters)
│   │   ├── services/          # TMDB API client & formatters
│   │   ├── db.js              # Prisma client instance
│   │   └── index.js           # Express server entry point
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── api/               # Axios API client & TMDB image helpers
│   │   ├── components/        # Navbar, Footer, PosterCard, PosterPickerModal, HalfStarInput
│   │   ├── pages/             # Home, Search, FilmDetail, Diary, Watchlist, Lists, Profile, Auth
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── vercel.json            # SPA rewrite config for Vercel
│   └── .env.example
└── docker-compose.yml         # Local PostgreSQL container
```

---

## Getting Started

### Prerequisites
- **Node.js** (v18+ recommended)
- **Docker** (for running PostgreSQL locally, or use a hosted Postgres URL)
- A free **TMDB v3 API Key** from [themoviedb.org/settings/api](https://www.themoviedb.org/settings/api)

### 1. Clone the repository
```bash
git clone https://github.com/YOUR_USERNAME/24films.git
cd 24films
```

### 2. Start PostgreSQL
```bash
docker compose up -d
```

### 3. Backend Setup (`http://localhost:5000`)
```bash
cd backend
cp .env.example .env
```
Open `backend/.env` and add your `TMDB_API_KEY` and a secure `JWT_SECRET`. Then run:
```bash
npm install
npx prisma generate
npx prisma db push
npm run dev
```

### 4. Frontend Setup (`http://localhost:5173`)
```bash
cd ../frontend
cp .env.example .env
npm install
npm run dev
```

---

## Environment Variables

### `backend/.env`
```env
PORT=5000
DATABASE_URL="postgresql://24films:24films_secret@localhost:5432/24films_db?schema=public"
JWT_SECRET="your_jwt_secret_here"
TMDB_API_KEY="your_tmdb_v3_api_key_here"
CLIENT_URL="http://localhost:5173"
```

### `frontend/.env`
```env
VITE_API_URL=http://localhost:5000/api
```

---

## Attribution

This product uses the [TMDB API](https://www.themoviedb.org/) but is not endorsed or certified by TMDB.
