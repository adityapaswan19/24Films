import React, { useState } from 'react';
import { X, RotateCcw, Check, Link as LinkIcon, Upload, Image as ImageIcon } from 'lucide-react';
import { TMDB_IMG } from '../api/client';

export default function PosterPickerModal({
  movie,
  currentCustomPoster,
  onSelectPoster,
  onResetPoster,
  onClose,
}) {
  const [customUrl, setCustomUrl] = useState(
    currentCustomPoster && !currentCustomPoster.startsWith('/') ? currentCustomPoster : ''
  );
  const [saving, setSaving] = useState(false);

  const alternates = movie.alternatePosters || [];

  const handleChoose = async (posterValue) => {
    setSaving(true);
    try {
      await onSelectPoster(posterValue);
      onClose();
    } finally {
      setSaving(false);
    }
  };

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 3 * 1024 * 1024) {
      alert('Please choose an image smaller than 3MB.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        handleChoose(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-[#1F252B] border border-white/15 rounded-xl max-w-3xl w-full max-h-[88vh] flex flex-col overflow-hidden shadow-2xl">
        <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between">
          <div>
            <h2 className="text-white font-extrabold text-lg flex items-center gap-2">
              <ImageIcon size={18} className="text-[#40BCF4]" />
              Change Poster — {movie.title}
            </h2>
            <p className="text-xs text-[#9AB] mt-0.5">
              Choose an official alternate poster from TMDB, paste a custom image URL, or upload your own.
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg bg-[#2C3440] text-[#9AB] hover:text-white"
          >
            <X size={18} />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-lg bg-[#14181C] border border-white/10">
            <div className="flex items-center gap-3">
              {movie.defaultPosterPath && (
                <img
                  src={TMDB_IMG.poster(movie.defaultPosterPath)}
                  alt="Default poster"
                  className="w-10 h-14 object-cover rounded border border-white/15"
                />
              )}
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-white">
                  Default Theatrical Poster
                </div>
                <div className="text-xs text-[#678]">
                  {currentCustomPoster
                    ? 'You currently have a custom poster active.'
                    : 'Currently using the default TMDB poster.'}
                </div>
              </div>
            </div>

            {currentCustomPoster && (
              <button
                type="button"
                disabled={saving}
                onClick={async () => {
                  setSaving(true);
                  await onResetPoster();
                  setSaving(false);
                  onClose();
                }}
                className="px-3.5 py-2 rounded-lg bg-[#2C3440] hover:bg-white/10 text-white text-xs font-bold flex items-center gap-1.5 transition"
              >
                <RotateCcw size={14} /> Reset to Default
              </button>
            )}
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (customUrl.trim()) handleChoose(customUrl.trim());
              }}
              className="bg-[#14181C] p-4 rounded-lg border border-white/10 space-y-2.5"
            >
              <label className="text-xs font-bold uppercase tracking-wider text-[#9AB] flex items-center gap-1.5">
                <LinkIcon size={13} className="text-[#00E054]" /> Custom Poster Image URL
              </label>
              <div className="flex gap-2">
                <input
                  type="url"
                  required
                  value={customUrl}
                  onChange={(e) => setCustomUrl(e.target.value)}
                  placeholder="https://example.com/custom-poster.jpg"
                  className="flex-1 bg-[#2C3440] text-white text-xs rounded px-3 py-2 border border-white/10 focus:outline-none focus:border-[#00E054]"
                />
                <button
                  type="submit"
                  disabled={saving}
                  className="px-3 py-2 rounded bg-[#00E054] text-[#14181C] font-extrabold text-xs uppercase hover:bg-[#00c94b]"
                >
                  Apply
                </button>
              </div>
            </form>

            <div className="bg-[#14181C] p-4 rounded-lg border border-white/10 space-y-2.5">
              <label className="text-xs font-bold uppercase tracking-wider text-[#9AB] flex items-center gap-1.5">
                <Upload size={13} className="text-[#40BCF4]" /> Upload Local Poster File
              </label>
              <label className="flex items-center justify-center gap-2 w-full py-2 px-3 rounded bg-[#2C3440] hover:bg-[#36404E] text-white text-xs font-semibold cursor-pointer border border-dashed border-white/20 transition">
                <Upload size={14} />
                <span>Choose JPG / PNG / WebP (max 3MB)</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#9AB] mb-3">
              Official Alternate Posters on TMDB ({alternates.length})
            </h3>
            {alternates.length === 0 ? (
              <p className="text-xs text-[#678]">No alternate TMDB posters found for this title.</p>
            ) : (
              <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
                {alternates.map((alt) => {
                  const isSelected = currentCustomPoster === alt.filePath;
                  return (
                    <button
                      key={alt.filePath}
                      type="button"
                      disabled={saving}
                      onClick={() => handleChoose(alt.filePath)}
                      className={`group relative aspect-[2/3] rounded-md overflow-hidden border-2 transition ${
                        isSelected
                          ? 'border-[#00E054] ring-2 ring-[#00E054]/40'
                          : 'border-white/10 hover:border-[#40BCF4]'
                      }`}
                    >
                      <img
                        src={alt.url}
                        alt="Alternate poster"
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                      />
                      {isSelected && (
                        <div className="absolute top-1.5 right-1.5 w-5 h-5 rounded-full bg-[#00E054] text-[#14181C] flex items-center justify-center shadow">
                          <Check size={12} strokeWidth={3} />
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
