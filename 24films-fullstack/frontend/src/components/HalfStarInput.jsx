import React, { useState } from 'react';
import { Star } from 'lucide-react';

export default function HalfStarInput({ value = 0, onChange }) {
  const [hover, setHover] = useState(null);
  const activeRating = hover !== null ? hover : value;

  const handleMouseMove = (e, starIndex) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const isLeftHalf = e.clientX - rect.left < rect.width / 2;
    setHover(starIndex + (isLeftHalf ? 0.5 : 1));
  };

  const handleClick = (e, starIndex) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const isLeftHalf = e.clientX - rect.left < rect.width / 2;
    const selected = starIndex + (isLeftHalf ? 0.5 : 1);
    onChange(selected === value ? 0 : selected);
  };

  return (
    <div className="flex items-center gap-1" onMouseLeave={() => setHover(null)}>
      {[0, 1, 2, 3, 4].map((idx) => {
        const full = activeRating >= idx + 1;
        const half = !full && activeRating >= idx + 0.5;

        return (
          <button
            key={idx}
            type="button"
            onMouseMove={(e) => handleMouseMove(e, idx)}
            onClick={(e) => handleClick(e, idx)}
            className="relative w-7 h-7 cursor-pointer focus:outline-none"
          >
            <Star className="w-7 h-7 text-[#2C3440] fill-[#2C3440]" />
            {(full || half) && (
              <div
                className="absolute inset-0 overflow-hidden"
                style={{ width: full ? '100%' : '50%' }}
              >
                <Star className="w-7 h-7 text-[#00E054] fill-[#00E054]" />
              </div>
            )}
          </button>
        );
      })}
      <span className="ml-2 text-sm font-bold text-[#00E054] min-w-[2.5rem]">
        {activeRating ? `${activeRating.toFixed(1)} ★` : 'Rate'}
      </span>
    </div>
  );
}
