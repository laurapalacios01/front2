import React from 'react';
import { Star, Activity } from 'lucide-react';
import { Snack } from '../services/snacks';
import StarRating from './StarRating';

interface TopRatedSnacksChartProps {
  snacks: Snack[];
  loading?: boolean;
}

const TopRatedSnacksChart: React.FC<TopRatedSnacksChartProps> = ({ 
  snacks, 
  loading = false 
}) => {
  if (loading) {
    return (
      <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
        <div className="animate-pulse">
          <div className="h-6 bg-gray-300 rounded w-1/2 mb-4"></div>
          <div className="space-y-3">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-gray-200 rounded-lg"></div>
                <div className="flex-1 h-4 bg-gray-200 rounded"></div>
                <div className="w-20 h-4 bg-gray-200 rounded"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Sort snacks by rating (descending) and take top 10
  const topRatedSnacks = snacks
    .filter(snack => snack.avg_rating > 0) // Only include snacks with ratings
    .sort((a, b) => {
      // First sort by rating (descending)
      if (b.avg_rating !== a.avg_rating) {
        return b.avg_rating - a.avg_rating;
      }
      // If ratings are equal, sort by name (ascending)
      return a.name.localeCompare(b.name);
    })
    .slice(0, 10);

  if (topRatedSnacks.length === 0) {
    return (
      <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
          <div className="w-8 h-8 bg-yellow-100 rounded-lg flex items-center justify-center mr-3">
            <Star className="w-4 h-4 text-yellow-600" />
          </div>
          Top 10 Snacks Mejor Valorados
        </h3>
        <div className="flex items-center justify-center h-64 text-gray-500">
          <div className="text-center">
            <Activity className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p>No hay snacks con valoraciones disponibles</p>
          </div>
        </div>
      </div>
    );
  }

  // Calculate the maximum rating for scaling the bars (now max 3)
  const maxRating = 3; // Fixed to 3 stars maximum

  return (
    <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-lg transition-shadow duration-300">
      <h3 className="text-lg font-semibold text-gray-800 mb-6 flex items-center">
        <div className="w-8 h-8 bg-yellow-100 rounded-lg flex items-center justify-center mr-3">
          <Star className="w-4 h-4 text-yellow-600" />
        </div>
        Top 10 Snacks Mejor Valorados
      </h3>
      
      {/* Scrollable container for the snacks list */}
      <div className="max-h-80 overflow-y-auto pr-2 space-y-4 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100">
        {topRatedSnacks.map((snack, index) => {
          const barWidth = (snack.avg_rating / maxRating) * 100;
          
          return (
            <div key={snack.id} className="group">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center space-x-3 flex-1 min-w-0">
                  {/* Ranking number */}
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${
                    index === 0 ? 'bg-yellow-500 text-white' :
                    index === 1 ? 'bg-gray-400 text-white' :
                    index === 2 ? 'bg-orange-500 text-white' :
                    'bg-gray-200 text-gray-600'
                  }`}>
                    {index + 1}
                  </div>
                  
                  {/* Snack name */}
                  <span className="text-sm font-medium text-gray-800 truncate flex-1">
                    {snack.name}
                  </span>
                </div>
                
                {/* Rating display with 3 stars max */}
                <div className="flex items-center space-x-2 flex-shrink-0">
                  <StarRating 
                    rating={snack.avg_rating} 
                    maxStars={3}
                    size={14} 
                    showValue={false}
                  />
                  <span className="text-sm font-semibold text-gray-700 min-w-[2.5rem] text-right">
                    {snack.avg_rating.toFixed(1)}
                  </span>
                </div>
              </div>
              
              {/* Progress bar */}
              <div className="relative h-2 bg-gray-100 rounded-full overflow-hidden mb-2">
                <div 
                  className={`h-full rounded-full transition-all duration-500 ease-out ${
                    index === 0 ? 'bg-gradient-to-r from-yellow-400 to-yellow-500' :
                    index === 1 ? 'bg-gradient-to-r from-gray-300 to-gray-400' :
                    index === 2 ? 'bg-gradient-to-r from-orange-400 to-orange-500' :
                    'bg-gradient-to-r from-blue-400 to-blue-500'
                  }`}
                  style={{ 
                    width: `${barWidth}%`,
                    animationDelay: `${index * 100}ms`
                  }}
                />
              </div>
              
              {/* Area tag */}
              <div>
                <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-50 text-blue-700">
                  {snack.area}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer info */}
      <div className="mt-6 pt-4 border-t border-gray-100">
        <p className="text-xs text-gray-500 text-center">
          Mostrando los {topRatedSnacks.length} snacks mejor valorados (escala 1-3 estrellas)
        </p>
      </div>
    </div>
  );
};

export default TopRatedSnacksChart;