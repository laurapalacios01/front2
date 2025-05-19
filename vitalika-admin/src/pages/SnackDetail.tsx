// Rename ActivityDetail.tsx to SnackDetail.tsx and update its contents
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Clock, Activity as ActivityIcon, Target } from 'lucide-react';
import { snackService, type Snack } from '../services/snacks';
import { toast } from 'react-hot-toast';

const SnackDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [snack, setSnack] = useState<Snack | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      fetchSnackDetails(id);
    }
  }, [id]);

  const fetchSnackDetails = async (snackId: string) => {
    try {
      const data = await snackService.getSnackById(snackId);
      setSnack(data);
    } catch (error) {
      console.error('Error fetching snack details:', error);
      toast.error('Error al cargar los detalles del snack');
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

  if (!snack) {
    return (
      <div className="p-6">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800">Snack no encontrado</h2>
          <p className="text-gray-600 mt-2">El snack que buscas no existe o ha sido eliminado.</p>
          <Link 
            to="/snacks" 
            className="inline-flex items-center space-x-2 text-blue-600 hover:text-blue-700 mt-4"
          >
            <ArrowLeft size={18} />
            <span>Volver a snacks</span>
          </Link>
        </div>
      </div>
    );
  }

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
        
        <div className="bg-white rounded-xl shadow-sm">
          <div className="p-6">
            <h1 className="text-2xl font-bold text-gray-800 mb-2">{snack.name}</h1>
            <p className="text-gray-600">{snack.description}</p>
            
            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-gray-50 p-4 rounded-lg">
                <div className="flex items-center space-x-2 mb-2">
                  <Clock size={18} className="text-blue-600" />
                  <h3 className="text-sm font-medium text-gray-500">Duración</h3>
                </div>
                <p className="text-lg font-semibold text-gray-800">{snack.duration_min} minutos</p>
              </div>
              
              <div className="bg-gray-50 p-4 rounded-lg">
                <div className="flex items-center space-x-2 mb-2">
                  <Target size={18} className="text-pink-600" />
                  <h3 className="text-sm font-medium text-gray-500">Dificultad</h3>
                </div>
                <p className="text-lg font-semibold text-gray-800">{snack.difficulty}</p>
              </div>
              
              <div className="bg-gray-50 p-4 rounded-lg">
                <div className="flex items-center space-x-2 mb-2">
                  <ActivityIcon size={18} className="text-green-600" />
                  <h3 className="text-sm font-medium text-gray-500">Área</h3>
                </div>
                <p className="text-lg font-semibold text-gray-800">{snack.area}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SnackDetail;