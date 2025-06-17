import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { streakService, type Streak } from '../services/streaks';
import { toast } from 'react-hot-toast';
import { Upload, X, Flame, Calendar, CircleDollarSign } from 'lucide-react';

interface StreakFormProps {
  streak?: Streak;
  isEditing?: boolean;
}

const StreakForm: React.FC<StreakFormProps> = ({ streak, isEditing = false }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: streak?.name || '',
    description: streak?.description || '',
    vits: streak?.vits || 10,
    duration_min: streak?.duration_min || 1,
    folder: 'Streaks-assets'
  });
  const [loading, setLoading] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(
    streak?.icon ? `${import.meta.env.VITE_API_URL}/utils/get-image?filename=${streak.icon}&folder=Streaks-assets` : null
  );

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const removeImage = () => {
    setSelectedFile(null);
    setPreviewUrl(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const formDataToSend = new FormData();
      Object.entries(formData).forEach(([key, value]) => {
        if (value !== null) {
          formDataToSend.append(key, value.toString());
        }
      });

      if (selectedFile) {
        formDataToSend.append('file', selectedFile);
      }

      if (isEditing && streak) {
        await streakService.updateStreak(streak.id, formDataToSend);
        toast.success('Racha actualizada exitosamente');
      } else {
        await streakService.createStreak(formDataToSend);
        toast.success('Racha creada exitosamente');
      }
      navigate('/streaks');
    } catch (error) {
      console.error('Error saving streak:', error);
      toast.error(isEditing ? 'Error al actualizar la racha' : 'Error al crear la racha');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Header Section */}
        <div className="bg-gradient-to-r from-orange-50 to-red-50 rounded-2xl p-6 border border-orange-100">
          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            {isEditing ? 'Editar Racha' : 'Crear Nueva Racha'}
          </h2>
          <p className="text-gray-600">
            Completa la información para {isEditing ? 'actualizar' : 'crear'} la racha
          </p>
        </div>

        {/* Basic Information */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-6 flex items-center">
            <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center mr-3">
              <Flame className="w-4 h-4 text-orange-600" />
            </div>
            Información Básica
          </h3>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="lg:col-span-2">
              <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                Nombre de la Racha
              </label>
              <input
                type="text"
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-orange-500 focus:ring-4 focus:ring-orange-50 transition-all duration-200 bg-gray-50 focus:bg-white"
                placeholder="Ingresa el nombre de la racha"
                required
              />
            </div>

            <div className="lg:col-span-2">
              <label htmlFor="description" className="block text-sm font-semibold text-gray-700 mb-2">
                Descripción
              </label>
              <textarea
                id="description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={4}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-orange-500 focus:ring-4 focus:ring-orange-50 transition-all duration-200 bg-gray-50 focus:bg-white resize-none"
                placeholder="Describe el objetivo y beneficios de la racha"
                required
              />
            </div>

            <div>
              <label htmlFor="duration" className="block text-sm font-semibold text-gray-700 mb-2 flex items-center">
                <Calendar className="w-4 h-4 mr-2 text-orange-600" />
                Duración (días)
              </label>
              <input
                type="number"
                id="duration"
                value={formData.duration_min}
                onChange={(e) => setFormData({ ...formData, duration_min: parseInt(e.target.value) })}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-orange-500 focus:ring-4 focus:ring-orange-50 transition-all duration-200 bg-gray-50 focus:bg-white"
                placeholder="Número de días"
                min="1"
                required
              />
            </div>

            <div>
              <label htmlFor="vits" className="block text-sm font-semibold text-gray-700 mb-2 flex items-center">
                <CircleDollarSign className="w-4 h-4 mr-2 text-pink-600" />
                Recompensa (vits)
              </label>
              <input
                type="number"
                id="vits"
                value={formData.vits}
                onChange={(e) => setFormData({ ...formData, vits: parseInt(e.target.value) })}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-orange-500 focus:ring-4 focus:ring-orange-50 transition-all duration-200 bg-gray-50 focus:bg-white"
                placeholder="Cantidad de vits"
                min="1"
                required
              />
            </div>
          </div>
        </div>

        {/* Image Upload Section */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-6 flex items-center">
            <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center mr-3">
              <Upload className="w-4 h-4 text-green-600" />
            </div>
            Imagen de la Racha
          </h3>
          
          <div className="border-2 border-dashed border-gray-200 rounded-2xl p-8 text-center hover:border-orange-300 transition-colors duration-200">
            {previewUrl ? (
              <div className="relative inline-block">
                <img
                  src={previewUrl}
                  alt="Preview"
                  className="mx-auto h-48 w-48 object-cover rounded-2xl shadow-lg"
                />
                <button
                  type="button"
                  onClick={removeImage}
                  className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-2 hover:bg-red-600 transition-colors duration-200 shadow-lg"
                >
                  <X size={16} />
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="w-16 h-16 bg-orange-50 rounded-2xl flex items-center justify-center mx-auto">
                  <Upload className="w-8 h-8 text-orange-500" />
                </div>
                <div>
                  <label
                    htmlFor="file"
                    className="cursor-pointer inline-flex items-center px-6 py-3 bg-orange-600 text-white font-medium rounded-xl hover:bg-orange-700 transition-colors duration-200 shadow-sm"
                  >
                    Seleccionar imagen
                    <input
                      id="file"
                      name="file"
                      type="file"
                      accept="image/*"
                      className="sr-only"
                      onChange={handleFileChange}
                    />
                  </label>
                  <p className="mt-2 text-sm text-gray-500">
                    o arrastra y suelta una imagen aquí
                  </p>
                </div>
                <p className="text-xs text-gray-400">PNG, JPG, GIF hasta 10MB</p>
              </div>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-end space-x-4 pt-6">
          <button
            type="button"
            onClick={() => navigate('/streaks')}
            className="px-8 py-3 border-2 border-gray-200 rounded-xl text-gray-700 font-medium hover:bg-gray-50 hover:border-gray-300 transition-all duration-200"
          >
            Cancelar
          </button>
          <button
            type="submit"
            disabled={loading}
            className={`px-8 py-3 bg-gradient-to-r from-orange-600 to-red-600 text-white font-medium rounded-xl hover:from-orange-700 hover:to-red-700 transition-all duration-200 shadow-lg hover:shadow-xl ${
              loading ? "opacity-50 cursor-not-allowed" : ""
            }`}
          >
            {loading ? (
              <div className="flex items-center">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                Guardando...
              </div>
            ) : (
              isEditing ? 'Actualizar Racha' : 'Crear Racha'
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default StreakForm;