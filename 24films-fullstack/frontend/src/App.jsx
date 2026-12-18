import React, { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import api from './api/client';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import SearchPage from './pages/SearchPage';
import FilmDetail from './pages/FilmDetail';
import DiaryPage from './pages/DiaryPage';
import WatchlistPage from './pages/WatchlistPage';
import ListsPage from './pages/ListsPage';
import ProfilePage from './pages/ProfilePage';
import AuthPage from './pages/AuthPage';

export default function App() {
  const [user, setUser] = useState(null);
  const [customPosters, setCustomPosters] = useState({});

  const loadUserAndPosters = async () => {
    try {
      const [meRes, postersRes] = await Promise.all([
        api.get('/auth/me'),
        api.get('/posters'),
      ]);
      setUser(meRes.data);
      setCustomPosters(postersRes.data || {});
    } catch {
      localStorage.removeItem('24films_token');
      setUser(null);
      setCustomPosters({});
    }
  };

  useEffect(() => {
    const token = localStorage.getItem('24films_token');
    if (token) {
      loadUserAndPosters();
    }
  }, []);

  const handlePosterChange = (tmdbId, newPosterPath) => {
    setCustomPosters((prev) => {
      const next = { ...prev };
      if (newPosterPath) {
        next[tmdbId] = newPosterPath;
      } else {
        delete next[tmdbId];
      }
      return next;
    });
  };

  const handleLogout = () => {
    localStorage.removeItem('24films_token');
    setUser(null);
    setCustomPosters({});
  };

  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col bg-[#14181C] text-[#9AB]">
        <Navbar user={user} onLogout={handleLogout} />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home customPosters={customPosters} />} />
            <Route path="/search" element={<SearchPage customPosters={customPosters} />} />
            <Route
              path="/film/:tmdbId"
              element={
                <FilmDetail
                  user={user}
                  customPosters={customPosters}
                  onPosterChange={handlePosterChange}
                />
              }
            />
            <Route path="/diary" element={<DiaryPage customPosters={customPosters} />} />
            <Route path="/watchlist" element={<WatchlistPage customPosters={customPosters} />} />
            <Route path="/lists" element={<ListsPage customPosters={customPosters} />} />
            <Route path="/profile" element={<ProfilePage customPosters={customPosters} />} />
            <Route
              path="/auth"
              element={
                <AuthPage
                  onAuthSuccess={(u) => {
                    setUser(u);
                    loadUserAndPosters();
                  }}
                />
              }
            />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
