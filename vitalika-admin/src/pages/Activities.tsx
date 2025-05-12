import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Filter, Plus, Download, ChevronDown, MoreHorizontal, Edit, Trash2, Eye } from 'lucide-react';

// Mock activities data
const mockActivities = [
  {
    id: '1',
    name: 'Caminar 30 minutos',
    category: 'Ejercicio',
    description: 'Salir a caminar a ritmo moderado durante 30 minutos',
    createdAt: '15 May, 2023',
    completions: 387,
    vitsReward: 50,
    status: 'active'
  },
  {
    id: '2',
    name: 'Desayuno saludable',
    category: 'Nutrición',
    description: 'Incluir proteínas y frutas en el desayuno',
    createdAt: '22 Jun, 2023',
    completions: 256,
    vitsReward: 30,
    status: 'active'
  },
  {
    id: '3',
    name: 'Meditación matutina',
    category: 'Bienestar Mental',
    description: 'Sesión de meditación guiada de 15 minutos',
    createdAt: '10 Apr, 2023',
    completions: 198,
    vitsReward: 40,
    status: 'active'
  },
  {
    id: '4',
    name: 'Estiramientos antes de dormir',
    category: 'Ejercicio',
    description: 'Rutina de estiramientos suaves para mejorar el sueño',
    createdAt: '5 Jul, 2023',
    completions: 145,
    vitsReward: 35,
    status: 'active'
  },
  {
    id: '5',
    name: 'Beber 8 vasos de agua',
    category: 'Nutrición',
    description: 'Completar la ingesta diaria recomendada de agua',
    createdAt: '18 Mar, 2023',
    completions: 412,
    vitsReward: 25,
    status: 'active'
  },
  {
    id: '6',
    name: 'Hora sin dispositivos',
    category: 'Bienestar Mental',
    description: 'Desconectar de celulares y pantallas durante 1 hora',
    createdAt: '30 Aug, 2023',
    completions: 89,
    vitsReward: 45,
    status: 'inactive'
  }
];

const Activities: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const filteredActivities = mockActivities.filter(activity => 
    activity.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    activity.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
    activity.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const toggleDropdown = (activityId: string) => {
    if (activeDropdown === activityId) {
      setActiveDropdown(null);
    } else {
      setActiveDropdown(activityId);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 mb-2">Actividades</h1>
          <p className="text-gray-600">Gestiona las actividades y recompensas</p>
        </div>

        <div className="flex items-center space-x-3">
          <button 
            className="px-4 py-2 bg-blue-600 text-white rounded-lg flex items-center space-x-2 hover:bg-blue-700 transition-colors"
          >
            <Plus size={18} />
            <span>Nueva Actividad</span>
          </button>
          <button 
            className="px-4 py-2 bg-white text-gray-700 border border-gray-200 rounded-lg flex items-center space-x-2 hover:bg-gray-50 transition-colors"
          >
            <Download size={18} />
            <span>Exportar</span>
          </button>
        </div>
      </div>

      {/* Filters and search */}
      <div className="flex flex-col sm:flex-row gap-4 justify-between">
        <div className="relative flex-grow max-w-md">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search size={18} className="text-gray-400" />
          </div>
          <input
            type="text"
            placeholder="Buscar actividades..."
            className="block w-full pl-10 pr-3 py-2 border border-gray-200 rounded-lg bg-white focus:ring focus:ring-blue-200 focus:border-blue-500 transition-colors"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="flex items-center space-x-3">
          <button 
            className="px-4 py-2 bg-white text-gray-700 border border-gray-200 rounded-lg flex items-center space-x-2 hover:bg-gray-50 transition-colors"
          >
            <Filter size={18} />
            <span>Filtros</span>
            <ChevronDown size={16} />
          </button>
        </div>
      </div>

      {/* Activities table */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actividad
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Categoría
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Completadas
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Recompensa
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Estado
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Acciones
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredActivities.map((activity) => (
                <tr key={activity.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">{activity.name}</div>
                        <div className="text-sm text-gray-500">{activity.description.substring(0, 50)}{activity.description.length > 50 ? '...' : ''}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                      activity.category === 'Ejercicio' 
                        ? 'bg-blue-100 text-blue-800' 
                        : activity.category === 'Nutrición'
                        ? 'bg-green-100 text-green-800'
                        : 'bg-purple-100 text-purple-800'
                    }`}>
                      {activity.category}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {activity.completions.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-pink-600">
                    {activity.vitsReward} vits
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                      activity.status === 'active' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-gray-100 text-gray-800'
                    }`}>
                      {activity.status === 'active' ? 'Activa' : 'Inactiva'}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium relative">
                    <button 
                      className="text-gray-400 hover:text-gray-600" 
                      onClick={() => toggleDropdown(activity.id)}
                    >
                      <MoreHorizontal size={18} />
                    </button>
                    
                    {activeDropdown === activity.id && (
                      <div className="absolute right-6 mt-2 w-48 bg-white rounded-md shadow-lg z-10 border border-gray-100">
                        <Link
                          to={`/activities/${activity.id}`}
                          className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                        >
                          <Eye size={16} className="mr-2" />
                          Ver detalles
                        </Link>
                        <button className="flex items-center w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                          <Edit size={16} className="mr-2" />
                          Editar
                        </button>
                        <button className="flex items-center w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-50">
                          <Trash2 size={16} className="mr-2" />
                          Eliminar
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {/* Pagination */}
        <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 flex items-center justify-between">
          <div className="hidden sm:block">
            <p className="text-sm text-gray-700">
              Mostrando <span className="font-medium">1</span> a <span className="font-medium">6</span> de <span className="font-medium">6</span> resultados
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <button 
              className="px-3 py-1 border border-gray-300 rounded text-sm font-medium text-gray-700 bg-white disabled:bg-gray-100 disabled:text-gray-400"
              disabled
            >
              Anterior
            </button>
            <button 
              className="px-3 py-1 border border-gray-300 rounded text-sm font-medium text-gray-700 bg-white disabled:bg-gray-100 disabled:text-gray-400"
              disabled
            >
              Siguiente
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Activities;