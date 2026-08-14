import React from 'react';
import { Star } from 'lucide-react';

export default function RatingStars({ rating = 5, max = 5, onSelect, size = 16 }) {
  return (
    <div className="flex items-center space-x-1">
      {Array.from({ length: max }).map((_, index) => {
        const starValue = index + 1;
        const isFilled = starValue <= rating;
        return (
          <Star
            key={index}
            size={size}
            onClick={() => onSelect && onSelect(starValue)}
            className={`${onSelect ? 'cursor-pointer hover:scale-110 transition-transform' : ''} ${
              isFilled ? 'text-amber-400 fill-amber-400' : 'text-gray-600'
            }`}
          />
        );
      })}
    </div>
  );
}
