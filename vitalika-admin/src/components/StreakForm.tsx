import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { streakService, type Streak } from '../services/streaks';
import { toast } from 'react-hot-toast';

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
    duration_min: streak?.duration_min || 1
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (isEditing && streak) {
        await streakService.updateStreak(streak.id, formData);
        toast.success('Racha actualizada exitosamente');
      } else {
        await streakService.createStreak(formData);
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
        <label htmlFor="vits" className="block text-sm font-medium text-gray-700">
          Vits (recompensa)
        </label>
        <input
          type="number"
          id="vits"
          value={formData.vits}
          onChange={(e) => setFormData({ ...formData, vits: parseInt(e.target.value) })}
          className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
          min="1"
          required
        />
      </div>

      <div>
        <label htmlFor="duration" className="block text-sm font-medium text-gray-700">
          Duración (minutos)
        </label>
        <input
          type="number"
          id="duration"
          value={formData.duration_min}
          onChange={(e) => setFormData({ ...formData, duration_min: parseInt(e.target.value) })}
          className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
          min="1"
          required
        />
      </div>

      <div className="flex justify-end space-x-3">
        <button
          type="button"
          onClick={() => navigate('/streaks')}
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

export default StreakForm;