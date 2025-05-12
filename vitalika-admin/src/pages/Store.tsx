import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Filter, Plus, Download, ChevronDown, MoreHorizontal, Edit, Trash2, Eye, CircleDollarSign } from 'lucide-react';

// Mock store products data
const mockProducts = [
  {
    id: '1',
    title: 'Recetas Vegetarianas',
    category: 'Recetas',
    description: '10 recetas vegetarianas fáciles y nutritivas',
    price: 100,
    purchases: 78,
    image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg',
    status: 'active'
  },
  {
    id: '2',
    title: 'Postres Saludables',
    category: 'Recetas',
    description: 'Dulces sin azúcar refinada y bajos en calorías',
    price: 80,
    purchases: 62,
    image: 'https://images.pexels.com/photos/1099680/pexels-photo-1099680.jpeg',
    status: 'active'
  },
  {
    id: '3',
    title: '20% en Suplementos',
    category: 'Descuentos',
    description: 'Descuento válido en tiendas naturistas asociadas',
    price: 200,
    purchases: 34,
    image: 'https://images.pexels.com/photos/3735149/pexels-photo-3735149.jpeg',
    status: 'active'
  },
  {
    id: '4',
    title: '30% en Spa',
    category: 'Descuentos',
    description: 'Descuento para masajes y tratamientos de spa',
    price: 300,
    purchases: 27,
    image: 'https://images.pexels.com/photos/3188/love-romantic-bath-candlelight.jpg',
    status: 'active'
  },
  {
    id: '5',
    title: 'Meditación Guiada',
    category: 'Clases',
    description: 'Sesión de 1 hora con experto en meditación',
    price: 150,
    purchases: 45,
    image: 'https://images.pexels.com/photos/3822622/pexels-photo-3822622.jpeg',
    status: 'active'
  },
  {
    id: '6',
    title: 'Donación Bienestar',
    category: 'Donaciones',
    description: 'Apoyo a programas para adultos mayores',
    price: 50,
    purchases: 103,
    image: 'https://images.pexels.com/photos/339620/pexels-photo-339620.jpeg',
    status: 'active'
  }
];

const Store: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('grid');

  const filteredProducts = mockProducts.filter(product => 
    product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const toggleDropdown = (productId: string) => {
    if (activeDropdown === productId) {
      setActiveDropdown(null);
    } else {
      setActiveDropdown(productId);
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Recetas':
        return 'bg-green-100 text-green-800';
      case 'Descuentos':
        return 'bg-blue-100 text-blue-800';
      case 'Clases':
        return 'bg-pink-100 text-pink-800';
      case 'Donaciones':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 mb-2">Tienda</h1>
          <p className="text-gray-600">Gestiona los productos disponibles en la tienda de vits</p>
        </div>

        <div className="flex items-center space-x-3">
          <button 
            className="px-4 py-2 bg-blue-600 text-white rounded-lg flex items-center space-x-2 hover:bg-blue-700 transition-colors"
          >
            <Plus size={18} />
            <span>Nuevo Producto</span>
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
            placeholder="Buscar productos..."
            className="block w-full pl-10 pr-3 py-2 border border-gray-200 rounded-lg bg-white focus:ring focus:ring-blue-200 focus:border-blue-500 transition-colors"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="flex items-center space-x-3">
          <div className="flex items-center rounded-lg border border-gray-200 overflow-hidden">
            <button 
              className={`px-3 py-2 ${viewMode === 'grid' ? 'bg-blue-50 text-blue-600' : 'bg-white text-gray-700'}`}
              onClick={() => setViewMode('grid')}
            >
              Grid
            </button>
            <button 
              className={`px-3 py-2 ${viewMode === 'list' ? 'bg-blue-50 text-blue-600' : 'bg-white text-gray-700'}`}
              onClick={() => setViewMode('list')}
            >
              Lista
            </button>
          </div>
          <button 
            className="px-4 py-2 bg-white text-gray-700 border border-gray-200 rounded-lg flex items-center space-x-2 hover:bg-gray-50 transition-colors"
          >
            <Filter size={18} />
            <span>Filtros</span>
            <ChevronDown size={16} />
          </button>
        </div>
      </div>

      {/* Products grid view */}
      {viewMode === 'grid' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <div key={product.id} className="bg-white rounded-lg shadow-sm overflow-hidden transition-all hover:shadow-md">
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={product.image} 
                  alt={product.title} 
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-2 right-2">
                  <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getCategoryColor(product.category)}`}>
                    {product.category}
                  </span>
                </div>
              </div>
              
              <div className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-lg font-semibold text-gray-800">{product.title}</h3>
                  <div className="flex items-center space-x-1 text-pink-600 font-semibold">
                    <CircleDollarSign size={16} />
                    <span>{product.price}</span>
                  </div>
                </div>
                
                <p className="text-sm text-gray-600 mb-4">{product.description}</p>
                
                <div className="flex items-center justify-between">
                  <div className="text-sm text-gray-500">
                    <span className="font-medium">{product.purchases}</span> compras
                  </div>
                  
                  <div className="relative">
                    <button 
                      className="text-gray-400 hover:text-gray-600 p-1" 
                      onClick={() => toggleDropdown(product.id)}
                    >
                      <MoreHorizontal size={18} />
                    </button>
                    
                    {activeDropdown === product.id && (
                      <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg z-10 border border-gray-100">
                        <Link
                          to={`/store/${product.id}`}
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
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Products list view */}
      {viewMode === 'list' && (
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Producto
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Categoría
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Precio
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Compras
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
                {filteredProducts.map((product) => (
                  <tr key={product.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="h-10 w-10 rounded-md flex-shrink-0 bg-gray-100 overflow-hidden">
                          <img 
                            src={product.image} 
                            alt={product.title}
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900">{product.title}</div>
                          <div className="text-sm text-gray-500">{product.description.substring(0, 50)}{product.description.length > 50 ? '...' : ''}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getCategoryColor(product.category)}`}>
                        {product.category}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center text-sm font-medium text-pink-600">
                        <CircleDollarSign size={16} className="mr-1" />
                        {product.price}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {product.purchases}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                        product.status === 'active' 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-gray-100 text-gray-800'
                      }`}>
                        {product.status === 'active' ? 'Activo' : 'Inactivo'}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium relative">
                      <button 
                        className="text-gray-400 hover:text-gray-600" 
                        onClick={() => toggleDropdown(product.id)}
                      >
                        <MoreHorizontal size={18} />
                      </button>
                      
                      {activeDropdown === product.id && (
                        <div className="absolute right-6 mt-2 w-48 bg-white rounded-md shadow-lg z-10 border border-gray-100">
                          <Link
                            to={`/store/${product.id}`}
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
      )}
    </div>
  );
};

export default Store;