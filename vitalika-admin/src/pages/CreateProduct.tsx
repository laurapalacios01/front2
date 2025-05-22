import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import ProductForm from '../components/ProductForm';

const CreateProduct: React.FC = () => {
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
        
        <h1 className="text-2xl font-bold text-gray-800 mb-2">Nueva Recompensa</h1>
        <p className="text-gray-600 mb-6">Crea una nueva recompensa para la tienda</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm">
        <div className="p-6">
          <ProductForm />
        </div>
      </div>
    </div>
  );
};

export default CreateProduct;