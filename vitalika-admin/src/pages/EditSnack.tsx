// Rename EditActivity.tsx to EditSnack.tsx and update its contents
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { snackService, type Snack } from '../services/snacks';
import SnackForm from '../components/SnackForm';
import { toast } from 'react-hot-toast';

const EditSnack: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [snack, setSnack] = useState<Snack | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      fetchSnack(id);
    }
  }, [id]);

  const fetchSnack = async (snackId: string) => {
    try {
      const data = await snackService.getSnackById(snackId);
      setSnack(data);
    } catch (error) {
      console.error('Error fetching snack:', error);
      toast.error('Error al cargar el snack');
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
          <p className="text-gray-600 mt-2">El snack que intentas editar no existe o ha sido eliminado.</p>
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
        
        <h1 className="text-2xl font-bold text-gray-800 mb-2">Editar Snack</h1>
        <p className="text-gray-600 mb-6">Modifica los detalles del snack</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm">
        <div className="p-6">
          <SnackForm snack={snack} isEditing />
        </div>
      </div>
    </div>
  );
};

export default EditSnack;