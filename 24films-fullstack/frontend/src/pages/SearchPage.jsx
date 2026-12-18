import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import api from '../api/client';
import PosterCard from '../components/PosterCard';

export default function SearchPage({ customPosters = {} }) {
  const [params] = useSearchParams();
  const q = params.get('q') || '';
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!q) return;
    setLoading(true);
    api
      .get('/movies/search', { params: { q } })
      .then((res) => setResults(res.data.results || []))
      .finally(() => setLoading(false));
  }, [q]);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-sm uppercase tracking-widest text-[#9AB] border-b border-white/10 pb-2 mb-6">
        Search results for <span className="text-white font-bold">"{q}"</span>
      </h1>

      {loading ? (
        <p>Searching TMDB...</p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-4">
          {results.map((movie) => (
            <PosterCard key={movie.tmdbId} movie={movie} customPosters={customPosters} />
          ))}
        </div>
      )}
    </div>
  );
}
