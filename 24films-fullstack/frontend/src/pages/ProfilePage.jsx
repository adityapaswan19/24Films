import React, { useEffect, useState } from 'react';
import api from '../api/client';
import PosterCard from '../components/PosterCard';

export default function ProfilePage({ customPosters = {} }) {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    api.get('/auth/me').then((res) => setProfile(res.data));
  }, []);

  if (!profile) return <div className="p-10 text-center">Loading profile...</div>;

  const favorites = Array.isArray(profile.favorites) ? profile.favorites : [];

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#1F252B] p-6 rounded-xl border border-white/10">
        <div>
          <h1 className="text-2xl font-extrabold text-white">{profile.username}</h1>
          <p className="text-sm text-[#9AB] mt-1">{profile.bio}</p>
        </div>

        <div className="flex gap-6 text-center">
          <div>
            <div className="text-xl font-extrabold text-white">{profile._count?.logs || 0}</div>
            <div className="text-[11px] uppercase tracking-wider text-[#678]">Films</div>
          </div>
          <div>
            <div className="text-xl font-extrabold text-white">{profile._count?.watchlist || 0}</div>
            <div className="text-[11px] uppercase tracking-wider text-[#678]">Watchlist</div>
          </div>
          <div>
            <div className="text-xl font-extrabold text-white">{profile._count?.lists || 0}</div>
            <div className="text-[11px] uppercase tracking-wider text-[#678]">Lists</div>
          </div>
        </div>
      </div>

      <div>
        <h2 className="text-xs font-bold uppercase tracking-widest text-[#9AB] border-b border-white/10 pb-2 mb-4">
          Favorite Films (Top 4)
        </h2>
        {favorites.length === 0 ? (
          <p className="text-sm text-[#678]">
            Open any film page and click "Top 4 Fav" to pin it here.
          </p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {favorites.map((fav) => (
              <PosterCard key={fav.tmdbId} movie={fav} customPosters={customPosters} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
