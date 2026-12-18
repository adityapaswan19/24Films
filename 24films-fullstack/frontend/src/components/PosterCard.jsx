import React from 'react';
import { Link } from 'react-router-dom';
import { Film, Image as ImageIcon } from 'lucide-react';
import { TMDB_IMG } from '../api/client';

export default function PosterCard({ movie, subtitle, customPosters = {} }) {
  const overridePath = customPosters[movie.tmdbId];
  const effectivePath = overridePath || movie.posterPath;
  const posterSrc = overridePath
    ? TMDB_IMG.poster(overridePath)
    : movie.posterUrl || TMDB_IMG.poster(effectivePath);

  return (
    <Link
      to={`/film/${movie.tmdbId}`}
      className="group block relative rounded-md overflow-hidden bg-[#2C3440] border border-white/10 hover:border-[#00E054] transition-all shadow-lg"
    >
      <div className="aspect-[2/3] w-full relative overflow-hidden">
        {posterSrc ? (
          <img
            src={posterSrc}
            alt={movie.title || movie.movieTitle}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center text-xs text-[#678]">
            <Film size={28} className="mb-2 opacity-50" />
            <span>{movie.title || movie.movieTitle}</span>
          </div>
        )}
        {overridePath && (
          <span
            title="Custom poster active"
            className="absolute top-2 right-2 px-1.5 py-0.5 rounded bg-black/75 border border-[#40BCF4]/50 text-[#40BCF4] text-[9px] font-bold uppercase tracking-wider flex items-center gap-1"
          >
            <ImageIcon size={9} /> Custom
          </span>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-3">
          <p className="text-white font-bold text-sm leading-tight">
            {movie.title || movie.movieTitle}
          </p>
          <p className="text-xs text-[#00E054] font-semibold mt-0.5">
            {movie.releaseYear}
          </p>
        </div>
      </div>
      {subtitle && (
        <div className="px-2 py-1.5 bg-[#1F252B] text-xs text-[#9AB] truncate">
          {subtitle}
        </div>
      )}
    </Link>
  );
}
