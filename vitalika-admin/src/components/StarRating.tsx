import React from 'react';
import { Star } from 'lucide-react';

interface StarRatingProps {
  rating: number;
  maxStars?: number;
  size?: number;
  showValue?: boolean;
  className?: string;
}

const StarRating: React.FC<StarRatingProps> = ({ 
  rating, 
  maxStars = 3, // Changed default from 5 to 3
  size = 16, 
  showValue = false,
  className = ""
}) => {
  // Ensure rating is between 0 and maxStars
  const clampedRating = Math.max(0, Math.min(rating, maxStars));
  
  const stars = [];
  
  for (let i = 1; i <= maxStars; i++) {
    const isFilled = i <= Math.floor(clampedRating);
    const isHalfFilled = i === Math.ceil(clampedRating) && clampedRating % 1 !== 0;
    
    stars.push(
      <div key={i} className="relative">
        {/* Background star (empty) */}
        <Star 
          size={size} 
          className="text-gray-300" 
          fill="currentColor"
        />
        
        {/* Filled star overlay */}
        {(isFilled || isHalfFilled) && (
          <div 
            className="absolute inset-0 overflow-hidden"
            style={{ 
              width: isHalfFilled ? '50%' : '100%'
            }}
          >
            <Star 
              size={size} 
              className="text-yellow-400" 
              fill="currentColor"
            />
          </div>
        )}
      </div>
    );
  }
  
  return (
    <div className={`flex items-center space-x-1 ${className}`}>
      <div className="flex items-center space-x-0.5">
        {stars}
      </div>
      {showValue && (
        <span className="text-sm text-gray-600 ml-2">
          {clampedRating.toFixed(1)}
        </span>
      )}
    </div>
  );
};

export default StarRating;