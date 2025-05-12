import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  ArrowLeft, 
  Mail, 
  Phone, 
  MapPin, 
  Calendar, 
  Activity, 
  User, 
  Users, 
  Pill, 
  Heart, 
  BarChart3, 
  Edit,
  Clock
} from 'lucide-react';

// Mock user detailed data
const mockUserDetails = {
  id: '1',
  name: 'María González',
  email: 'maria@example.com',
  phone: '+56 9 1234 5678',
  location: 'Santiago, Chile',
  birthdate: '15/06/1985',
  registrationDate: '12 May, 2023',
  lastActive: '2 hours ago',
  totalActivities: 48,
  completedActivities: 42,
  vitsEarned: 3580,
  livingWith: 'Familia',
  profileCompletion: 95,
  streaks: [
    { name: 'Water Streak', current: 5, longest: 14 },
    { name: 'Breakfast Streak', current: 3, longest: 8 }
  ],
  medicalInfo: {
    conditions: ['Hipertensión leve', 'Artrosis de rodilla'],
    medications: ['Losartán 50mg', 'Paracetamol ocasional'],
    physicalPain: 'Dolores ocasionales en articulaciones, especialmente rodillas',
    physicalActivity: 'Yoga, Caminatas'
  },
  recentActivity: [
    { id: 1, type: 'activity', name: 'Caminar 30 minutos', date: 'Hoy, 14:30' },
    { id: 2, type: 'purchase', name: 'Recetas Vegetarianas', date: 'Ayer, 10:15' },
    { id: 3, type: 'activity', name: 'Estiramiento matutino', date: 'Ayer, 08:20' },
    { id: 4, type: 'activity', name: 'Desayuno saludable', date: '12 Jul, 09:00' },
    { id: 5, type: 'purchase', name: 'Descuento en Spa', date: '10 Jul, 16:45' }
  ]
};

const UserDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  
  // In a real app, you would fetch user data based on the ID
  const user = mockUserDetails;

  const stats = [
    { 
      label: 'Actividades Completadas', 
      value: `${user.completedActivities}/${user.totalActivities}`,
      icon: <Activity size={16} className="text-blue-500" />
    },
    { 
      label: 'Vits Ganados', 
      value: user.vitsEarned.toLocaleString(),
      icon: <BarChart3 size={16} className="text-pink-500" />
    },
    { 
      label: 'Compleción de Perfil', 
      value: `${user.profileCompletion}%`,
      icon: <User size={16} className="text-green-500" /> 
    }
  ];

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'activity':
        return <Activity size={16} className="text-blue-500" />;
      case 'purchase':
        return <Heart size={16} className="text-pink-500" />;
      default:
        return <Clock size={16} className="text-gray-500" />;
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <Link 
          to="/users" 
          className="inline-flex items-center space-x-2 text-blue-600 hover:text-blue-700 mb-6"
        >
          <ArrowLeft size={18} />
          <span>Volver a usuarios</span>
        </Link>
        
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-center space-x-4">
            <div className="h-16 w-16 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 text-xl font-semibold">
              {user.name.charAt(0)}
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-800">{user.name}</h1>
              <p className="text-gray-600">Usuario #{user.id}</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <button className="px-4 py-2 bg-white text-blue-600 border border-blue-200 rounded-lg flex items-center space-x-2 hover:bg-blue-50 transition-colors">
              <Mail size={18} />
              <span>Enviar Mensaje</span>
            </button>
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg flex items-center space-x-2 hover:bg-blue-700 transition-colors">
              <Edit size={18} />
              <span>Editar</span>
            </button>
          </div>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* User Information */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="p-6 border-b border-gray-100">
            <h2 className="text-lg font-semibold text-gray-800">Información Personal</h2>
          </div>
          <div className="p-6 space-y-4">
            <div className="flex items-start space-x-3">
              <Mail size={18} className="text-gray-400 mt-0.5" />
              <div>
                <p className="text-sm text-gray-500">Email</p>
                <p className="text-sm font-medium text-gray-800">{user.email}</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <Phone size={18} className="text-gray-400 mt-0.5" />
              <div>
                <p className="text-sm text-gray-500">Teléfono</p>
                <p className="text-sm font-medium text-gray-800">{user.phone}</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <MapPin size={18} className="text-gray-400 mt-0.5" />
              <div>
                <p className="text-sm text-gray-500">Ubicación</p>
                <p className="text-sm font-medium text-gray-800">{user.location}</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <Calendar size={18} className="text-gray-400 mt-0.5" />
              <div>
                <p className="text-sm text-gray-500">Fecha de nacimiento</p>
                <p className="text-sm font-medium text-gray-800">{user.birthdate}</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <Users size={18} className="text-gray-400 mt-0.5" />
              <div>
                <p className="text-sm text-gray-500">Vive con</p>
                <p className="text-sm font-medium text-gray-800">{user.livingWith}</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <Calendar size={18} className="text-gray-400 mt-0.5" />
              <div>
                <p className="text-sm text-gray-500">Fecha de registro</p>
                <p className="text-sm font-medium text-gray-800">{user.registrationDate}</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <Clock size={18} className="text-gray-400 mt-0.5" />
              <div>
                <p className="text-sm text-gray-500">Última actividad</p>
                <p className="text-sm font-medium text-gray-800">{user.lastActive}</p>
              </div>
            </div>
          </div>
        </div>
        
        {/* User Stats */}
        <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Statistics */}
          <div className="bg-white rounded-xl shadow-sm overflow-hidden">
            <div className="p-6 border-b border-gray-100">
              <h2 className="text-lg font-semibold text-gray-800">Estadísticas</h2>
            </div>
            <div className="grid grid-cols-1 divide-y divide-gray-100">
              {stats.map((stat, index) => (
                <div key={index} className="p-6 flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 rounded-lg bg-gray-50">
                      {stat.icon}
                    </div>
                    <span className="text-sm font-medium text-gray-600">{stat.label}</span>
                  </div>
                  <span className="text-base font-semibold text-gray-800">{stat.value}</span>
                </div>
              ))}
            </div>
          </div>
          
          {/* Streaks */}
          <div className="bg-white rounded-xl shadow-sm overflow-hidden">
            <div className="p-6 border-b border-gray-100">
              <h2 className="text-lg font-semibold text-gray-800">Rachas</h2>
            </div>
            <div className="p-6 space-y-4">
              {user.streaks.map((streak, index) => (
                <div key={index} className="bg-gray-50 rounded-lg p-4">
                  <h3 className="text-sm font-medium text-gray-800 mb-2">{streak.name}</h3>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs text-gray-500">Racha actual</p>
                      <p className="text-lg font-bold text-orange-500">{streak.current} días</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Racha más larga</p>
                      <p className="text-lg font-bold text-blue-600">{streak.longest} días</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Medical Information */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="p-6 border-b border-gray-100">
            <h2 className="text-lg font-semibold text-gray-800">Información Médica</h2>
          </div>
          <div className="p-6 space-y-6">
            <div>
              <div className="flex items-center space-x-2 mb-2">
                <Pill size={16} className="text-pink-500" />
                <h3 className="text-sm font-semibold text-gray-800">Condiciones</h3>
              </div>
              <ul className="list-disc list-inside text-sm text-gray-600 space-y-1 pl-6">
                {user.medicalInfo.conditions.map((condition, index) => (
                  <li key={index}>{condition}</li>
                ))}
              </ul>
            </div>
            
            <div>
              <div className="flex items-center space-x-2 mb-2">
                <Pill size={16} className="text-blue-500" />
                <h3 className="text-sm font-semibold text-gray-800">Medicamentos</h3>
              </div>
              <ul className="list-disc list-inside text-sm text-gray-600 space-y-1 pl-6">
                {user.medicalInfo.medications.map((medication, index) => (
                  <li key={index}>{medication}</li>
                ))}
              </ul>
            </div>
            
            <div>
              <div className="flex items-center space-x-2 mb-2">
                <Heart size={16} className="text-red-500" />
                <h3 className="text-sm font-semibold text-gray-800">Dolencias</h3>
              </div>
              <p className="text-sm text-gray-600 pl-6">{user.medicalInfo.physicalPain}</p>
            </div>
            
            <div>
              <div className="flex items-center space-x-2 mb-2">
                <Activity size={16} className="text-green-500" />
                <h3 className="text-sm font-semibold text-gray-800">Actividad Física</h3>
              </div>
              <p className="text-sm text-gray-600 pl-6">{user.medicalInfo.physicalActivity}</p>
            </div>
          </div>
        </div>
        
        {/* Recent Activity */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="p-6 border-b border-gray-100">
            <h2 className="text-lg font-semibold text-gray-800">Actividad Reciente</h2>
          </div>
          <div className="divide-y divide-gray-100">
            {user.recentActivity.map((activity) => (
              <div key={activity.id} className="p-6 flex items-start space-x-3">
                <div className="h-8 w-8 rounded-full bg-gray-100 flex items-center justify-center">
                  {getActivityIcon(activity.type)}
                </div>
                <div>
                  <div className="flex items-center space-x-2">
                    <p className="text-sm font-medium text-gray-800">{activity.name}</p>
                    <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-800">
                      {activity.type === 'activity' ? 'Actividad' : 'Compra'}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500">{activity.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDetail;