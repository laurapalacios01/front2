import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { storeService, type Product } from '../services/store';
import { toast } from 'react-hot-toast';
import { Upload, X, ShoppingBag, CircleDollarSign, Star } from 'lucide-react';

interface ProductFormProps {
  product?: Product;
  isEditing?: boolean;
}

const typeOptions = [
  { value: 'Golden', label: 'Golden', color: 'text-yellow-600', bg: 'bg-yellow-50' },
  { value: 'Silver', label: 'Silver', color: 'text-gray-600', bg: 'bg-gray-50' },
  { value: 'Bronze', label: 'Bronze', color: 'text-orange-600', bg: 'bg-orange-50' }
];

const ProductForm: React.FC<ProductFormProps> = ({ product, isEditing = false }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: product?.name || '',
    type: product?.type || 'Golden',
    description: product?.description || '',
    cost_in_vits: product?.cost_in_vits || 0,
    folder: 'Rewards-assets'
  });
  const [loading, setLoading] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(
    product?.icon ? `${import.meta.env.VITE_API_URL}/utils/get-image?filename=${product.icon}&folder=Rewards-assets` : null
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

      if (isEditing && product) {
        await storeService.updateProduct(product.id, formDataToSend);
        toast.success('Recompensa actualizada exitosamente');
      } else {
        await storeService.createProduct(formDataToSend);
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

  const selectedTypeOption = typeOptions.find(option => option.value === formData.type);

  return (
    <div className="max-w-4xl mx-auto">
      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Header Section */}
        <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-6 border border-purple-100">
          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            {isEditing ? 'Editar Recompensa' : 'Crear Nueva Recompensa'}
          </h2>
          <p className="text-gray-600">
            Completa la información para {isEditing ? 'actualizar' : 'crear'} la recompensa
          </p>
        </div>

        {/* Basic Information */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-6 flex items-center">
            <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center mr-3">
              <ShoppingBag className="w-4 h-4 text-purple-600" />
            </div>
            Información Básica
          </h3>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="lg:col-span-2">
              <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                Nombre de la Recompensa
              </label>
              <input
                type="text"
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-purple-500 focus:ring-4 focus:ring-purple-50 transition-all duration-200 bg-gray-50 focus:bg-white"
                placeholder="Ingresa el nombre de la recompensa"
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
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-purple-500 focus:ring-4 focus:ring-purple-50 transition-all duration-200 bg-gray-50 focus:bg-white resize-none"
                placeholder="Describe la recompensa y sus beneficios"
                required
              />
            </div>

            <div>
              <label htmlFor="type" className="block text-sm font-semibold text-gray-700 mb-2 flex items-center">
                <Star className="w-4 h-4 mr-2 text-purple-600" />
                Tipo de Recompensa
              </label>
              <div className="relative">
                <select
                  id="type"
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-purple-500 focus:ring-4 focus:ring-purple-50 transition-all duration-200 bg-gray-50 focus:bg-white appearance-none"
                  required
                >
                  {typeOptions.map((option) => (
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
              {selectedTypeOption && (
                <div className={`mt-2 inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${selectedTypeOption.bg} ${selectedTypeOption.color}`}>
                  <Star className="w-3 h-3 mr-1" />
                  {selectedTypeOption.label}
                </div>
              )}
            </div>

            <div>
              <label htmlFor="cost" className="block text-sm font-semibold text-gray-700 mb-2 flex items-center">
                <CircleDollarSign className="w-4 h-4 mr-2 text-pink-600" />
                Costo (vits)
              </label>
              <input
                type="number"
                id="cost"
                value={formData.cost_in_vits}
                onChange={(e) => setFormData({ ...formData, cost_in_vits: parseInt(e.target.value) })}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-purple-500 focus:ring-4 focus:ring-purple-50 transition-all duration-200 bg-gray-50 focus:bg-white"
                placeholder="Cantidad de vits"
                min="0"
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
            Imagen de la Recompensa
          </h3>
          
          <div className="border-2 border-dashed border-gray-200 rounded-2xl p-8 text-center hover:border-purple-300 transition-colors duration-200">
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
                <div className="w-16 h-16 bg-purple-50 rounded-2xl flex items-center justify-center mx-auto">
                  <Upload className="w-8 h-8 text-purple-500" />
                </div>
                <div>
                  <label
                    htmlFor="file"
                    className="cursor-pointer inline-flex items-center px-6 py-3 bg-purple-600 text-white font-medium rounded-xl hover:bg-purple-700 transition-colors duration-200 shadow-sm"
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
            onClick={() => navigate('/store')}
            className="px-8 py-3 border-2 border-gray-200 rounded-xl text-gray-700 font-medium hover:bg-gray-50 hover:border-gray-300 transition-all duration-200"
          >
            Cancelar
          </button>
          <button
            type="submit"
            disabled={loading}
            className={`px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-medium rounded-xl hover:from-purple-700 hover:to-pink-700 transition-all duration-200 shadow-lg hover:shadow-xl ${
              loading ? "opacity-50 cursor-not-allowed" : ""
            }`}
          >
            {loading ? (
              <div className="flex items-center">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                Guardando...
              </div>
            ) : (
              isEditing ? 'Actualizar Recompensa' : 'Crear Recompensa'
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ProductForm;