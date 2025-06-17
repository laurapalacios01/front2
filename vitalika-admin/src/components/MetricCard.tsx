import React from 'react';
import { DivideIcon as LucideIcon } from 'lucide-react';

interface MetricCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  trend?: {
    value: number;
    isPositive: boolean;
    absoluteChange?: number;
  };
  color: 'blue' | 'green' | 'purple' | 'orange' | 'pink' | 'indigo';
  loading?: boolean;
}

const MetricCard: React.FC<MetricCardProps> = ({
  title,
  value,
  subtitle,
  icon: Icon,
  trend,
  color,
  loading = false
}) => {
  const colorConfig = {
    blue: {
      bg: 'from-blue-50 to-blue-100',
      border: 'border-blue-200',
      iconBg: 'bg-blue-600',
      text: 'text-blue-900',
      accent: 'text-blue-600'
    },
    green: {
      bg: 'from-emerald-50 to-emerald-100',
      border: 'border-emerald-200',
      iconBg: 'bg-emerald-600',
      text: 'text-emerald-900',
      accent: 'text-emerald-600'
    },
    purple: {
      bg: 'from-purple-50 to-purple-100',
      border: 'border-purple-200',
      iconBg: 'bg-purple-600',
      text: 'text-purple-900',
      accent: 'text-purple-600'
    },
    orange: {
      bg: 'from-orange-50 to-orange-100',
      border: 'border-orange-200',
      iconBg: 'bg-orange-600',
      text: 'text-orange-900',
      accent: 'text-orange-600'
    },
    pink: {
      bg: 'from-pink-50 to-pink-100',
      border: 'border-pink-200',
      iconBg: 'bg-pink-600',
      text: 'text-pink-900',
      accent: 'text-pink-600'
    },
    indigo: {
      bg: 'from-indigo-50 to-indigo-100',
      border: 'border-indigo-200',
      iconBg: 'bg-indigo-600',
      text: 'text-indigo-900',
      accent: 'text-indigo-600'
    }
  };

  const config = colorConfig[color];

  // Function to get trend display with absolute numbers and proper colors
  const getTrendDisplay = () => {
    if (!trend || trend.absoluteChange === undefined) {
      // Always show a placeholder when no trend data is available
      return (
        <div className="flex items-center space-x-1 px-3 py-1 rounded-full text-xs font-bold bg-gray-100 text-gray-400">
          <span>--</span>
        </div>
      );
    }

    const change = trend.absoluteChange;
    
    // Determine color based on change value
    let trendColorClass = '';
    let trendBgClass = '';
    let symbol = '';
    
    if (change > 0) {
      // Positive change - Green
      trendColorClass = 'text-emerald-800';
      trendBgClass = 'bg-emerald-100';
      symbol = '+';
    } else if (change < 0) {
      // Negative change - Red
      trendColorClass = 'text-red-800';
      trendBgClass = 'bg-red-100';
      symbol = ''; // Negative sign will be included in the number
    } else {
      // No change - Gray
      trendColorClass = 'text-gray-600';
      trendBgClass = 'bg-gray-100';
      symbol = '';
    }

    // Format the change value
    const formatChange = (value: number) => {
      if (title.toLowerCase().includes('impacto')) {
        return value.toFixed(2);
      }
      return Math.abs(value).toString();
    };

    const displayValue = change === 0 ? '0' : `${symbol}${formatChange(change)}`;

    return (
      <div className={`flex items-center space-x-1 px-3 py-1 rounded-full text-xs font-bold ${trendBgClass} ${trendColorClass}`}>
        <span>{displayValue}</span>
      </div>
    );
  };

  if (loading) {
    return (
      <div className={`bg-gradient-to-br ${config.bg} rounded-2xl p-6 border ${config.border} animate-pulse`}>
        <div className="flex items-center justify-between mb-4">
          <div className={`w-12 h-12 ${config.iconBg} rounded-xl opacity-50`}></div>
          <div className="w-16 h-6 bg-gray-300 rounded-full"></div>
        </div>
        <div className="space-y-3">
          <div className="w-20 h-4 bg-gray-300 rounded"></div>
          <div className="w-24 h-8 bg-gray-300 rounded"></div>
          <div className="w-32 h-4 bg-gray-300 rounded"></div>
        </div>
      </div>
    );
  }

  return (
    <div className={`bg-gradient-to-br ${config.bg} rounded-2xl p-6 border ${config.border} hover:shadow-lg transition-all duration-300 group`}>
      {/* Header with icon and KPI trend (always visible) */}
      <div className="flex items-center justify-between mb-4">
        <div className={`w-12 h-12 ${config.iconBg} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
        
        {/* KPI Trend - Always displayed in upper right */}
        {getTrendDisplay()}
      </div>
      
      {/* Main content */}
      <div className="space-y-3">
        {/* Title */}
        <h3 className={`text-sm font-semibold ${config.text} uppercase tracking-wide opacity-80`}>
          {title}
        </h3>
        
        {/* Value */}
        <p className={`text-3xl font-bold ${config.text}`}>
          {typeof value === 'number' ? value.toLocaleString() : value}
        </p>
        
        {/* Subtitle only - removed comparison note */}
        {subtitle && (
          <p className={`text-sm ${config.accent} font-medium`}>
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
};

export default MetricCard;