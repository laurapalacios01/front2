import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { snackService, type Snack } from '../services/snacks';
import { toast } from 'react-hot-toast';
import { Upload, X, Clock, Target, Activity } from 'lucide-react';

interface SnackFormProps {
  snack?: Snack;
  isEditing?: boolean;
}

const areaOptions = [
  { value: 'yoga', label: 'Yoga' },
  { value: 'pilates', label: 'Pilates' },
  { value: 'movilidad', label: 'Movilidad' },
  { value: 'meditacion', label: 'Meditación' },
  { value: 'entrenamiento funcional y fuerza', label: 'Entrenamiento funcional y fuerza' },
  { value: 'imagineria', label: 'Imaginería' },
  { value: 'alimentacion saludable', label: 'Alimentación saludable' },
  { value: 'grounding', label: 'Grounding' },
  { value: 'baile', label: 'Baile' },
  { value: 'juego', label: 'Juego' }
];

const difficultyOptions = [
  { value: 'muy fácil', label: 'Muy fácil' },
  { value: 'fácil', label: 'Fácil' },
  { value: 'intermedio', label: 'Intermedio' }
];

const durationOptions = [
  { value: 0, label: 'No tiene' },
  ...Array.from({ length: 30 }, (_, i) => ({ value: i + 1, label: `${i + 1} minutos` }))
];

const SnackForm: React.FC<SnackFormProps> = ({ snack, isEditing = false }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: snack?.name || '',
    description: snack?.description || '',
    duration_min: snack?.duration_min || 5,
    difficulty: snack?.difficulty || 'muy fácil',
    area: snack?.area || 'yoga',
    folder: 'Snacks-assets'
  });
  const [loading, setLoading] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(
    snack?.icon ? `${import.meta.env.VITE_API_URL}/utils/get-image?filename=${snack.icon}&folder=Snacks-assets` : null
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

      if (isEditing && snack) {
        await snackService.updateSnack(snack.id, formDataToSend);
        toast.success('Snack actualizado exitosamente');
      } else {
        await snackService.createSnack(formDataToSend);
        toast.success('Snack creado exitosamente');
      }
      navigate('/snacks');
    } catch (error) {
      console.error('Error saving snack:', error);
      toast.error(isEditing ? 'Error al actualizar el snack' : 'Error al crear el snack');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Header Section */}
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-100">
          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            {isEditing ? 'Editar Snack' : 'Crear Nuevo Snack'}
          </h2>
          <p className="text-gray-600">
            Completa la información para {isEditing ? 'actualizar' : 'crear'} el snack
          </p>
        </div>

        {/* Basic Information */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-6 flex items-center">
            <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center mr-3">
              <Activity className="w-4 h-4 text-blue-600" />
            </div>
            Información Básica
          </h3>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="lg:col-span-2">
              <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                Nombre del Snack
              </label>
              <input
                type="text"
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-50 transition-all duration-200 bg-gray-50 focus:bg-white"
                placeholder="Ingresa el nombre del snack"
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
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-50 transition-all duration-200 bg-gray-50 focus:bg-white resize-none"
                placeholder="Describe el snack y sus beneficios"
                required
              />
            </div>

            <div>
              <label htmlFor="area" className="block text-sm font-semibold text-gray-700 mb-2">
                Área
              </label>
              <div className="relative">
                <select
                  id="area"
                  value={formData.area}
                  onChange={(e) => setFormData({ ...formData, area: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-50 transition-all duration-200 bg-gray-50 focus:bg-white appearance-none"
                  required
                >
                  {areaOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                  <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </div>

            <div>
              <label htmlFor="difficulty" className="block text-sm font-semibold text-gray-700 mb-2">
                Dificultad
              </label>
              <div className="relative">
                <select
                  id="difficulty"
                  value={formData.difficulty}
                  onChange={(e) => setFormData({ ...formData, difficulty: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-50 transition-all duration-200 bg-gray-50 focus:bg-white appearance-none"
                  required
                >
                  {difficultyOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                  <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </div>

            <div className="lg:col-span-2">
              <label htmlFor="duration" className="block text-sm font-semibold text-gray-700 mb-2 flex items-center">
                <Clock className="w-4 h-4 mr-2 text-blue-600" />
                Duración
              </label>
              <div className="relative">
                <select
                  id="duration"
                  value={formData.duration_min}
                  onChange={(e) => setFormData({ ...formData, duration_min: parseInt(e.target.value) })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-50 transition-all duration-200 bg-gray-50 focus:bg-white appearance-none"
                  required
                >
                  {durationOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                  <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Image Upload Section */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-6 flex items-center">
            <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center mr-3">
              <Upload className="w-4 h-4 text-green-600" />
            </div>
            Imagen del Snack
          </h3>
          
          <div className="border-2 border-dashed border-gray-200 rounded-2xl p-8 text-center hover:border-blue-300 transition-colors duration-200">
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
                <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mx-auto">
                  <Upload className="w-8 h-8 text-blue-500" />
                </div>
                <div>
                  <label
                    htmlFor="file"
                    className="cursor-pointer inline-flex items-center px-6 py-3 bg-blue-600 text-white font-medium rounded-xl hover:bg-blue-700 transition-colors duration-200 shadow-sm"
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
            onClick={() => navigate('/snacks')}
            className="px-8 py-3 border-2 border-gray-200 rounded-xl text-gray-700 font-medium hover:bg-gray-50 hover:border-gray-300 transition-all duration-200"
          >
            Cancelar
          </button>
          <button
            type="submit"
            disabled={loading}
            className={`px-8 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-medium rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all duration-200 shadow-lg hover:shadow-xl ${
              loading ? "opacity-50 cursor-not-allowed" : ""
            }`}
          >
            {loading ? (
              <div className="flex items-center">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                Guardando...
              </div>
            ) : (
              isEditing ? 'Actualizar Snack' : 'Crear Snack'
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default SnackForm;