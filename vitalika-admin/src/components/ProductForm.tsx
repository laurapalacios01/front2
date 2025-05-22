import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { storeService, type Product } from '../services/store';
import { toast } from 'react-hot-toast';

interface ProductFormProps {
  product?: Product;
  isEditing?: boolean;
}

const typeOptions = [
  { value: 'Golden', label: 'Golden' },
  { value: 'Silver', label: 'Silver' },
  { value: 'Bronze', label: 'Bronze' }
];

const ProductForm: React.FC<ProductFormProps> = ({ product, isEditing = false }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: product?.name || '',
    type: product?.type || 'Golden',
    description: product?.description || '',
    cost_in_vits: product?.cost_in_vits || 0,
    image_url: product?.image_url || ''
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (isEditing && product) {
        await storeService.updateProduct(product.id, formData);
        toast.success('Recompensa actualizada exitosamente');
      } else {
        await storeService.createProduct(formData);
        toast.success('Recompensa creada exitosamente');
      }
      navigate('/store');
    } catch (error) {
      console.error('Error saving product:', error);
      toast.error(isEditing ? 'Error al actualizar la recompensa' : 'Error al crear la recompensa');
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
        <label htmlFor="type" className="block text-sm font-medium text-gray-700">
          Tipo
        </label>
        <select
          id="type"
          value={formData.type}
          onChange={(e) => setFormData({ ...formData, type: e.target.value })}
          className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
          required
        >
          {typeOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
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
        <label htmlFor="cost" className="block text-sm font-medium text-gray-700">
          Costo (vits)
        </label>
        <input
          type="number"
          id="cost"
          value={formData.cost_in_vits}
          onChange={(e) => setFormData({ ...formData, cost_in_vits: parseInt(e.target.value) })}
          className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
          min="0"
          required
        />
      </div>

      <div>
        <label htmlFor="image_url" className="block text-sm font-medium text-gray-700">
          URL de la imagen
        </label>
        <input
          type="url"
          id="image_url"
          value={formData.image_url}
          onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
          className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
          placeholder="https://ejemplo.com/imagen.jpg"
        />
      </div>

      <div className="flex justify-end space-x-3">
        <button
          type="button"
          onClick={() => navigate('/store')}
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

export default ProductForm;