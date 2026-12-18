import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Heart, Clock, Star, RotateCcw, Check, Image as ImageIcon } from 'lucide-react';
import api, { TMDB_IMG } from '../api/client';
import HalfStarInput from '../components/HalfStarInput';
import PosterPickerModal from '../components/PosterPickerModal';

export default function FilmDetail({ user, customPosters = {}, onPosterChange }) {
  const { tmdbId } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showPosterModal, setShowPosterModal] = useState(false);

  const [rating, setRating] = useState(0);
  const [liked, setLiked] = useState(false);
  const [isRewatch, setIsRewatch] = useState(false);
  const [containsSpoilers, setContainsSpoilers] = useState(false);
  const [watchedDate, setWatchedDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [reviewText, setReviewText] = useState('');
  const [saving, setSaving] = useState(false);
  const [inWatchlist, setInWatchlist] = useState(false);
  const [favSaved, setFavSaved] = useState(false);

  const loadMovie = async () => {
    setLoading(true);
    try {
      const res = await api.get(`/movies/${tmdbId}`);
      setData(res.data);
      setInWatchlist(Boolean(res.data.userState?.inWatchlist));
      if (res.data.userState?.latestRating) {
        setRating(res.data.userState.latestRating);
      }
      setLiked(Boolean(res.data.userState?.liked));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMovie();
  }, [tmdbId]);

  const handleToggleWatchlist = async () => {
    if (!user) return alert('Sign in to use Watchlist');
    const { movie } = data;
    const res = await api.post('/watchlist/toggle', {
      tmdbId: movie.tmdbId,
      movieTitle: movie.title,
      posterPath: customPosters[movie.tmdbId] || movie.posterPath,
      releaseYear: movie.releaseYear,
    });
    setInWatchlist(res.data.inWatchlist);
  };

  const handleAddFavorite = async () => {
    if (!user) return;
    const { movie } = data;
    const currentFavs = Array.isArray(user.favorites) ? user.favorites : [];
    const filtered = currentFavs.filter((f) => f.tmdbId !== movie.tmdbId);
    const next = [
      {
        tmdbId: movie.tmdbId,
        title: movie.title,
        posterPath: customPosters[movie.tmdbId] || movie.posterPath,
        releaseYear: movie.releaseYear,
      },
      ...filtered,
    ].slice(0, 4);
    await api.put('/auth/favorites', { favorites: next });
    setFavSaved(true);
    setTimeout(() => setFavSaved(false), 2000);
  };

  const handleSelectCustomPoster = async (posterValue) => {
    const { movie } = data;
    await api.put(`/posters/${movie.tmdbId}`, { customPoster: posterValue });
    if (onPosterChange) onPosterChange(movie.tmdbId, posterValue);
  };

  const handleResetCustomPoster = async () => {
    const { movie } = data;
    await api.delete(`/posters/${movie.tmdbId}`);
    if (onPosterChange) onPosterChange(movie.tmdbId, null);
  };

  const handleLogSubmit = async (e) => {
    e.preventDefault();
    if (!user) return alert('Please sign in first!');
    setSaving(true);
    try {
      const { movie } = data;
      await api.post('/diary', {
        tmdbId: movie.tmdbId,
        movieTitle: movie.title,
        posterPath: customPosters[movie.tmdbId] || movie.posterPath,
        releaseYear: movie.releaseYear,
        watchedDate,
        rating: rating || null,
        reviewText,
        isRewatch,
        containsSpoilers,
        liked,
      });
      setReviewText('');
      await loadMovie();
    } finally {
      setSaving(false);
    }
  };

  if (loading || !data) {
    return <div className="max-w-6xl mx-auto px-4 py-16 text-center">Loading film...</div>;
  }

  const { movie, community } = data;
  const activeCustomPoster = customPosters[movie.tmdbId] || data.userState?.customPoster || null;
  const displayedPosterUrl = activeCustomPoster
    ? TMDB_IMG.poster(activeCustomPoster)
    : movie.posterUrl;

  return (
    <div>
      {movie.backdropUrl && (
        <div className="relative h-72 md:h-96 w-full overflow-hidden">
          <img
            src={movie.backdropUrl}
            alt=""
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#14181C] via-[#14181C]/60 to-transparent" />
        </div>
      )}

      <div className="max-w-6xl mx-auto px-4 -mt-32 relative z-10 pb-16">
        <div className="grid md:grid-cols-12 gap-8">
          <div className="md:col-span-3 space-y-3">
            <div className="relative group">
              {displayedPosterUrl && (
                <img
                  src={displayedPosterUrl}
                  alt={movie.title}
                  className="w-full rounded-lg shadow-2xl border border-white/15"
                />
              )}
              {activeCustomPoster && (
                <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded bg-black/80 border border-[#40BCF4]/50 text-[#40BCF4] text-[10px] font-bold uppercase tracking-wider">
                  Custom Poster
                </span>
              )}
            </div>

            {user && (
              <button
                type="button"
                onClick={() => setShowPosterModal(true)}
                className="w-full py-2 px-3 rounded-lg bg-[#2C3440] hover:bg-[#384250] text-white text-xs font-bold flex items-center justify-center gap-2 border border-white/10 transition"
              >
                <ImageIcon size={14} className="text-[#40BCF4]" />
                <span>{activeCustomPoster ? 'Change / Reset Poster' : 'Change Poster'}</span>
              </button>
            )}

            <div className="flex justify-between text-xs text-[#9AB] bg-[#1F252B] p-3 rounded-lg border border-white/5">
              <span>TMDB: {movie.voteAverage?.toFixed(1)}/10</span>
              <span>Community: {community.avgRating ? `${community.avgRating} ★` : '—'}</span>
            </div>
          </div>

          <div className="md:col-span-5 space-y-5">
            <div>
              <h1 className="text-3xl font-extrabold text-white">
                {movie.title}{' '}
                <span className="text-xl font-normal text-[#9AB]">{movie.releaseYear}</span>
              </h1>
              {movie.director && (
                <p className="text-sm text-[#9AB] mt-1">
                  Directed by <span className="text-white font-semibold">{movie.director.name}</span>
                </p>
              )}
            </div>

            {movie.tagline && (
              <p className="text-xs uppercase tracking-widest text-[#678]">{movie.tagline}</p>
            )}

            <p className="text-sm leading-relaxed text-[#CDE]">{movie.overview}</p>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#9AB] mb-2">
                Top Cast
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {movie.cast?.map((c) => (
                  <span
                    key={c.id}
                    className="px-2.5 py-1 rounded bg-[#2C3440] text-xs text-white/90"
                  >
                    {c.name}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="md:col-span-4">
            <div className="bg-[#2C3440] rounded-xl p-5 border border-white/10 space-y-4 shadow-xl">
              <div className="grid grid-cols-3 gap-2 text-center">
                <button
                  type="button"
                  onClick={() => setLiked(!liked)}
                  className={`py-2.5 rounded-lg flex flex-col items-center gap-1 text-xs font-semibold transition ${
                    liked ? 'bg-[#FF8000]/20 text-[#FF8000]' : 'bg-[#1F252B] hover:text-white'
                  }`}
                >
                  <Heart size={18} className={liked ? 'fill-[#FF8000]' : ''} />
                  <span>{liked ? 'Liked' : 'Like'}</span>
                </button>

                <button
                  type="button"
                  onClick={handleToggleWatchlist}
                  className={`py-2.5 rounded-lg flex flex-col items-center gap-1 text-xs font-semibold transition ${
                    inWatchlist
                      ? 'bg-[#40BCF4]/20 text-[#40BCF4]'
                      : 'bg-[#1F252B] hover:text-white'
                  }`}
                >
                  <Clock size={18} />
                  <span>{inWatchlist ? 'In Watchlist' : 'Watchlist'}</span>
                </button>

                <button
                  type="button"
                  onClick={handleAddFavorite}
                  className="py-2.5 rounded-lg bg-[#1F252B] hover:text-white flex flex-col items-center gap-1 text-xs font-semibold transition"
                >
                  {favSaved ? <Check size={18} className="text-[#00E054]" /> : <Star size={18} />}
                  <span>{favSaved ? 'Pinned!' : 'Top 4 Fav'}</span>
                </button>
              </div>

              {user ? (
                <form onSubmit={handleLogSubmit} className="space-y-3 pt-2 border-t border-white/10">
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#9AB] mb-1">
                      Your Rating
                    </label>
                    <HalfStarInput value={rating} onChange={setRating} />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#9AB] mb-1">
                      Watched On
                    </label>
                    <input
                      type="date"
                      value={watchedDate}
                      onChange={(e) => setWatchedDate(e.target.value)}
                      className="w-full bg-[#1F252B] text-white text-sm rounded px-3 py-1.5 border border-white/10"
                    />
                  </div>

                  <textarea
                    rows={3}
                    value={reviewText}
                    onChange={(e) => setReviewText(e.target.value)}
                    placeholder="Add a review..."
                    className="w-full bg-[#1F252B] text-white text-sm rounded p-2.5 border border-white/10 focus:outline-none focus:border-[#00E054]"
                  />

                  <div className="flex items-center justify-between text-xs">
                    <label className="flex items-center gap-1.5 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={isRewatch}
                        onChange={(e) => setIsRewatch(e.target.checked)}
                      />
                      <RotateCcw size={12} /> Rewatch
                    </label>
                    <label className="flex items-center gap-1.5 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={containsSpoilers}
                        onChange={(e) => setContainsSpoilers(e.target.checked)}
                      />
                      Contains spoilers
                    </label>
                  </div>

                  <button
                    type="submit"
                    disabled={saving}
                    className="w-full py-2.5 rounded-lg bg-[#00E054] text-[#14181C] font-extrabold text-xs uppercase tracking-wider hover:bg-[#00c94b] transition"
                  >
                    {saving ? 'Saving to Diary...' : 'Log Film'}
                  </button>
                </form>
              ) : (
                <div className="text-center pt-2">
                  <Link
                    to="/auth"
                    className="inline-block w-full py-2.5 rounded-lg bg-[#00E054] text-[#14181C] font-bold text-xs uppercase"
                  >
                    Sign in to rate, log or review
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="mt-12">
          <h2 className="text-xs font-bold uppercase tracking-widest text-[#9AB] border-b border-white/10 pb-2 mb-4">
            Member Reviews ({community.logs.length})
          </h2>
          <div className="space-y-3">
            {community.logs.map((log) => (
              <div key={log.id} className="p-4 rounded-lg bg-[#1F252B] border border-white/5">
                <div className="flex items-center gap-2 text-xs">
                  <span className="font-bold text-white">{log.user?.username}</span>
                  {log.rating && <span className="text-[#00E054] font-bold">{log.rating} ★</span>}
                  {log.liked && <Heart size={12} className="text-[#FF8000] fill-[#FF8000]" />}
                  <span className="text-[#678]">
                    {new Date(log.watchedDate).toLocaleDateString()}
                  </span>
                </div>
                {log.reviewText && <p className="text-sm text-[#CDE] mt-2">{log.reviewText}</p>}
              </div>
            ))}
          </div>
        </div>
      </div>

      {showPosterModal && (
        <PosterPickerModal
          movie={movie}
          currentCustomPoster={activeCustomPoster}
          onSelectPoster={handleSelectCustomPoster}
          onResetPoster={handleResetCustomPoster}
          onClose={() => setShowPosterModal(false)}
        />
      )}
    </div>
  );
}
