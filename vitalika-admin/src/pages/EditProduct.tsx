import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { storeService, type Product } from '../services/store';
import ProductForm from '../components/ProductForm';
import { toast } from 'react-hot-toast';

const EditProduct: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      fetchProduct(id);
    }
  }, [id]);

  const fetchProduct = async (productId: string) => {
    try {
      const data = await storeService.getProductById(productId);
      setProduct(data);
    } catch (error) {
      console.error('Error fetching product:', error);
      toast.error('Error al cargar la recompensa');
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
          <h2 className="text-2xl font-bold text-gray-800">Recompensa no encontrada</h2>
          <p className="text-gray-600 mt-2">La recompensa que intentas editar no existe o ha sido eliminada.</p>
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
        
        <h1 className="text-2xl font-bold text-gray-800 mb-2">Editar Recompensa</h1>
        <p className="text-gray-600 mb-6">Modifica los detalles de la recompensa</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm">
        <div className="p-6">
          <ProductForm product={product} isEditing />
        </div>
      </div>
    </div>
  );
};

export default EditProduct;