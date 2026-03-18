import React, { useState } from 'react';
import { HiStar } from 'react-icons/hi';

const StarRating = ({ value = 0, onChange, readonly = false, size = 20 }) => {
  const [hoverValue, setHoverValue] = useState(0);

  const stars = [1, 2, 3, 4, 5];

  return (
    <div className="flex items-center gap-1" onMouseLeave={() => !readonly && setHoverValue(0)}>
      {stars.map((star) => {
        const isFilled = (hoverValue || value) >= star;
        return (
          <HiStar
            key={star}
            size={size}
            className={`transition-colors ${readonly ? '' : 'cursor-pointer'} ${isFilled ? 'text-star-filled' : 'text-star-empty'}`}
            onMouseEnter={() => !readonly && setHoverValue(star)}
            onClick={() => !readonly && onChange && onChange(star)}
          />
        );
      })}
    </div>
  );
};

export default StarRating;
