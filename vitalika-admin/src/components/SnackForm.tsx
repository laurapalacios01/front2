import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { snackService, type Snack } from '../services/snacks';
import { toast } from 'react-hot-toast';
import { Upload, X } from 'lucide-react';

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

const durationOptions = Array.from({ length: 30 }, (_, i) => i + 1);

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
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-gray-700">
          Nombre
        </label>
        <input
          type="text"
          id="name"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
          required
        />
      </div>

      <div>
        <label htmlFor="description" className="block text-sm font-medium text-gray-700">
          Descripción
        </label>
        <textarea
          id="description"
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          rows={3}
          className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
          required
        />
      </div>

      <div>
        <label htmlFor="duration" className="block text-sm font-medium text-gray-700">
          Duración (minutos)
        </label>
        <select
          id="duration"
          value={formData.duration_min}
          onChange={(e) => setFormData({ ...formData, duration_min: parseInt(e.target.value) })}
          className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
          required
        >
          {durationOptions.map((duration) => (
            <option key={duration} value={duration}>
              {duration} minutos
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="difficulty" className="block text-sm font-medium text-gray-700">
          Dificultad
        </label>
        <select
          id="difficulty"
          value={formData.difficulty}
          onChange={(e) => setFormData({ ...formData, difficulty: e.target.value })}
          className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
          required
        >
          {difficultyOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="area" className="block text-sm font-medium text-gray-700">
          Área
        </label>
        <select
          id="area"
          value={formData.area}
          onChange={(e) => setFormData({ ...formData, area: e.target.value })}
          className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
          required
        >
          {areaOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Imagen (opcional)
        </label>
        <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md">
          <div className="space-y-1 text-center">
            {previewUrl ? (
              <div className="relative">
                <img
                  src={previewUrl}
                  alt="Preview"
                  className="mx-auto h-32 w-32 object-cover rounded-lg"
                />
                <button
                  type="button"
                  onClick={removeImage}
                  className="absolute top-0 right-0 -mt-2 -mr-2 bg-red-100 text-red-600 rounded-full p-1 hover:bg-red-200"
                >
                  <X size={16} />
                </button>
              </div>
            ) : (
              <>
                <Upload className="mx-auto h-12 w-12 text-gray-400" />
                <div className="flex text-sm text-gray-600">
                  <label
                    htmlFor="file"
                    className="relative cursor-pointer bg-white rounded-md font-medium text-blue-600 hover:text-blue-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-blue-500"
                  >
                    <span>Sube una imagen</span>
                    <input
                      id="file"
                      name="file"
                      type="file"
                      accept="image/*"
                      className="sr-only"
                      onChange={handleFileChange}
                    />
                  </label>
                  <p className="pl-1">o arrastra y suelta</p>
                </div>
                <p className="text-xs text-gray-500">PNG, JPG, GIF hasta 10MB</p>
              </>
            )}
          </div>
        </div>
      </div>

      <div className="flex justify-end space-x-3">
        <button
          type="button"
          onClick={() => navigate('/snacks')}
          className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
        >
          Cancelar
        </button>
        <button
          type="submit"
          disabled={loading}
          className={`px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 ${
            loading ? 'opacity-50 cursor-not-allowed' : ''
          }`}
        >
          {loading ? 'Guardando...' : isEditing ? 'Actualizar' : 'Crear'}
        </button>
      </div>
    </form>
  );
};

export default SnackForm;