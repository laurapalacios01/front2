import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { streakService, type Streak } from '../services/streaks';
import StreakForm from '../components/StreakForm';
import { toast } from 'react-hot-toast';

const EditStreak: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [streak, setStreak] = useState<Streak | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      fetchStreak(id);
    }
  }, [id]);

  const fetchStreak = async (streakId: string) => {
    try {
      const data = await streakService.getStreakById(streakId);
      setStreak(data);
    } catch (error) {
      console.error('Error fetching streak:', error);
      toast.error('Error al cargar la racha');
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

  if (!streak) {
    return (
      <div className="p-6">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800">Racha no encontrada</h2>
          <p className="text-gray-600 mt-2">La racha que intentas editar no existe o ha sido eliminada.</p>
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
        
        <h1 className="text-2xl font-bold text-gray-800 mb-2">Editar Racha</h1>
        <p className="text-gray-600 mb-6">Modifica los detalles de la racha</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm">
        <div className="p-6">
          <StreakForm streak={streak} isEditing />
        </div>
      </div>
    </div>
  );
};

export default EditStreak;