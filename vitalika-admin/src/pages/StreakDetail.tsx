import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Flame, Clock, CircleDollarSign } from 'lucide-react';
import { streakService, type Streak } from '../services/streaks';
import { toast } from 'react-hot-toast';

const StreakDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [streak, setStreak] = useState<Streak | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      fetchStreakDetails(id);
    }
  }, [id]);

  const fetchStreakDetails = async (streakId: string) => {
    try {
      const data = await streakService.getStreakById(streakId);
      setStreak(data);
    } catch (error) {
      console.error('Error fetching streak details:', error);
      toast.error('Error al cargar los detalles de la racha');
    } finally {
      setLoading(false);
    }
  };

  const getImageUrl = (filename: string) => {
    return `${import.meta.env.VITE_API_URL}/utils/get-image?filename=${filename}&folder=Streaks-assets`;
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!streak) {
    return (
      <div className="p-6">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800">Racha no encontrada</h2>
          <p className="text-gray-600 mt-2">La racha que buscas no existe o ha sido eliminada.</p>
          <Link 
            to="/streaks" 
            className="inline-flex items-center space-x-2 text-blue-600 hover:text-blue-700 mt-4"
          >
            <ArrowLeft size={18} />
            <span>Volver a rachas</span>
          </Link>
        </div>
      </div>
    );
  }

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
        
        <div className="bg-white rounded-xl shadow-sm">
          {streak.icon ? (
            <div className="relative h-64 md:h-96">
              <img 
                src={getImageUrl(streak.icon)} 
                alt={streak.name}
                className="w-full h-full object-cover rounded-t-xl"
              />
            </div>
          ) : (
            <div className="p-6 bg-gray-50 text-gray-500 text-center border-b">
              Esta racha no tiene un archivo asociado
            </div>
          )}
          <div className="p-6">
            <div className="flex items-center space-x-4 mb-6">
              <div className="h-12 w-12 rounded-full bg-orange-100 flex items-center justify-center text-orange-600">
                <Flame size={24} />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-800">{streak.name}</h1>
                <p className="text-gray-600">{streak.description}</p>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-gray-50 p-4 rounded-lg">
                <div className="flex items-center space-x-2 mb-2">
                  <Clock size={18} className="text-blue-600" />
                  <h3 className="text-sm font-medium text-gray-500">Duración</h3>
                </div>
                <p className="text-lg font-semibold text-gray-800">
                  {streak.duration_min} días
                </p>
              </div>
              
              <div className="bg-gray-50 p-4 rounded-lg">
                <div className="flex items-center space-x-2 mb-2">
                  <CircleDollarSign size={18} className="text-pink-600" />
                  <h3 className="text-sm font-medium text-gray-500">Recompensa</h3>
                </div>
                <p className="text-lg font-semibold text-pink-600">
                  {streak.vits} vits
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StreakDetail;