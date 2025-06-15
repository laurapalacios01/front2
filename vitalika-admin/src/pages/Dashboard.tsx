import React, { useState, useEffect } from 'react';
import { 
  Users, 
  Activity, 
  TrendingUp, 
  Target, 
  RefreshCw,
  Calendar,
  BarChart3,
  Zap
} from 'lucide-react';
import { metricsService, type DailyMetric } from '../services/metrics';
import { snackService, type Snack } from '../services/snacks';
import { toast } from 'react-hot-toast';
import MetricCard from '../components/MetricCard';
import MetricsChart from '../components/MetricsChart';
import TopRatedSnacksChart from '../components/TopRatedSnacksChart';

const Dashboard: React.FC = () => {
  const [todayMetrics, setTodayMetrics] = useState<DailyMetric | null>(null);
  const [historicalMetrics, setHistoricalMetrics] = useState<DailyMetric[]>([]);
  const [snacks, setSnacks] = useState<Snack[]>([]);
  const [loading, setLoading] = useState(true);
  const [snacksLoading, setSnacksLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [selectedDays, setSelectedDays] = useState(7);

  // Function to get today's date in Chile timezone (YYYY-MM-DD format)
  const getTodayDateStringChile = (): string => {
    const now = new Date();
    // Convert to Chile timezone (UTC-3 or UTC-4 depending on DST)
    const chileTime = new Date(now.toLocaleString("en-US", {timeZone: "America/Santiago"}));
    const year = chileTime.getFullYear();
    const month = String(chileTime.getMonth() + 1).padStart(2, '0');
    const day = String(chileTime.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  // Function to normalize date string from API to YYYY-MM-DD format
  const normalizeDateString = (dateString: string): string => {
    const date = new Date(dateString);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  // Function to check if a date string represents today in Chile
  const isTodayChile = (dateString: string): boolean => {
    const normalizedDate = normalizeDateString(dateString);
    const todayStringChile = getTodayDateStringChile();
    return normalizedDate === todayStringChile;
  };

  // Function to find today's metrics from the cumulative data
  const findTodayMetrics = (metrics: DailyMetric[]): DailyMetric | null => {
    const todayStringChile = getTodayDateStringChile();
    
    // Sort metrics by date (most recent first)
    const sortedMetrics = [...metrics].sort((a, b) => 
      new Date(b.fecha).getTime() - new Date(a.fecha).getTime()
    );
    
    // First, try to find exact match for today (Chile time)
    const todayData = sortedMetrics.find(metric => {
      const metricDateString = normalizeDateString(metric.fecha);
      return metricDateString === todayStringChile;
    });

    if (todayData) {
      return todayData;
    }

    // If no data for today, return the most recent data available
    // (since it's cumulative, the most recent data represents the current state)
    return sortedMetrics.length > 0 ? sortedMetrics[0] : null;
  };

  useEffect(() => {
    fetchTodayMetrics();
    fetchSnacks();
  }, []);

  useEffect(() => {
    fetchHistoricalMetrics();
  }, [selectedDays]);

  const fetchTodayMetrics = async () => {
    try {
      setLoading(true);
      // Get recent data to find today's metrics (get more days to ensure we have recent data)
      const data = await metricsService.getLastDaysMetrics(7);
      
      if (data.metrics && data.metrics.length > 0) {
        const todayData = findTodayMetrics(data.metrics);
        setTodayMetrics(todayData);
      } else {
        setTodayMetrics(null);
      }
    } catch (error) {
      console.error('Error fetching today metrics:', error);
      toast.error('Error al cargar las métricas de hoy');
      setTodayMetrics(null);
    } finally {
      setLoading(false);
    }
  };

  const fetchHistoricalMetrics = async () => {
    try {
      const data = await metricsService.getLastDaysMetrics(selectedDays);
      setHistoricalMetrics(data.metrics || []);
    } catch (error) {
      console.error('Error fetching historical metrics:', error);
      toast.error('Error al cargar las métricas históricas');
    }
  };

  const fetchSnacks = async () => {
    try {
      setSnacksLoading(true);
      const data = await snackService.getSnacks();
      setSnacks(data);
    } catch (error) {
      console.error('Error fetching snacks:', error);
      toast.error('Error al cargar los snacks');
    } finally {
      setSnacksLoading(false);
    }
  };

  const handleRefreshMetrics = async () => {
    try {
      setRefreshing(true);
      await metricsService.calculateDailyMetrics();
      toast.success('Métricas actualizadas');
      await fetchTodayMetrics();
      await fetchHistoricalMetrics();
      await fetchSnacks(); // Also refresh snacks data
    } catch (error) {
      console.error('Error refreshing metrics:', error);
      toast.error('Error al actualizar las métricas');
    } finally {
      setRefreshing(false);
    }
  };

  const getTodayMetrics = () => {
    if (!todayMetrics) {
      return {
        snacksCompleted: 0,
        totalUsers: 0,
        shortTermImpact: 0,
        longTermImpact: 0
      };
    }

    return {
      snacksCompleted: Number(todayMetrics.snacks_completados) || 0,
      totalUsers: Number(todayMetrics.total_users) || 0,
      shortTermImpact: Number(todayMetrics.impacto_corto_plazo) || 0,
      longTermImpact: Number(todayMetrics.impacto_largo_plazo) || 0
    };
  };

  // Function to calculate trend comparison with previous day
  const calculateTrendFromHistorical = (metric: keyof DailyMetric) => {
    if (!historicalMetrics || historicalMetrics.length < 2) return null;
    
    // Sort metrics by date (most recent first)
    const sortedMetrics = [...historicalMetrics].sort((a, b) => 
      new Date(b.fecha).getTime() - new Date(a.fecha).getTime()
    );
    
    const latest = Number(sortedMetrics[0][metric]) || 0;
    const previous = Number(sortedMetrics[1][metric]) || 0;
    
    // For cumulative data, calculate the difference
    const difference = latest - previous;
    
    return {
      value: Math.abs(difference),
      isPositive: difference >= 0,
      absoluteChange: difference
    };
  };

  // Function to calculate daily increments from cumulative data
  const calculateDailyIncrements = (metrics: DailyMetric[], metric: keyof DailyMetric) => {
    if (!metrics || metrics.length === 0) return [];
    
    // Sort by date ascending
    const sortedMetrics = [...metrics].sort((a, b) => 
      new Date(a.fecha).getTime() - new Date(b.fecha).getTime()
    );
    
    const dailyIncrements = [];
    
    for (let i = 0; i < sortedMetrics.length; i++) {
      const current = Number(sortedMetrics[i][metric]) || 0;
      
      if (i === 0) {
        // First day, use the cumulative value as the increment
        dailyIncrements.push({
          ...sortedMetrics[i],
          [metric]: current
        });
      } else {
        // Calculate daily increment
        const previous = Number(sortedMetrics[i - 1][metric]) || 0;
        const dailyIncrement = Math.max(0, current - previous);
        dailyIncrements.push({
          ...sortedMetrics[i],
          [metric]: dailyIncrement
        });
      }
    }
    
    return dailyIncrements;
  };

  const getHistoricalSummary = () => {
    if (!historicalMetrics || historicalMetrics.length === 0) {
      return { 
        totalSnacks: 0, 
        dailyAverage: 0, 
        currentUsers: 0,
        avgShortTermImpact: 0,
        avgLongTermImpact: 0
      };
    }
    
    // Sort metrics by date (most recent first)
    const sortedMetrics = [...historicalMetrics].sort((a, b) => 
      new Date(b.fecha).getTime() - new Date(a.fecha).getTime()
    );
    
    // Get current totals (most recent cumulative data)
    const totalSnacks = Number(sortedMetrics[0]?.snacks_completados) || 0;
    const currentUsers = Number(sortedMetrics[0]?.total_users) || 0;
    
    // Calculate daily increments for average calculation
    const dailySnacksIncrements = calculateDailyIncrements(historicalMetrics, 'snacks_completados');
    const dailyAverage = dailySnacksIncrements.length > 0 ? 
      Math.round(dailySnacksIncrements.reduce((sum, item) => sum + Number(item.snacks_completados), 0) / dailySnacksIncrements.length) : 0;
    
    // Calculate average impacts from most recent data
    const avgShortTermImpact = Number(sortedMetrics[0]?.impacto_corto_plazo) || 0;
    const avgLongTermImpact = Number(sortedMetrics[0]?.impacto_largo_plazo) || 0;
    
    return { 
      totalSnacks, 
      dailyAverage, 
      currentUsers,
      avgShortTermImpact,
      avgLongTermImpact
    };
  };

  const todayMetricsData = getTodayMetrics();
  const historicalSummary = getHistoricalSummary();

  const dayOptions = [
    { value: 3, label: '3 días' },
    { value: 7, label: '7 días' },
    { value: 14, label: '14 días' },
    { value: 30, label: '30 días' }
  ];

  // Function to format date for display (Chile timezone aware)
  const formatDateChile = (dateString: string) => {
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
        day: 'numeric',
        month: 'short',
        timeZone: 'America/Santiago'
      });
    }
  };

  // Function to get the display label for today's metrics section
  const getTodayDisplayLabel = (): string => {
    if (!todayMetrics) {
      return 'Hoy';
    }
    
    if (isTodayChile(todayMetrics.fecha)) {
      return 'Hoy';
    } else {
      // Show that we're displaying the most recent available data
      return `Datos más recientes`;
    }
  };

  // Function to get status message for today's data
  const getTodayDataStatus = (): string => {
    const todayStringChile = getTodayDateStringChile();
    
    if (!todayMetrics) {
      return `Sin datos disponibles`;
    }
    
    if (isTodayChile(todayMetrics.fecha)) {
      return `Datos acumulados de hoy (${todayStringChile})`;
    } else {
      const dataDate = normalizeDateString(todayMetrics.fecha);
      return `Datos acumulados más recientes (${dataDate})`;
    }
  };

  // Enhanced trend calculation with absolute changes
  const getEnhancedTrend = (metric: keyof DailyMetric) => {
    const trend = calculateTrendFromHistorical(metric);
    if (!trend) return null;

    return {
      value: trend.value,
      isPositive: trend.isPositive,
      absoluteChange: trend.absoluteChange
    };
  };

  // Function to get the most recent update date for footer
  const getLastUpdateDate = (): string => {
    if (!historicalMetrics || historicalMetrics.length === 0) {
      return 'N/A';
    }
    
    // Sort by date (most recent first) and get the most recent date
    const sortedMetrics = [...historicalMetrics].sort((a, b) => 
      new Date(b.fecha).getTime() - new Date(a.fecha).getTime()
    );
    
    const mostRecentDate = sortedMetrics[0].fecha;
    
    // Format the date in Chile timezone
    const date = new Date(mostRecentDate);
    return date.toLocaleDateString('es-CL', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      timeZone: 'America/Santiago'
    });
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-8 text-white">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div>
            <h1 className="text-3xl font-bold mb-2">Panel de Control</h1>
            <p className="text-blue-100 text-lg">
              Métricas y estadísticas de la plataforma Vitalika
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            {/* Days selector */}
            <div className="flex items-center space-x-2">
              <Calendar className="w-5 h-5 text-blue-200" />
              <select
                value={selectedDays}
                onChange={(e) => setSelectedDays(Number(e.target.value))}
                className="bg-white/20 border border-white/30 rounded-lg px-3 py-2 text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-white/50"
              >
                {dayOptions.map(option => (
                  <option key={option.value} value={option.value} className="text-gray-800">
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
            
            {/* Refresh button */}
            <button
              onClick={handleRefreshMetrics}
              disabled={refreshing}
              className="flex items-center space-x-2 bg-white/20 hover:bg-white/30 border border-white/30 rounded-lg px-4 py-2 transition-colors duration-200 disabled:opacity-50"
            >
              <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} />
              <span>Actualizar</span>
            </button>
          </div>
        </div>
      </div>

      {/* TODAY'S METRICS SECTION */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-800">
            Métricas de {getTodayDisplayLabel()}
          </h2>
          <span className="text-sm text-gray-500">
            {getTodayDataStatus()}
          </span>
        </div>

        {/* Today's Key Metrics Cards with Enhanced Trends */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <MetricCard
            title="Snacks Completados"
            value={todayMetricsData.snacksCompleted}
            subtitle="Total acumulado"
            icon={Activity}
            trend={getEnhancedTrend('snacks_completados')}
            color="blue"
            loading={loading}
          />
          
          <MetricCard
            title="Usuarios Totales"
            value={todayMetricsData.totalUsers}
            subtitle="Usuarios registrados"
            icon={Users}
            trend={getEnhancedTrend('total_users')}
            color="green"
            loading={loading}
          />
          
          <MetricCard
            title="Impacto a Corto Plazo"
            value={todayMetricsData.shortTermImpact.toFixed(2)}
            subtitle="Puntuación de impacto"
            icon={TrendingUp}
            trend={getEnhancedTrend('impacto_corto_plazo')}
            color="purple"
            loading={loading}
          />
          
          <MetricCard
            title="Impacto a Largo Plazo"
            value={todayMetricsData.longTermImpact.toFixed(2)}
            subtitle="Puntuación de impacto"
            icon={Target}
            trend={getEnhancedTrend('impacto_largo_plazo')}
            color="orange"
            loading={loading}
          />
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-2xl p-6 border border-emerald-200">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-12 h-12 bg-emerald-600 rounded-xl flex items-center justify-center">
                <BarChart3 className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-emerald-900">Total Acumulado</h3>
            </div>
            <p className="text-3xl font-bold text-emerald-900 mb-2">
              {historicalSummary.totalSnacks.toLocaleString()}
            </p>
            <p className="text-emerald-700 text-sm">
              Snacks completados hasta {getTodayDisplayLabel().toLowerCase()}
            </p>
          </div>

          <div className="bg-gradient-to-br from-indigo-50 to-indigo-100 rounded-2xl p-6 border border-indigo-200">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-12 h-12 bg-indigo-600 rounded-xl flex items-center justify-center">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-indigo-900">Promedio Diario</h3>
            </div>
            <p className="text-3xl font-bold text-indigo-900 mb-2">
              {historicalSummary.dailyAverage}
            </p>
            <p className="text-indigo-700 text-sm">
              Snacks por día (últimos {selectedDays} días)
            </p>
          </div>

          <div className="bg-gradient-to-br from-pink-50 to-pink-100 rounded-2xl p-6 border border-pink-200">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-12 h-12 bg-pink-600 rounded-xl flex items-center justify-center">
                <Target className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-pink-900">Engagement</h3>
            </div>
            <p className="text-3xl font-bold text-pink-900 mb-2">
              {(() => {
                const engagement = todayMetricsData.totalUsers > 0 ? 
                  todayMetricsData.snacksCompleted / todayMetricsData.totalUsers : 0;
                return engagement.toFixed(1);
              })()}
            </p>
            <p className="text-pink-700 text-sm">
              Snacks por usuario {getTodayDisplayLabel().toLowerCase()}
            </p>
          </div>
        </div>
      </div>

      {/* CHARTS SECTION */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-800">
            Tendencias Históricas ({selectedDays} {selectedDays === 1 ? 'día' : 'días'})
          </h2>
          <span className="text-sm text-gray-500">
            Datos acumulados por día
          </span>
        </div>

        {/* Charts Grid - Optimized for better space usage */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          {/* Top Rated Snacks Chart - Takes 1 column on XL screens */}
          <div className="xl:col-span-1">
            <TopRatedSnacksChart 
              snacks={snacks} 
              loading={snacksLoading}
            />
          </div>
          
          {/* Metrics Charts - Take 2 columns on XL screens, full width on smaller screens */}
          <div className="xl:col-span-2 grid grid-cols-1 lg:grid-cols-2 gap-6">
            <MetricsChart
              data={historicalMetrics}
              metric="snacks_completados"
              title="Snacks Completados (Acumulado)"
              color="bg-gradient-to-t from-blue-500 to-blue-400"
              loading={false}
            />
            
            <MetricsChart
              data={historicalMetrics}
              metric="total_users"
              title="Usuarios Totales"
              color="bg-gradient-to-t from-emerald-500 to-emerald-400"
              loading={false}
            />
          </div>
        </div>

        {/* Impact Charts - Full width row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <MetricsChart
            data={historicalMetrics}
            metric="impacto_corto_plazo"
            title="Impacto a Corto Plazo"
            color="bg-gradient-to-t from-purple-500 to-purple-400"
            loading={false}
          />
          
          <MetricsChart
            data={historicalMetrics}
            metric="impacto_largo_plazo"
            title="Impacto a Largo Plazo"
            color="bg-gradient-to-t from-orange-500 to-orange-400"
            loading={false}
          />
        </div>
      </div>

      {/* Footer info */}
      <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
        <div className="text-center text-gray-600">
          <p className="text-sm">
            Las métricas se actualizan automáticamente. 
            Última actualización: {getLastUpdateDate()}
          </p>
          <p className="text-xs text-gray-500 mt-1">
            Los datos mostrados son acumulativos. Las comparaciones muestran cambios respecto al día anterior.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;