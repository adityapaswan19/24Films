import React, { useEffect, useState } from 'react';
import api from '../api/client';
import PosterCard from '../components/PosterCard';

export default function WatchlistPage({ customPosters = {} }) {
  const [items, setItems] = useState([]);

  useEffect(() => {
    api.get('/watchlist').then((res) => setItems(res.data));
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-xs font-bold uppercase tracking-widest text-[#9AB] border-b border-white/10 pb-2 mb-6">
        Watchlist ({items.length} films)
      </h1>
      <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-4">
        {items.map((item) => (
          <PosterCard key={item.id} movie={item} customPosters={customPosters} />
        ))}
      </div>
    </div>
  );
}
