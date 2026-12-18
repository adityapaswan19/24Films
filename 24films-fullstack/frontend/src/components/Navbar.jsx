import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, LogOut, User, Clapperboard } from 'lucide-react';

export default function Navbar({ user, onLogout }) {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/search?q=${encodeURIComponent(query.trim())}`);
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-[#14181C]/95 backdrop-blur border-b border-white/10">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#00E054] to-[#40BCF4] flex items-center justify-center text-[#14181C] shadow">
            <Clapperboard size={18} strokeWidth={2.5} />
          </div>
          <span className="text-white font-extrabold tracking-tight text-xl">
            24<span className="text-[#00E054]">Films</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-6 text-xs font-bold uppercase tracking-wider">
          <Link to="/" className="hover:text-white transition">Films</Link>
          {user && (
            <>
              <Link to="/diary" className="hover:text-white transition">Diary</Link>
              <Link to="/watchlist" className="hover:text-white transition">Watchlist</Link>
              <Link to="/lists" className="hover:text-white transition">Lists</Link>
            </>
          )}
        </nav>

        <form onSubmit={handleSearch} className="relative flex-1 max-w-xs">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search films on TMDB..."
            className="w-full bg-[#2C3440] text-white text-sm rounded-full pl-4 pr-9 py-1.5 placeholder-[#678] focus:outline-none focus:ring-2 focus:ring-[#00E054]"
          />
          <button
            type="submit"
            className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9AB] hover:text-white"
          >
            <Search size={15} />
          </button>
        </form>

        <div className="flex items-center gap-3">
          {user ? (
            <>
              <Link
                to="/profile"
                className="flex items-center gap-1.5 text-sm font-semibold text-white hover:text-[#00E054] transition"
              >
                <User size={16} />
                <span>{user.username}</span>
              </Link>
              <button
                onClick={onLogout}
                title="Sign out"
                className="p-2 rounded-lg bg-[#2C3440] hover:bg-red-500/20 hover:text-red-400 transition"
              >
                <LogOut size={16} />
              </button>
            </>
          ) : (
            <Link
              to="/auth"
              className="px-4 py-1.5 rounded bg-[#00E054] text-[#14181C] font-bold text-xs uppercase tracking-wider hover:bg-[#00c94b] transition"
            >
              Sign In / Join
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
