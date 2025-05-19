import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, CircleDollarSign } from 'lucide-react';
import { storeService, type Product } from '../services/store';
import { toast } from 'react-hot-toast';

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      fetchProductDetails(id);
    }
  }, [id]);

  const fetchProductDetails = async (productId: string) => {
    try {
      const data = await storeService.getProductById(productId);
      setProduct(data);
    } catch (error) {
      console.error('Error fetching product details:', error);
      toast.error('Error al cargar los detalles del producto');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="p-6">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800">Producto no encontrado</h2>
          <p className="text-gray-600 mt-2">El producto que buscas no existe o ha sido eliminado.</p>
          <Link 
            to="/store" 
            className="inline-flex items-center space-x-2 text-blue-600 hover:text-blue-700 mt-4"
          >
            <ArrowLeft size={18} />
            <span>Volver a la tienda</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <Link 
          to="/store" 
          className="inline-flex items-center space-x-2 text-blue-600 hover:text-blue-700 mb-6"
        >
          <ArrowLeft size={18} />
          <span>Volver a la tienda</span>
        </Link>
        
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="relative h-64 md:h-96">
            <img 
              src={product.image} 
              alt={product.title}
              className="w-full h-full object-cover"
            />
          </div>
          
          <div className="p-6">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h1 className="text-2xl font-bold text-gray-800">{product.title}</h1>
                <span className={`mt-2 px-2 py-1 text-xs font-semibold rounded-full inline-block
                  ${product.category === 'Recetas' ? 'bg-green-100 text-green-800' :
                    product.category === 'Descuentos' ? 'bg-blue-100 text-blue-800' :
                    product.category === 'Clases' ? 'bg-pink-100 text-pink-800' :
                    'bg-gray-100 text-gray-800'}`}
                >
                  {product.category}
                </span>
              </div>
              <div className="flex items-center text-2xl font-bold text-pink-600">
                <CircleDollarSign size={24} className="mr-1" />
                {product.price}
              </div>
            </div>
            
            <p className="text-gray-600 mb-6">{product.description}</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="text-sm font-medium text-gray-500 mb-1">Compras Totales</h3>
                <p className="text-lg font-semibold text-gray-800">{product.purchases}</p>
              </div>
              
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="text-sm font-medium text-gray-500 mb-1">Estado</h3>
                <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                  product.status === 'active' 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-gray-100 text-gray-800'
                }`}>
                  {product.status === 'active' ? 'Activo' : 'Inactivo'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;