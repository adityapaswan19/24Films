import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, RotateCcw, Trash2 } from 'lucide-react';
import api, { TMDB_IMG } from '../api/client';

export default function DiaryPage({ customPosters = {} }) {
  const [logs, setLogs] = useState([]);

  const fetchDiary = () => {
    api.get('/diary').then((res) => setLogs(res.data));
  };

  useEffect(() => {
    fetchDiary();
  }, []);

  const handleDelete = async (id) => {
    await api.delete(`/diary/${id}`);
    fetchDiary();
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <h1 className="text-xs font-bold uppercase tracking-widest text-[#9AB] border-b border-white/10 pb-2 mb-6">
        Your Film Diary ({logs.length} entries)
      </h1>

      <div className="divide-y divide-white/10 bg-[#1F252B] rounded-lg border border-white/5">
        {logs.map((log) => {
          const poster = customPosters[log.tmdbId] || log.posterPath;
          return (
            <div key={log.id} className="flex items-center gap-4 p-4">
              <div className="w-16 text-center shrink-0">
                <div className="text-xs uppercase text-[#678]">
                  {new Date(log.watchedDate).toLocaleString('default', { month: 'short' })}
                </div>
                <div className="text-xl font-extrabold text-white">
                  {new Date(log.watchedDate).getDate()}
                </div>
              </div>

              <Link to={`/film/${log.tmdbId}`} className="w-11 shrink-0">
                {poster && <img src={TMDB_IMG.poster(poster)} alt="" className="rounded" />}
              </Link>

              <div className="flex-1 min-w-0">
                <Link
                  to={`/film/${log.tmdbId}`}
                  className="text-white font-bold hover:text-[#40BCF4]"
                >
                  {log.movieTitle}
                </Link>
                <span className="text-xs text-[#678] ml-2">{log.releaseYear}</span>
                {log.reviewText && (
                  <p className="text-xs text-[#9AB] truncate mt-1">{log.reviewText}</p>
                )}
              </div>

              <div className="flex items-center gap-3">
                {log.rating && (
                  <span className="text-sm font-bold text-[#00E054]">{log.rating} ★</span>
                )}
                {log.liked && <Heart size={15} className="text-[#FF8000] fill-[#FF8000]" />}
                {log.isRewatch && <RotateCcw size={15} className="text-[#40BCF4]" />}
                <button
                  onClick={() => handleDelete(log.id)}
                  className="text-[#678] hover:text-red-400 p-1"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
