import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import StreakForm from '../components/StreakForm';

const CreateStreak: React.FC = () => {
  return (
    <div className="space-y-6">
      <div>
        <Link 
          to="/streaks" 
          className="inline-flex items-center space-x-2 text-blue-600 hover:text-blue-700 mb-6"
        >
          <ArrowLeft size={18} />
          <span>Volver a rachas</span>
        </Link>
        
        <h1 className="text-2xl font-bold text-gray-800 mb-2">Nueva Racha</h1>
        <p className="text-gray-600 mb-6">Crea una nueva racha para los usuarios</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm">
        <div className="p-6">
          <StreakForm />
        </div>
      </div>
    </div>
  );
};

export default CreateStreak;