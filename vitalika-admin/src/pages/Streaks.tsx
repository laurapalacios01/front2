import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, Plus, MoreHorizontal, Edit, Trash2, Eye, Flame, CircleDollarSign } from 'lucide-react';
import { streakService, type Streak } from '../services/streaks';
import { toast } from 'react-hot-toast';

const STREAKS_PER_PAGE = 15;

const Streaks: React.FC = () => {
  const [streaks, setStreaks] = useState<Streak[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    fetchStreaks();
  }, []);

  useEffect(() => {
    // Reset to first page when search changes
    setCurrentPage(1);
  }, [searchTerm]);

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

  // Pagination calculations
  const totalPages = Math.ceil(filteredStreaks.length / STREAKS_PER_PAGE);
  const startIndex = (currentPage - 1) * STREAKS_PER_PAGE;
  const endIndex = startIndex + STREAKS_PER_PAGE;
  const currentStreaks = filteredStreaks.slice(startIndex, endIndex);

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
          <Link
            to="/streaks/new"
            className="px-4 py-2 bg-blue-600 text-white rounded-lg flex items-center space-x-2 hover:bg-blue-700 transition-colors"
          >
            <Plus size={18} />
            <span>Nueva Racha</span>
          </Link>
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
      </div>

      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Racha
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Duración
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Recompensa
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Acciones
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {currentStreaks.map((streak) => (
                <tr key={streak.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="h-10 w-10 rounded-full bg-orange-100 flex items-center justify-center text-orange-600">
                        <Flame size={20} />
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">{streak.name}</div>
                        <div className="text-sm text-gray-500">{streak.description}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {streak.duration_min} minutos
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center text-sm font-medium text-pink-600">
                      <CircleDollarSign size={16} className="mr-1" />
                      {streak.vits}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium relative">
                    <button 
                      className="text-gray-400 hover:text-gray-600" 
                      onClick={() => toggleDropdown(streak.id)}
                    >
                      <MoreHorizontal size={18} />
                    </button>
                    
                    {activeDropdown === streak.id && (
                      <div className="absolute right-6 mt-2 w-48 bg-white rounded-md shadow-lg z-10 border border-gray-100">
                        <Link
                          to={`/streaks/${streak.id}`}
                          className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                        >
                          <Eye size={16} className="mr-2" />
                          Ver detalles
                        </Link>
                        <Link
                          to={`/streaks/${streak.id}/edit`}
                          className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                        >
                          <Edit size={16} className="mr-2" />
                          Editar
                        </Link>
                        <button 
                          onClick={() => handleDeleteStreak(streak.id)}
                          className="flex items-center w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-50"
                        >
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
        
        <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 flex items-center justify-between">
          <div className="hidden sm:block">
            <p className="text-sm text-gray-700">
              Mostrando <span className="font-medium">{startIndex + 1}</span> a{' '}
              <span className="font-medium">
                {Math.min(endIndex, filteredStreaks.length)}
              </span>{' '}
              de <span className="font-medium">{filteredStreaks.length}</span> resultados
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <button 
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="px-3 py-1 border border-gray-300 rounded text-sm font-medium text-gray-700 bg-white disabled:bg-gray-100 disabled:text-gray-400"
            >
              Anterior
            </button>
            <button 
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="px-3 py-1 border border-gray-300 rounded text-sm font-medium text-gray-700 bg-white disabled:bg-gray-100 disabled:text-gray-400"
            >
              Siguiente
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Streaks;