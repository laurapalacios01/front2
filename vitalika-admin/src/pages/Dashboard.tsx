import React from 'react';
import { 
  Users, 
  Activity, 
  Flame, 
  ShoppingBag,
  TrendingUp,
  UserPlus,
  CalendarCheck,
  CircleDollarSign
} from 'lucide-react';

const Dashboard: React.FC = () => {
  // Mock data for the dashboard
  const stats = [
    { 
      title: 'Usuarios Totales', 
      value: '1,257', 
      change: '+12.4%', 
      isPositive: true,
      icon: <Users className="h-6 w-6 text-blue-600" />
    },
    { 
      title: 'Usuarios Nuevos (Mes)', 
      value: '142', 
      change: '+24.8%', 
      isPositive: true,
      icon: <UserPlus className="h-6 w-6 text-pink-600" />
    },
    { 
      title: 'Actividades Completadas', 
      value: '8,629', 
      change: '+18.2%', 
      isPositive: true,
      icon: <Activity className="h-6 w-6 text-green-600" />
    },
    { 
      title: 'Vits Generados', 
      value: '145,387', 
      change: '+32.1%', 
      isPositive: true,
      icon: <CircleDollarSign className="h-6 w-6 text-orange-500" />
    },
  ];

  const chartSections = [
    {
      title: 'Actividad de Usuarios',
      subtitle: 'Usuarios activos diarios últimos 30 días',
      icon: <TrendingUp className="h-5 w-5 text-blue-600" />,
      color: 'bg-blue-50 text-blue-600 border-blue-200'
    },
    {
      title: 'Actividades Populares',
      subtitle: 'Top 5 actividades más completadas',
      icon: <Activity className="h-5 w-5 text-pink-600" />,
      color: 'bg-pink-50 text-pink-600 border-pink-200'
    },
    {
      title: 'Rachas Activas',
      subtitle: 'Rachas activas por usuario',
      icon: <Flame className="h-5 w-5 text-orange-500" />,
      color: 'bg-orange-50 text-orange-500 border-orange-200'
    },
    {
      title: 'Redenciones en Tienda',
      subtitle: 'Productos canjeados últimos 30 días',
      icon: <ShoppingBag className="h-5 w-5 text-green-600" />,
      color: 'bg-green-50 text-green-600 border-green-200'
    }
  ];

  const recentActivities = [
    {
      id: 1,
      user: 'María González',
      action: 'completó la actividad',
      target: 'Caminar 30 minutos',
      time: 'Hace 5 minutos',
      icon: <CalendarCheck className="h-4 w-4 text-green-500" />
    },
    {
      id: 2,
      user: 'Juan Pérez',
      action: 'canjeó el producto',
      target: 'Recetas Vegetarianas',
      time: 'Hace 12 minutos',
      icon: <ShoppingBag className="h-4 w-4 text-pink-500" />
    },
    {
      id: 3,
      user: 'Ana Rodríguez',
      action: 'alcanzó una racha de',
      target: '7 días consecutivos',
      time: 'Hace 25 minutos',
      icon: <Flame className="h-4 w-4 text-orange-500" />
    },
    {
      id: 4,
      user: 'Carlos López',
      action: 'se registró en la plataforma',
      target: '',
      time: 'Hace 42 minutos',
      icon: <UserPlus className="h-4 w-4 text-blue-500" />
    },
    {
      id: 5,
      user: 'Carmen Silva',
      action: 'completó la actividad',
      target: 'Estiramientos matutinos',
      time: 'Hace 1 hora',
      icon: <CalendarCheck className="h-4 w-4 text-green-500" />
    }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800 mb-2">Dashboard</h1>
        <p className="text-gray-600">Bienvenido al panel de administración de Vitalika</p>
      </div>

      {/* Stats cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div 
            key={index} 
            className="bg-white rounded-xl shadow-sm p-6 transition-transform hover:scale-[1.02]"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-gray-500">{stat.title}</h3>
              <div className="p-2 rounded-lg bg-blue-50 bg-opacity-50">
                {stat.icon}
              </div>
            </div>
            <div className="flex items-end justify-between">
              <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
              <span className={`text-sm font-medium ${
                stat.isPositive ? 'text-green-600' : 'text-red-600'
              }`}>
                {stat.change}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Charts section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {chartSections.map((section, index) => (
          <div 
            key={index} 
            className="bg-white rounded-xl shadow-sm overflow-hidden"
          >
            <div className="p-6 border-b border-gray-100">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-lg font-semibold text-gray-800">{section.title}</h3>
                <div className={`p-2 rounded-full ${section.color.split(' ')[0]} ${section.color.split(' ')[1]}`}>
                  {section.icon}
                </div>
              </div>
              <p className="text-sm text-gray-500">{section.subtitle}</p>
            </div>
            <div className="p-6 h-64 flex items-center justify-center bg-gray-50">
              <p className="text-gray-400 text-sm">Gráfico de {section.title}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-100">
          <h3 className="text-lg font-semibold text-gray-800">Actividad Reciente</h3>
          <p className="text-sm text-gray-500">Últimas acciones de los usuarios en la plataforma</p>
        </div>
        <div className="divide-y divide-gray-100">
          {recentActivities.map((activity) => (
            <div key={activity.id} className="px-6 py-4 hover:bg-gray-50">
              <div className="flex items-center space-x-3">
                <div className="flex-shrink-0">
                  {activity.icon}
                </div>
                <div>
                  <p className="text-sm text-gray-800">
                    <span className="font-medium">{activity.user}</span>{' '}
                    {activity.action}{' '}
                    <span className="font-medium">{activity.target}</span>
                  </p>
                  <p className="text-xs text-gray-500">{activity.time}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="px-6 py-4 bg-gray-50 text-center">
          <button className="text-sm font-medium text-blue-600 hover:text-blue-700">
            Ver toda la actividad
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;