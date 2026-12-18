import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Star, Heart } from 'lucide-react';
import api, { TMDB_IMG } from '../api/client';
import PosterCard from '../components/PosterCard';

export default function Home({ customPosters = {} }) {
  const [trending, setTrending] = useState([]);
  const [feed, setFeed] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function load() {
      try {
        const [trendRes, feedRes] = await Promise.all([
          api.get('/movies/trending'),
          api.get('/diary/feed'),
        ]);
        setTrending(trendRes.data.results || []);
        setFeed(feedRes.data || []);
      } catch (err) {
        setError('Could not connect to backend / TMDB. Check backend .env TMDB_API_KEY.');
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  if (loading) {
    return <div className="max-w-6xl mx-auto px-4 py-16 text-center">Loading cinema feed...</div>;
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-12">
      {error && (
        <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/30 text-red-300 text-sm">
          {error}
        </div>
      )}

      <section>
        <div className="flex items-center justify-between border-b border-white/10 pb-2 mb-5">
          <h2 className="text-xs font-bold uppercase tracking-widest text-[#9AB]">
            Popular This Week
          </h2>
          <span className="text-xs text-[#678]">Live TMDB Feed</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-4">
          {trending.slice(0, 12).map((movie) => (
            <PosterCard key={movie.tmdbId} movie={movie} customPosters={customPosters} />
          ))}
        </div>
      </section>

      <section>
        <div className="flex items-center justify-between border-b border-white/10 pb-2 mb-5">
          <h2 className="text-xs font-bold uppercase tracking-widest text-[#9AB]">
            Recent Community Diary Activity
          </h2>
          <span className="text-xs text-[#678]">PostgreSQL Live Logs</span>
        </div>

        {feed.length === 0 ? (
          <p className="text-sm text-[#678]">
            No films logged yet. Click any poster above and log your first watch!
          </p>
        ) : (
          <div className="grid md:grid-cols-2 gap-4">
            {feed.map((entry) => {
              const poster = customPosters[entry.tmdbId] || entry.posterPath;
              return (
                <div
                  key={entry.id}
                  className="flex gap-4 p-4 rounded-lg bg-[#1F252B] border border-white/5"
                >
                  <Link to={`/film/${entry.tmdbId}`} className="w-16 shrink-0">
                    {poster && (
                      <img
                        src={TMDB_IMG.poster(poster)}
                        alt={entry.movieTitle}
                        className="rounded border border-white/10"
                      />
                    )}
                  </Link>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 text-xs text-[#678]">
                      <span className="font-bold text-white">{entry.user?.username}</span>
                      <span>watched</span>
                      <span>{new Date(entry.watchedDate).toLocaleDateString()}</span>
                    </div>
                    <Link
                      to={`/film/${entry.tmdbId}`}
                      className="text-white font-bold text-base hover:text-[#40BCF4] transition"
                    >
                      {entry.movieTitle}{' '}
                      <span className="text-xs font-normal text-[#678]">{entry.releaseYear}</span>
                    </Link>
                    <div className="flex items-center gap-3 mt-1">
                      {entry.rating && (
                        <span className="text-xs font-bold text-[#00E054] flex items-center gap-1">
                          <Star size={12} className="fill-[#00E054]" /> {entry.rating}
                        </span>
                      )}
                      {entry.liked && (
                        <Heart size={13} className="text-[#FF8000] fill-[#FF8000]" />
                      )}
                    </div>
                    {entry.reviewText && (
                      <p className="text-sm text-[#9AB] mt-2 line-clamp-3">{entry.reviewText}</p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
