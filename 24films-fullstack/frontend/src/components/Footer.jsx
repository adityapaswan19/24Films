import React from 'react';
import { Clapperboard } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#111418] mt-16">
      <div className="max-w-6xl mx-auto px-4 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#678]">
        <div className="flex items-center gap-2">
          <Clapperboard size={15} className="text-[#00E054]" />
          <span className="text-[#9AB] font-semibold">24Films</span>
          <span>• Portfolio Cinema Diary Project</span>
        </div>

        <p className="text-center sm:text-right">
          This product uses the{' '}
          <a
            href="https://www.themoviedb.org/"
            target="_blank"
            rel="noreferrer"
            className="text-[#40BCF4] hover:underline"
          >
            TMDB API
          </a>{' '}
          but is not endorsed or certified by TMDB.
        </p>
      </div>
    </footer>
  );
}
