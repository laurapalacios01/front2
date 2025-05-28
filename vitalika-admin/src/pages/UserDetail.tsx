import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Mail, MapPin, Calendar, Activity, Heart, Pill, Users, CircleDollarSign } from 'lucide-react';
import { userService, type User } from '../services/users';
import { toast } from 'react-hot-toast';

const UserDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      fetchUserDetails(id);
    }
  }, [id]);

  const fetchUserDetails = async (userId: string) => {
    try {
      const data = await userService.getUserById(userId);
      setUser(data);
    } catch (error) {
      console.error('Error fetching user details:', error);
      toast.error('Error al cargar los detalles del usuario');
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', {
      day: '2-digit',
      month: '2-digit',
      year: '2-digit'
    });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="p-6">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800">Usuario no encontrado</h2>
          <p className="text-gray-600 mt-2">El usuario que buscas no existe o ha sido eliminado.</p>
          <Link 
            to="/users" 
            className="inline-flex items-center space-x-2 text-blue-600 hover:text-blue-700 mt-4"
          >
            <ArrowLeft size={18} />
            <span>Volver a usuarios</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <Link 
          to="/users" 
          className="inline-flex items-center space-x-2 text-blue-600 hover:text-blue-700 mb-6"
        >
          <ArrowLeft size={18} />
          <span>Volver a usuarios</span>
        </Link>
        
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-center space-x-4">
            <div className="h-16 w-16 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 text-xl font-semibold">
              {user.name.charAt(0)}
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-800">{user.name}</h1>
              <div className="flex items-center text-pink-600 font-medium">
                <CircleDollarSign size={18} className="mr-1" />
                {user.vits} vits
              </div>
            </div>
          </div>
          
          <span className={`px-3 py-1 inline-flex text-sm leading-5 font-semibold rounded-full ${
            user.is_superuser 
              ? 'bg-purple-100 text-purple-800' 
              : 'bg-green-100 text-green-800'
          }`}>
            {user.is_superuser ? 'Admin' : 'Usuario Común'}
          </span>
        </div>
      </div>
      
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-100">
          <h2 className="text-lg font-semibold text-gray-800">Información Personal</h2>
        </div>
        <div className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex items-start space-x-3">
              <Mail size={18} className="text-gray-400 mt-0.5" />
              <div>
                <p className="text-sm text-gray-500">Correo electrónico</p>
                <p className="text-sm font-medium text-gray-800">{user.email}</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-3">
              <Calendar size={18} className="text-gray-400 mt-0.5" />
              <div>
                <p className="text-sm text-gray-500">Fecha de nacimiento</p>
                <p className="text-sm font-medium text-gray-800">{formatDate(user.birthdate)}</p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <MapPin size={18} className="text-gray-400 mt-0.5" />
              <div>
                <p className="text-sm text-gray-500">Ubicación</p>
                <p className="text-sm font-medium text-gray-800">
                  {user.city}, {user.country}
                  {user.comuna && ` (${user.comuna})`}
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <Users size={18} className="text-gray-400 mt-0.5" />
              <div>
                <p className="text-sm text-gray-500">Vive con</p>
                <p className="text-sm font-medium text-gray-800">{user.lives_with || '-'}</p>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-100 pt-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Información de Salud</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex items-start space-x-3">
                <Activity size={18} className="text-gray-400 mt-0.5" />
                <div>
                  <p className="text-sm text-gray-500">Actividad física</p>
                  <p className="text-sm font-medium text-gray-800">{user.physical_activity || '-'}</p>
                  <p className="text-xs text-gray-500 mt-1">Frecuencia: {user.activity_freq || '-'}</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <Heart size={18} className="text-gray-400 mt-0.5" />
                <div>
                  <p className="text-sm text-gray-500">Enfermedades</p>
                  <p className="text-sm font-medium text-gray-800">{user.disease || '-'}</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <Pill size={18} className="text-gray-400 mt-0.5" />
                <div>
                  <p className="text-sm text-gray-500">Medicamentos</p>
                  <p className="text-sm font-medium text-gray-800">{user.medications || '-'}</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <Activity size={18} className="text-gray-400 mt-0.5" />
                <div>
                  <p className="text-sm text-gray-500">Dolor físico</p>
                  <p className="text-sm font-medium text-gray-800">{user.physical_pain || '-'}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDetail;