import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { storeService, type Product } from '../services/store';
import { toast } from 'react-hot-toast';
import { Upload, X, ShoppingBag, CircleDollarSign, Star, FileVideo, FileAudio, Image } from 'lucide-react';
import api from '../services/api';

interface ProductFormProps {
  product?: Product;
  isEditing?: boolean;
}

interface S3UploadResponse {
  upload_data: {
    url: string;
    fields: Record<string, string>;
  };
  file_key: string;
}

const typeOptions = [
  { value: 'Golden', label: 'Golden', color: 'text-yellow-600', bg: 'bg-yellow-50' },
  { value: 'Silver', label: 'Silver', color: 'text-gray-600', bg: 'bg-gray-50' },
  { value: 'Bronze', label: 'Bronze', color: 'text-orange-600', bg: 'bg-orange-50' }
];

// Allowed MIME types for validation
const ALLOWED_MIME_TYPES = [
  // Images
  'image/jpeg',
  'image/jpg', 
  'image/png',
  'image/gif',
  'image/webp',
  'image/bmp',
  'image/tiff',
  // Video
  'video/mp4',
  // Audio
  'audio/mpeg',
  'audio/mp3'
];

const ProductForm: React.FC<ProductFormProps> = ({ product, isEditing = false }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: product?.name || '',
    type: product?.type || 'Golden',
    description: product?.description || '',
    cost_in_vits: product?.cost_in_vits || 0,
    icon_filename: product?.icon || '', // Store only the filename
    folder: 'rewards-assets'
  });
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [signedUrl, setSignedUrl] = useState<string | null>(null);
  const [fileType, setFileType] = useState<'image' | 'video' | 'audio' | null>(null);

  // Initialize preview URL and file type for existing product
  React.useEffect(() => {
    if (product?.icon && isEditing) {
      const category = getFileTypeCategoryFromFilename(product.icon);
      setFileType(category);
      
      // Fetch signed URL for existing file
      fetchSignedUrl(product.icon);
    }
  }, [product, isEditing]);

  // Fetch signed URL from backend
  const fetchSignedUrl = async (filename: string) => {
    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/utils/generate-s3-download-url?folder=rewards-assets&filename=${encodeURIComponent(filename)}`
      );
      
      if (!response.ok) {
        throw new Error(`Failed to fetch signed URL: ${response.status}`);
      }
      
      const data = await response.json();
      setSignedUrl(data.url);
      
      // For images, also set as preview URL
      const category = getFileTypeCategoryFromFilename(filename);
      if (category === 'image') {
        setPreviewUrl(data.url);
      }
    } catch (error) {
      console.error('Error fetching signed URL:', error);
      toast.error('Error al cargar el archivo');
    }
  };

  // Determine file type category from filename
  const getFileTypeCategoryFromFilename = (filename: string): 'image' | 'video' | 'audio' => {
    const lowerFilename = filename.toLowerCase();
    
    if (lowerFilename.endsWith('.jpg') || lowerFilename.endsWith('.jpeg') || 
        lowerFilename.endsWith('.png') || lowerFilename.endsWith('.gif') || 
        lowerFilename.endsWith('.webp') || lowerFilename.endsWith('.bmp') || 
        lowerFilename.endsWith('.tiff')) {
      return 'image';
    }
    
    if (lowerFilename.endsWith('.mp4')) {
      return 'video';
    }
    
    return 'audio';
  };

  // Validate file type
  const validateFileType = (file: File): boolean => {
    const mimeType = file.type.toLowerCase();
    
    // Check if the MIME type is in our allowed list
    const isValidMimeType = ALLOWED_MIME_TYPES.includes(mimeType);
    
    // Additional check for file extensions (for better cross-platform compatibility)
    const fileName = file.name.toLowerCase();
    const isValidExtension = 
      // Images
      fileName.endsWith('.jpg') || fileName.endsWith('.jpeg') || 
      fileName.endsWith('.png') || fileName.endsWith('.gif') || 
      fileName.endsWith('.webp') || fileName.endsWith('.bmp') || 
      fileName.endsWith('.tiff') ||
      // Video
      fileName.endsWith('.mp4') ||
      // Audio
      fileName.endsWith('.mp3');

    return isValidMimeType || isValidExtension;
  };

  // Determine file type category
  const getFileTypeCategory = (file: File): 'image' | 'video' | 'audio' => {
    const mimeType = file.type.toLowerCase();
    const fileName = file.name.toLowerCase();
    
    if (mimeType.startsWith('image/') || 
        fileName.endsWith('.jpg') || fileName.endsWith('.jpeg') || 
        fileName.endsWith('.png') || fileName.endsWith('.gif') || 
        fileName.endsWith('.webp') || fileName.endsWith('.bmp') || 
        fileName.endsWith('.tiff')) {
      return 'image';
    }
    
    if (mimeType.startsWith('video/') || fileName.endsWith('.mp4')) {
      return 'video';
    }
    
    return 'audio';
  };

  // Upload file to S3 using presigned POST URL
  const uploadToS3 = async (file: File): Promise<string> => {
    try {
      setUploading(true);
      
      // Get presigned POST URL from backend
      const response = await api.get<S3UploadResponse>(
        `/utils/generate-s3-upload-url`,
        {
          params: {
            filename: file.name,
            filetype: file.type,
            folder: 'rewards-assets'
          }
        }
      );
      
      const { upload_data, file_key } = response.data;
      
      // Create FormData for S3 upload
      const s3FormData = new FormData();
      
      // Append all fields from upload_data.fields
      Object.entries(upload_data.fields).forEach(([key, value]) => {
        s3FormData.append(key, value);
      });
      
      // Append the file last (S3 requirement)
      s3FormData.append('file', file);
      
      // Upload directly to S3
      const uploadResponse = await fetch(upload_data.url, {
        method: 'POST',
        body: s3FormData,
        mode: 'cors'
      });
      
      if (!uploadResponse.ok) {
        const errorText = await uploadResponse.text();
        console.error('S3 upload error response:', errorText);
        throw new Error(`S3 upload failed: ${uploadResponse.status} ${uploadResponse.statusText}`);
      }

      toast.success('Archivo subido exitosamente');
      
      // Extract just the filename from the file_key (remove folder path)
      const filename = file_key.split('/').pop() || file_key;
      return filename;
      
    } catch (error) {
      console.error('Error uploading to S3:', error);
      if (error instanceof Error) {
        toast.error(`Error al subir el archivo: ${error.message}`);
      } else {
        toast.error('Error al subir el archivo');
      }
      throw error;
    } finally {
      setUploading(false);
    }
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!validateFileType(file)) {
      toast.error('Tipo de archivo no válido. Solo se permiten imágenes (JPG, PNG, GIF, etc.), videos MP4 y audio MP3.');
      e.target.value = ''; // Clear the input
      return;
    }

    // Validate file size (optional - you can adjust the limit)
    const maxSize = 100 * 1024 * 1024; // 100MB
    if (file.size > maxSize) {
      toast.error('El archivo es demasiado grande. El tamaño máximo es 100MB.');
      e.target.value = '';
      return;
    }

    setSelectedFile(file);
    const category = getFileTypeCategory(file);
    setFileType(category);

    // Set preview only for images
    if (category === 'image') {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    } else {
      setPreviewUrl(null);
    }

    // Clear any existing signed URL since we have a new file
    setSignedUrl(null);

    // Upload to S3 immediately
    try {
      const filename = await uploadToS3(file);
      setFormData(prev => ({ ...prev, icon_filename: filename }));
    } catch (error) {
      // Reset file selection on upload error
      setSelectedFile(null);
      setFileType(null);
      setPreviewUrl(null);
      e.target.value = '';
    }
  };

  const removeFile = () => {
    setSelectedFile(null);
    setFileType(null);
    setPreviewUrl(null);
    setSignedUrl(null);
    setFormData(prev => ({ ...prev, icon_filename: '' }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const submitData = new FormData();
      Object.entries(formData).forEach(([key, value]) => {
        if (value !== null && value !== undefined && key !== 'folder') {
          submitData.append(key, value.toString());
        }
      });

      if (isEditing && product) {
        await storeService.updateProduct(product.id, submitData);
        toast.success('Recompensa actualizada exitosamente');
      } else {
        await storeService.createProduct(submitData);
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

  const getFileIcon = (type: 'image' | 'video' | 'audio' | null) => {
    switch (type) {
      case 'image':
        return <Image className="w-8 h-8 text-blue-500" />;
      case 'video':
        return <FileVideo className="w-8 h-8 text-purple-500" />;
      case 'audio':
        return <FileAudio className="w-8 h-8 text-green-500" />;
      default:
        return <Upload className="w-8 h-8 text-purple-500" />;
    }
  };

  const getFileTypeLabel = (type: 'image' | 'video' | 'audio' | null) => {
    switch (type) {
      case 'image':
        return 'Imagen';
      case 'video':
        return 'Video MP4';
      case 'audio':
        return 'Audio MP3';
      default:
        return 'Archivo';
    }
  };

  // Render file preview/player based on type
  const renderFilePreview = () => {
    const currentIconFilename = formData.icon_filename;
    if (!currentIconFilename) return null;

    const currentFileType = fileType || getFileTypeCategoryFromFilename(currentIconFilename);
    const fileName = currentIconFilename; // Now it's just the filename

    switch (currentFileType) {
      case 'image':
        return (
          <div className="relative inline-block">
            {(previewUrl || signedUrl) && (
              <img
                src={previewUrl || signedUrl || ''}
                alt="Preview"
                className="mx-auto h-48 w-48 object-cover rounded-2xl shadow-lg"
                onError={() => {
                  console.error('Error loading image preview');
                  toast.error('Error al cargar la imagen');
                }}
              />
            )}
            <button
              type="button"
              onClick={removeFile}
              className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-2 hover:bg-red-600 transition-colors duration-200 shadow-lg"
            >
              <X size={16} />
            </button>
          </div>
        );
      
      case 'video':
        return (
          <div className="relative inline-block">
            <div className="w-80 bg-gray-50 rounded-2xl border border-gray-200 overflow-hidden">
              <div className="w-full h-48 bg-gray-100 flex items-center justify-center">
                <div className="text-center">
                  <FileVideo className="w-16 h-16 text-purple-500 mx-auto mb-2" />
                  <p className="text-sm font-medium text-gray-800">{fileName}</p>
                  <p className="text-xs text-gray-500">Video MP4</p>
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={removeFile}
              className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-2 hover:bg-red-600 transition-colors duration-200 shadow-lg"
            >
              <X size={16} />
            </button>
          </div>
        );
      
      case 'audio':
        return (
          <div className="relative inline-block">
            <div className="w-80 bg-gray-50 rounded-2xl border border-gray-200 p-6">
              <div className="flex flex-col items-center space-y-4">
                <FileAudio className="w-16 h-16 text-green-500" />
                <div className="text-center">
                  <p className="text-sm font-medium text-gray-800">
                    {fileName}
                  </p>
                  <p className="text-xs text-gray-500">Audio MP3</p>
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={removeFile}
              className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-2 hover:bg-red-600 transition-colors duration-200 shadow-lg"
            >
              <X size={16} />
            </button>
          </div>
        );
      
      default:
        return null;
    }
  };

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

        {/* File Upload Section */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-6 flex items-center">
            <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center mr-3">
              <Upload className="w-4 h-4 text-green-600" />
            </div>
            Archivo de la Recompensa
          </h3>
          
          <div className="border-2 border-dashed border-gray-200 rounded-2xl p-8 text-center hover:border-purple-300 transition-colors duration-200">
            {formData.icon_filename ? (
              <div className="space-y-4">
                {renderFilePreview()}
                
                {uploading && (
                  <div className="flex items-center justify-center space-x-2 text-purple-600">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-purple-600"></div>
                    <span className="text-sm font-medium">Subiendo archivo...</span>
                  </div>
                )}
              </div>
            ) : (
              <div className="space-y-4">
                <div className="w-16 h-16 bg-purple-50 rounded-2xl flex items-center justify-center mx-auto">
                  <Upload className="w-8 h-8 text-purple-500" />
                </div>
                <div>
                  <label
                    htmlFor="file"
                    className={`cursor-pointer inline-flex items-center px-6 py-3 bg-purple-600 text-white font-medium rounded-xl hover:bg-purple-700 transition-colors duration-200 shadow-sm ${
                      uploading ? 'opacity-50 cursor-not-allowed' : ''
                    }`}
                  >
                    {uploading ? 'Subiendo...' : 'Seleccionar archivo'}
                    <input
                      id="file"
                      name="file"
                      type="file"
                      accept="image/*,video/mp4,audio/mpeg,audio/mp3,.mp4,.mp3"
                      className="sr-only"
                      onChange={handleFileChange}
                      disabled={uploading}
                    />
                  </label>
                  <p className="mt-2 text-sm text-gray-500">
                    o arrastra y suelta un archivo aquí
                  </p>
                </div>
                <div className="text-xs text-gray-400 space-y-1">
                  <p>Tipos permitidos:</p>
                  <p>• Imágenes: JPG, PNG, GIF, WebP, etc.</p>
                  <p>• Video: MP4</p>
                  <p>• Audio: MP3</p>
                  <p>Tamaño máximo: 100MB</p>
                </div>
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
            disabled={loading || uploading}
            className={`px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-medium rounded-xl hover:from-purple-700 hover:to-pink-700 transition-all duration-200 shadow-lg hover:shadow-xl ${
              loading || uploading ? "opacity-50 cursor-not-allowed" : ""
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