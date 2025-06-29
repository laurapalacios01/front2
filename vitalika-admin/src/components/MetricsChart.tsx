import React from 'react';
import { DailyMetric } from '../services/metrics';

interface MetricsChartProps {
  data: DailyMetric[];
  metric: 'snacks_completados' | 'total_users' | 'impacto_corto_plazo' | 'impacto_largo_plazo';
  title: string;
  color: string;
  loading?: boolean;
}

const MetricsChart: React.FC<MetricsChartProps> = ({ 
  data, 
  metric, 
  title, 
  color,
  loading = false 
}) => {
  if (loading) {
    return (
      <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
        <div className="animate-pulse">
          <div className="h-6 bg-gray-300 rounded w-1/3 mb-4"></div>
          <div className="h-64 bg-gray-200 rounded"></div>
        </div>
      </div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">{title}</h3>
        <div className="flex items-center justify-center h-64 text-gray-500">
          <p>No hay datos disponibles</p>
        </div>
      </div>
    );
  }

  // Filter and sanitize data to only include items with valid numeric values for the selected metric
  const validData = data.filter(item => {
    const value = item[metric];
    const numericValue = Number(value);
    return !isNaN(numericValue) && isFinite(numericValue);
  }).map(item => ({
    ...item,
    [metric]: Number(item[metric]) || 0
  })).sort((a, b) => new Date(a.fecha).getTime() - new Date(b.fecha).getTime()); // Sort by fecha ascending

  // If no valid data after filtering, show no data message
  if (validData.length === 0) {
    return (
      <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">{title}</h3>
        <div className="flex items-center justify-center h-64 text-gray-500">
          <p>No hay datos válidos disponibles</p>
        </div>
      </div>
    );
  }

  const numericValues = validData.map(d => Number(d[metric]) || 0);
  const maxValue = Math.max(...numericValues);
  const minValue = Math.min(...numericValues);

  // Check if this is an impact metric that can have negative values
  const isImpactMetric = metric.includes('impacto');

  // Calculate nice Y-axis scale
  const getYAxisScale = () => {
    if (maxValue === minValue) {
      if (maxValue === 0) {
        return { min: isImpactMetric ? -5 : 0, max: isImpactMetric ? 5 : 10, step: isImpactMetric ? 2 : 2 };
      } else {
        const padding = Math.abs(maxValue) * 0.1;
        if (isImpactMetric) {
          return { 
            min: maxValue - padding, 
            max: maxValue + padding, 
            step: padding / 2 
          };
        } else {
          return { 
            min: Math.max(0, maxValue - padding), 
            max: maxValue + padding, 
            step: padding / 2 
          };
        }
      }
    }

    const range = maxValue - minValue;
    const padding = range * 0.1;
    
    let adjustedMin, adjustedMax;
    
    if (isImpactMetric) {
      // For impact metrics, allow negative values and center around zero if needed
      adjustedMin = minValue - padding;
      adjustedMax = maxValue + padding;
      
      // If the range crosses zero, make sure zero is visible and well-positioned
      if (minValue < 0 && maxValue > 0) {
        const absMin = Math.abs(adjustedMin);
        const absMax = Math.abs(adjustedMax);
        const maxAbs = Math.max(absMin, absMax);
        adjustedMin = -maxAbs;
        adjustedMax = maxAbs;
      }
    } else {
      // For non-impact metrics, keep the minimum at 0 or above
      adjustedMin = Math.max(0, minValue - padding);
      adjustedMax = maxValue + padding;
    }
    
    const adjustedRange = adjustedMax - adjustedMin;
    
    // Calculate nice step size
    const roughStep = adjustedRange / 5;
    const magnitude = Math.pow(10, Math.floor(Math.log10(Math.abs(roughStep))));
    const normalizedStep = roughStep / magnitude;
    
    let niceStep;
    if (normalizedStep <= 1) niceStep = 1;
    else if (normalizedStep <= 2) niceStep = 2;
    else if (normalizedStep <= 5) niceStep = 5;
    else niceStep = 10;
    
    const step = niceStep * magnitude;
    
    return {
      min: Math.floor(adjustedMin / step) * step,
      max: Math.ceil(adjustedMax / step) * step,
      step: step
    };
  };

  const yScale = getYAxisScale();

  // Function to check if a date is today in Chile timezone
  const isTodayChile = (dateString: string): boolean => {
    const date = new Date(dateString);
    const chileToday = new Date(new Date().toLocaleString("en-US", {timeZone: "America/Santiago"}));
    
    return date.getFullYear() === chileToday.getFullYear() &&
           date.getMonth() === chileToday.getMonth() &&
           date.getDate() === chileToday.getDate();
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const chileToday = new Date(new Date().toLocaleString("en-US", {timeZone: "America/Santiago"}));
    const chileYesterday = new Date(chileToday);
    chileYesterday.setDate(chileYesterday.getDate() - 1);
    
    if (isTodayChile(dateString)) {
      return 'Hoy';
    } else if (date.toDateString() === chileYesterday.toDateString()) {
      return 'Ayer';
    } else {
      return date.toLocaleDateString('es-CL', { 
        month: 'short', 
        day: 'numeric',
        timeZone: 'America/Santiago'
      });
    }
  };

  const formatValue = (value: number) => {
    // Ensure value is a valid number
    const numValue = Number(value);
    if (isNaN(numValue) || !isFinite(numValue)) {
      return '0';
    }
    
    if (metric.includes('impacto')) {
      return numValue.toFixed(2);
    }
    return numValue.toLocaleString();
  };

  const formatYAxisValue = (value: number) => {
    if (metric.includes('impacto')) {
      return value.toFixed(1);
    }
    if (value >= 1000000) {
      return (value / 1000000).toFixed(1) + 'M';
    }
    if (value >= 1000) {
      return (value / 1000).toFixed(1) + 'K';
    }
    return Math.round(value).toString();
  };

  // Get color values for the specific metric
  const getColorValues = () => {
    if (color.includes('blue')) return { stroke: '#3b82f6', fill: '#3b82f6' };
    if (color.includes('emerald')) return { stroke: '#10b981', fill: '#10b981' };
    if (color.includes('purple')) return { stroke: '#8b5cf6', fill: '#8b5cf6' };
    if (color.includes('orange')) return { stroke: '#f59e0b', fill: '#f59e0b' };
    return { stroke: '#3b82f6', fill: '#3b82f6' };
  };

  const colors = getColorValues();

  // Chart dimensions with space for Y-axis labels
  const chartWidth = 400;
  const chartHeight = 200;
  const paddingLeft = 50; // Space for Y-axis labels
  const paddingRight = 20;
  const paddingTop = 20;
  const paddingBottom = 40; // Space for X-axis labels
  const plotWidth = chartWidth - paddingLeft - paddingRight;
  const plotHeight = chartHeight - paddingTop - paddingBottom;

  // Calculate Y-axis tick positions
  const yTicks = [];
  for (let value = yScale.min; value <= yScale.max; value += yScale.step) {
    const y = paddingTop + (1 - (value - yScale.min) / (yScale.max - yScale.min)) * plotHeight;
    yTicks.push({ value, y });
  }

  // Calculate zero line position for impact metrics
  const zeroLineY = isImpactMetric && yScale.min < 0 && yScale.max > 0 
    ? paddingTop + (1 - (0 - yScale.min) / (yScale.max - yScale.min)) * plotHeight 
    : null;

  // Calculate points for the line chart
  const points = validData.map((item, index) => {
    const value = Number(item[metric]) || 0;
    
    // Calculate x position (evenly distributed across plot area)
    const x = paddingLeft + (index / Math.max(validData.length - 1, 1)) * plotWidth;
    
    // Calculate y position using the Y-axis scale
    const normalizedValue = (value - yScale.min) / (yScale.max - yScale.min);
    const y = paddingTop + (1 - normalizedValue) * plotHeight;
    
    return { x, y, value, fecha: item.fecha };
  });

  // Create SVG path for the line
  const createPath = (points: typeof points) => {
    if (points.length === 0) return '';
    if (points.length === 1) return `M ${points[0].x} ${points[0].y}`;
    
    let path = `M ${points[0].x} ${points[0].y}`;
    
    for (let i = 1; i < points.length; i++) {
      path += ` L ${points[i].x} ${points[i].y}`;
    }
    
    return path;
  };

  const pathData = createPath(points);

  // Create area path (filled area under/over the line)
  const createAreaPath = (points: typeof points) => {
    if (points.length === 0) return '';
    
    // For impact metrics with negative values, use zero line as baseline
    const baselineY = zeroLineY !== null ? zeroLineY : paddingTop + plotHeight;
    
    let path = `M ${paddingLeft} ${baselineY}`;
    path += ` L ${points[0].x} ${points[0].y}`;
    
    for (let i = 1; i < points.length; i++) {
      path += ` L ${points[i].x} ${points[i].y}`;
    }
    
    path += ` L ${paddingLeft + plotWidth} ${baselineY}`;
    path += ` Z`;
    
    return path;
  };

  const areaPathData = createAreaPath(points);

  // Calculate which X-axis labels to show
  const getXAxisLabels = () => {
    if (validData.length <= 5) {
      // Show all labels if 5 or fewer points
      return validData.map((_, index) => index);
    } else if (validData.length <= 10) {
      // Show every other label
      return validData.map((_, index) => index).filter(i => i % 2 === 0);
    } else {
      // Show first, last, and evenly spaced labels
      const step = Math.max(1, Math.floor(validData.length / 4));
      const indices = [];
      for (let i = 0; i < validData.length; i += step) {
        indices.push(i);
      }
      // Always include the last point if not already included
      if (indices[indices.length - 1] !== validData.length - 1) {
        indices.push(validData.length - 1);
      }
      return indices;
    }
  };

  const xAxisLabelIndices = getXAxisLabels();

  return (
    <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-lg transition-shadow duration-300">
      <h3 className="text-lg font-semibold text-gray-800 mb-6">{title}</h3>
      
      <div className="relative">
        {/* SVG Chart */}
        <svg 
          className="w-full h-64" 
          viewBox={`0 0 ${chartWidth} ${chartHeight}`}
          preserveAspectRatio="xMidYMid meet"
        >
          {/* Gradient for area fill */}
          <defs>
            <linearGradient id={`gradient-${metric}`} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor={colors.fill} stopOpacity="0.3" />
              <stop offset="100%" stopColor={colors.fill} stopOpacity="0.05" />
            </linearGradient>
          </defs>
          
          {/* Grid lines */}
          <g className="opacity-20">
            {/* Horizontal grid lines (Y-axis) */}
            {yTicks.map((tick, index) => (
              <line
                key={`h-${index}`}
                x1={paddingLeft}
                y1={tick.y}
                x2={paddingLeft + plotWidth}
                y2={tick.y}
                stroke="#e5e7eb"
                strokeWidth="1"
              />
            ))}
            
            {/* Zero line for impact metrics */}
            {zeroLineY !== null && (
              <line
                x1={paddingLeft}
                y1={zeroLineY}
                x2={paddingLeft + plotWidth}
                y2={zeroLineY}
                stroke="#6b7280"
                strokeWidth="2"
                strokeDasharray="4,4"
                opacity="0.7"
              />
            )}
            
            {/* Vertical grid lines (X-axis) - only for labeled points */}
            {xAxisLabelIndices.map((index) => {
              const point = points[index];
              return (
                <line
                  key={`v-${index}`}
                  x1={point.x}
                  y1={paddingTop}
                  x2={point.x}
                  y2={paddingTop + plotHeight}
                  stroke="#e5e7eb"
                  strokeWidth="1"
                  opacity="0.5"
                />
              );
            })}
          </g>
          
          {/* Y-axis */}
          <line
            x1={paddingLeft}
            y1={paddingTop}
            x2={paddingLeft}
            y2={paddingTop + plotHeight}
            stroke="#6b7280"
            strokeWidth="2"
          />
          
          {/* X-axis */}
          <line
            x1={paddingLeft}
            y1={paddingTop + plotHeight}
            x2={paddingLeft + plotWidth}
            y2={paddingTop + plotHeight}
            stroke="#6b7280"
            strokeWidth="2"
          />
          
          {/* Y-axis labels */}
          {yTicks.map((tick, index) => (
            <text
              key={`y-label-${index}`}
              x={paddingLeft - 8}
              y={tick.y + 4}
              textAnchor="end"
              fontSize="11"
              fill="#6b7280"
              fontWeight="500"
            >
              {formatYAxisValue(tick.value)}
            </text>
          ))}
          
          {/* X-axis labels */}
          {xAxisLabelIndices.map((index) => {
            const point = points[index];
            const item = validData[index];
            return (
              <text
                key={`x-label-${index}`}
                x={point.x}
                y={paddingTop + plotHeight + 16}
                textAnchor="middle"
                fontSize="11"
                fill="#6b7280"
                fontWeight="500"
              >
                {formatDate(item.fecha)}
              </text>
            );
          })}
          
          {/* Area under/over the line */}
          {areaPathData && (
            <path
              d={areaPathData}
              fill={`url(#gradient-${metric})`}
            />
          )}
          
          {/* Main line */}
          {pathData && (
            <path
              d={pathData}
              fill="none"
              stroke={colors.stroke}
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="drop-shadow-sm"
            />
          )}
          
          {/* Data points */}
          {points.map((point, index) => {
            const value = point.value;
            const isNegative = isImpactMetric && value < 0;
            
            return (
              <g key={index} className="group">
                {/* Invisible hover area */}
                <circle
                  cx={point.x}
                  cy={point.y}
                  r="12"
                  fill="transparent"
                  className="cursor-pointer"
                />
                
                {/* Main data point */}
                <circle
                  cx={point.x}
                  cy={point.y}
                  r="4"
                  fill="white"
                  stroke={isNegative ? '#ef4444' : colors.stroke}
                  strokeWidth="3"
                  className="group-hover:r-6 transition-all duration-200 drop-shadow-sm"
                />
                
                {/* Tooltip on hover */}
                <g className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
                  <rect
                    x={point.x - 35}
                    y={point.y - 50}
                    width="70"
                    height="32"
                    fill="rgba(0, 0, 0, 0.9)"
                    rx="6"
                    className="drop-shadow-lg"
                  />
                  <text
                    x={point.x}
                    y={point.y - 35}
                    textAnchor="middle"
                    fill="white"
                    fontSize="12"
                    fontWeight="bold"
                  >
                    {formatValue(point.value)}
                  </text>
                  <text
                    x={point.x}
                    y={point.y - 23}
                    textAnchor="middle"
                    fill="white"
                    fontSize="10"
                  >
                    {formatDate(point.fecha)}
                  </text>
                </g>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Legend */}
      <div className="mt-4 flex items-center justify-between text-sm text-gray-500">
        <span>Últimos {validData.length} {validData.length === 1 ? 'día' : 'días'}</span>
        <div className="flex items-center space-x-4">
          <span>Min: {formatValue(minValue)}</span>
          <span>Max: {formatValue(maxValue)}</span>
          {isImpactMetric && minValue < 0 && (
            <span className="text-xs text-gray-400">
              <span className="inline-block w-2 h-2 bg-red-500 rounded-full mr-1"></span>
              Valores negativos
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default MetricsChart;