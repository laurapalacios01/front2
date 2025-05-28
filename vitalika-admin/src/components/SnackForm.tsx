import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { snackService, type Snack } from '../services/snacks';
import { toast } from 'react-hot-toast';

interface SnackFormProps {
  snack?: Snack;
  isEditing?: boolean;
}

const durationOptions = Array.from({ length: 30 }, (_, i) => i + 1);

const difficultyOptions = [
  { value: 'muy fácil', label: 'Muy fácil' },
  { value: 'fácil', label: 'Fácil' },
  { value: 'intermedio', label: 'Intermedio' }
];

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

const SnackForm: React.FC<SnackFormProps> = ({ snack, isEditing = false }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: snack?.name || '',
    description: snack?.description || '',
    duration_min: snack?.duration_min || 5,
    difficulty: snack?.difficulty || 'muy fácil',
    area: snack?.area || 'yoga'
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (isEditing && snack) {
        await snackService.updateSnack(snack.id, formData);
        toast.success('Snack actualizado exitosamente');
      } else {
        await snackService.createSnack(formData);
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