import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, Filter, Plus, ChevronDown, MoreHorizontal, Edit, Trash2, Eye, Clock } from 'lucide-react';
import { snackService, type Snack } from '../services/snacks';
import { toast } from 'react-hot-toast';
import StarRating from '../components/StarRating';

const SNACKS_PER_PAGE = 15;

const areaOptions = [
  { value: 'all', label: 'Todas las áreas' },
  { value: 'yoga', label: 'Yoga' },
  { value: 'pilates', label: 'Pilates' },
  { value: 'movilidad', label: 'Movilidad' },
  { value: 'meditacion', label: 'Meditación' },
  { value: 'entrenamiento funcional y fuerza', label: 'Entrenamiento funcional y fuerza' },
  { value: 'imagineria', label: 'Imaginería' },
  { value: 'alimentacion saludable', label: 'Alimentación saludable' },
  { value: 'grounding', label: 'Grounding' },
  { value: 'baile', label: 'Baile' },
  { value: 'juego', label: 'Juego' }
];

const Snacks: React.FC = () => {
  const [snacks, setSnacks] = useState<Snack[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [areaFilter, setAreaFilter] = useState('all');
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    fetchSnacks();
  }, []);

  useEffect(() => {
    // Reset to first page when filter or search changes
    setCurrentPage(1);
  }, [searchTerm, areaFilter]);

  const fetchSnacks = async () => {
    try {
      const data = await snackService.getSnacks();
      setSnacks(data);
    } catch (error) {
      console.error('Error fetching snacks:', error);
      toast.error('Error al cargar los snacks');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteSnack = async (id: string) => {
    if (window.confirm('¿Estás seguro de que quieres eliminar este snack?')) {
      try {
        await snackService.deleteSnack(id);
        toast.success('Snack eliminado exitosamente');
        fetchSnacks();
      } catch (error) {
        console.error('Error deleting snack:', error);
        toast.error('Error al eliminar el snack');
      }
    }
  };

  const filteredSnacks = snacks.filter(snack => {
    const matchesSearch = snack.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesArea = areaFilter === 'all' || snack.area === areaFilter;
    return matchesSearch && matchesArea;
  });

  // Pagination calculations
  const totalPages = Math.ceil(filteredSnacks.length / SNACKS_PER_PAGE);
  const startIndex = (currentPage - 1) * SNACKS_PER_PAGE;
  const endIndex = startIndex + SNACKS_PER_PAGE;
  const currentSnacks = filteredSnacks.slice(startIndex, endIndex);

  const toggleDropdown = (snackId: string) => {
    if (activeDropdown === snackId) {
      setActiveDropdown(null);
    } else {
      setActiveDropdown(snackId);
    }
  };

  const getAreaColor = (area: string) => {
    switch (area) {
      case 'yoga':
        return 'bg-purple-100 text-purple-800';
      case 'pilates':
        return 'bg-blue-100 text-blue-800';
      case 'movilidad':
        return 'bg-green-100 text-green-800';
      case 'meditacion':
        return 'bg-indigo-100 text-indigo-800';
      case 'entrenamiento funcional y fuerza':
        return 'bg-orange-100 text-orange-800';
      case 'imagineria':
        return 'bg-pink-100 text-pink-800';
      case 'alimentacion saludable':
        return 'bg-emerald-100 text-emerald-800';
      case 'grounding':
        return 'bg-amber-100 text-amber-800';
      case 'baile':
        return 'bg-rose-100 text-rose-800';
      case 'juego':
        return 'bg-cyan-100 text-cyan-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const formatDuration = (duration: number) => {
    if (duration === 0) {
      return 'No tiene';
    }
    return `${duration} min`;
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
          <h1 className="text-2xl font-bold text-gray-800 mb-2">Snacks</h1>
          <p className="text-gray-600">Gestiona los snacks disponibles</p>
        </div>

        <div className="flex items-center space-x-3">
          <Link
            to="/snacks/new"
            className="px-4 py-2 bg-blue-600 text-white rounded-lg flex items-center space-x-2 hover:bg-blue-700 transition-colors"
          >
            <Plus size={18} />
            <span>Nuevo Snack</span>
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
            placeholder="Buscar snacks..."
            className="block w-full pl-10 pr-3 py-2 border border-gray-200 rounded-lg bg-white focus:ring focus:ring-blue-200 focus:border-blue-500 transition-colors"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="flex items-center space-x-3">
          <div className="relative">
            <button 
              className="px-4 py-2 bg-white text-gray-700 border border-gray-200 rounded-lg flex items-center space-x-2 hover:bg-gray-50 transition-colors"
            >
              <Filter size={18} />
              <span>{areaOptions.find(option => option.value === areaFilter)?.label}</span>
              <ChevronDown size={16} />
            </button>
            <select
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              value={areaFilter}
              onChange={(e) => setAreaFilter(e.target.value)}
            >
              {areaOptions.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Snack
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Área
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Duración
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Dificultad
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Valoración
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Acciones
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {currentSnacks.map((snack) => (
                <tr key={snack.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">{snack.name}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getAreaColor(snack.area)}`}>
                      {areaOptions.find(option => option.value === snack.area)?.label}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center text-sm text-gray-500">
                      <Clock size={16} className="mr-1" />
                      {formatDuration(snack.duration_min)}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                      snack.difficulty === 'muy fácil' ? 'bg-green-100 text-green-800' :
                      snack.difficulty === 'fácil' ? 'bg-blue-100 text-blue-800' :
                      snack.difficulty === 'intermedio' ? 'bg-orange-100 text-orange-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {snack.difficulty}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <StarRating 
                      rating={snack.avg_rating || 0} 
                      maxStars={3}
                      size={16} 
                      showValue={true}
                    />
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium relative">
                    <button 
                      className="text-gray-400 hover:text-gray-600" 
                      onClick={() => toggleDropdown(snack.id)}
                    >
                      <MoreHorizontal size={18} />
                    </button>
                    
                    {activeDropdown === snack.id && (
                      <div className="absolute right-6 mt-2 w-48 bg-white rounded-md shadow-lg z-10 border border-gray-100">
                        <Link
                          to={`/snacks/${snack.id}`}
                          className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                        >
                          <Eye size={16} className="mr-2" />
                          Ver detalles
                        </Link>
                        <Link
                          to={`/snacks/${snack.id}/edit`}
                          className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                        >
                          <Edit size={16} className="mr-2" />
                          Editar
                        </Link>
                        <button 
                          onClick={() => handleDeleteSnack(snack.id)}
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
                {Math.min(endIndex, filteredSnacks.length)}
              </span>{' '}
              de <span className="font-medium">{filteredSnacks.length}</span> resultados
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

export default Snacks;