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
      toast.error('Error al cargar los detalles de la recompensa');
    } finally {
      setLoading(false);
    }
  };

  const getImageUrl = (filename: string) => {
    return `${import.meta.env.VITE_API_URL}/utils/get-image?filename=${filename}&folder=Rewards-assets`;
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
          <h2 className="text-2xl font-bold text-gray-800">Recompensa no encontrada</h2>
          <p className="text-gray-600 mt-2">La recompensa que buscas no existe o ha sido eliminada.</p>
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
          {product.icon ? (
            <div className="relative h-64 md:h-96">
              <img 
                src={getImageUrl(product.icon)} 
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
          ) : product.image_url ? (
            <div className="relative h-64 md:h-96">
              <img 
                src={product.image_url} 
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
          ) : (
            <div className="p-6 bg-gray-50 text-gray-500 text-center border-b">
              Esta recompensa no tiene un archivo asociado
            </div>
          )}
          
          <div className="p-6">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h1 className="text-2xl font-bold text-gray-800">{product.name}</h1>
                <span className={`mt-2 px-2 py-1 text-xs font-semibold rounded-full inline-block
                  ${product.type === 'Golden' ? 'bg-yellow-100 text-yellow-800' :
                    product.type === 'Silver' ? 'bg-gray-100 text-gray-800' :
                    'bg-orange-100 text-orange-800'}`}
                >
                  {product.type}
                </span>
              </div>
              <div className="flex items-center text-2xl font-bold text-pink-600">
                <CircleDollarSign size={24} className="mr-1" />
                {product.cost_in_vits}
              </div>
            </div>
            
            <p className="text-gray-600 mb-6">{product.description}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;