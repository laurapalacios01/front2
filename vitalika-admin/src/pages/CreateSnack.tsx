// Rename CreateActivity.tsx to CreateSnack.tsx and update its contents
import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import SnackForm from '../components/SnackForm';

const CreateSnack: React.FC = () => {
  return (
    <div className="space-y-6">
      <div>
        <Link 
          to="/snacks" 
          className="inline-flex items-center space-x-2 text-blue-600 hover:text-blue-700 mb-6"
        >
          <ArrowLeft size={18} />
          <span>Volver a snacks</span>
        </Link>
        
        <h1 className="text-2xl font-bold text-gray-800 mb-2">Nuevo Snack</h1>
        <p className="text-gray-600 mb-6">Crea un nuevo snack para los usuarios</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm">
        <div className="p-6">
          <SnackForm />
        </div>
      </div>
    </div>
  );
};

export default CreateSnack;