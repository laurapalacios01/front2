import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, Filter, Plus, Download, ChevronDown, MoreHorizontal, Edit, Trash2, Eye, Flame } from 'lucide-react';
import { streakService, type Streak } from '../services/streaks';
import { toast } from 'react-hot-toast';

const Streaks: React.FC = () => {
  const [streaks, setStreaks] = useState<Streak[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStreaks();
  }, []);

  const fetchStreaks = async () => {
    try {
      const data = await streakService.getStreaks();
      setStreaks(data);
    } catch (error) {
      console.error('Error fetching streaks:', error);
      toast.error('Error al cargar las rachas');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteStreak = async (id: string) => {
    if (window.confirm('¿Estás seguro de que quieres eliminar esta racha?')) {
      try {
        await streakService.deleteStreak(id);
        toast.success('Racha eliminada exitosamente');
        fetchStreaks();
      } catch (error) {
        console.error('Error deleting streak:', error);
        toast.error('Error al eliminar la racha');
      }
    }
  };

  const filteredStreaks = streaks.filter(streak => 
    streak.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    streak.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const toggleDropdown = (streakId: string) => {
    if (activeDropdown === streakId) {
      setActiveDropdown(null);
    } else {
      setActiveDropdown(streakId);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 mb-2">Rachas</h1>
          <p className="text-gray-600">Gestiona las rachas y desafíos para los usuarios</p>
        </div>

        <div className="flex items-center space-x-3">
          <button 
            className="px-4 py-2 bg-blue-600 text-white rounded-lg flex items-center space-x-2 hover:bg-blue-700 transition-colors"
          >
            <Plus size={18} />
            <span>Nueva Racha</span>
          </button>
          <button 
            className="px-4 py-2 bg-white text-gray-700 border border-gray-200 rounded-lg flex items-center space-x-2 hover:bg-gray-50 transition-colors"
          >
            <Download size={18} />
            <span>Exportar</span>
          </button>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 justify-between">
        <div className="relative flex-grow max-w-md">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search size={18} className="text-gray-400" />
          </div>
          <input
            type="text"
            placeholder="Buscar rachas..."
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

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredStreaks.map((streak) => (
          <div 
            key={streak.id} 
            className="bg-white rounded-xl shadow-sm overflow-hidden transition-all hover:shadow-md"
            style={{ borderTop: `4px solid ${streak.color}` }}
          >
            <div className="p-6">
              <div className="flex justify-between">
                <div className="flex items-center space-x-3">
                  <div className="h-10 w-10 rounded-full flex items-center justify-center" style={{ backgroundColor: `${streak.color}20` }}>
                    <Flame size={20} style={{ color: streak.color }} />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-800">{streak.name}</h3>
                </div>
                <div className="relative">
                  <button 
                    className="text-gray-400 hover:text-gray-600" 
                    onClick={() => toggleDropdown(streak.id)}
                  >
                    <MoreHorizontal size={18} />
                  </button>
                  
                  {activeDropdown === streak.id && (
                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg z-10 border border-gray-100">
                      <Link
                        to={`/streaks/${streak.id}`}
                        className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                      >
                        <Eye size={16} className="mr-2" />
                        Ver detalles
                      </Link>
                      <button className="flex items-center w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                        <Edit size={16} className="mr-2" />
                        Editar
                      </button>
                      <button 
                        onClick={() => handleDeleteStreak(streak.id)}
                        className="flex items-center w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-50"
                      >
                        <Trash2 size={16} className="mr-2" />
                        Eliminar
                      </button>
                    </div>
                  )}
                </div>
              </div>
              
              <p className="text-sm text-gray-600 mt-3 mb-4">{streak.description}</p>
              
              <div className="grid grid-cols-3 gap-4 mb-5">
                <div className="text-center">
                  <p className="text-xs text-gray-500">Duración</p>
                  <p className="text-lg font-semibold" style={{ color: streak.color }}>{streak.duration} días</p>
                </div>
                <div className="text-center">
                  <p className="text-xs text-gray-500">Recompensa</p>
                  <p className="text-lg font-semibold text-pink-600">{streak.reward} vits</p>
                </div>
                <div className="text-center">
                  <p className="text-xs text-gray-500">Estado</p>
                  <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                    streak.status === 'active' 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-gray-100 text-gray-800'
                  }`}>
                    {streak.status === 'active' ? 'Activa' : 'Inactiva'}
                  </span>
                </div>
              </div>
              
              <div className="border-t border-gray-100 pt-4">
                <div className="flex justify-between text-sm">
                  <div>
                    <span className="text-gray-500">Usuarios activos:</span>
                    <span className="ml-1 font-medium text-gray-800">{streak.usersActive}</span>
                  </div>
                  <div>
                    <span className="text-gray-500">Completadas:</span>
                    <span className="ml-1 font-medium text-gray-800">{streak.usersCompleted}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Streaks;