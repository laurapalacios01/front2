import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, CircleDollarSign, Star, ShoppingBag, Edit, Trash2, FileVideo, FileAudio, Image } from 'lucide-react';
import { storeService, type Product } from '../services/store';
import { toast } from 'react-hot-toast';

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [signedUrl, setSignedUrl] = useState<string | null>(null);
  const [fileType, setFileType] = useState<'image' | 'video' | 'audio' | null>(null);

  useEffect(() => {
    if (id) {
      fetchProductDetails(id);
    }
  }, [id]);

  // Fetch signed URL when product data is loaded
  useEffect(() => {
    if (product?.icon) {
      const category = getFileTypeCategoryFromFilename(product.icon);
      setFileType(category);
      fetchSignedUrl(product.icon);
    }
  }, [product?.icon]);

  const fetchProductDetails = async (productId: string) => {
    try {
      const data = await storeService.getProductById(productId);
      setProduct(data);
    } catch (error) {
      console.error('Error fetching product details:', error);
      toast.error('Error al cargar los detalles de la recompensa');
    } finally {
      setLoading(false);
    }
  };

  // Fetch pre-signed URL from backend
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
    } catch (error) {
      console.error('Error fetching signed URL:', error);
      toast.error('Error al cargar el archivo');
      setSignedUrl(null);
    }
  };

  const handleDeleteProduct = async () => {
    if (!product) return;
    
    if (window.confirm('¿Estás seguro de que quieres eliminar esta recompensa?')) {
      try {
        await storeService.deleteProduct(product.id);
        toast.success('Recompensa eliminada exitosamente');
        // Navigate back to store list
        window.history.back();
      } catch (error) {
        console.error('Error deleting product:', error);
        toast.error('Error al eliminar la recompensa');
      }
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

  const getTypeConfig = (type: string) => {
    switch (type) {
      case 'Golden':
        return {
          color: 'text-yellow-800',
          bg: 'bg-yellow-100',
          border: 'border-yellow-200',
          gradient: 'from-yellow-50 to-yellow-100',
          icon: '🥇'
        };
      case 'Silver':
        return {
          color: 'text-gray-800',
          bg: 'bg-gray-100',
          border: 'border-gray-200',
          gradient: 'from-gray-50 to-gray-100',
          icon: '🥈'
        };
      case 'Bronze':
        return {
          color: 'text-orange-800',
          bg: 'bg-orange-100',
          border: 'border-orange-200',
          gradient: 'from-orange-50 to-orange-100',
          icon: '🥉'
        };
      default:
        return {
          color: 'text-blue-800',
          bg: 'bg-blue-100',
          border: 'border-blue-200',
          gradient: 'from-blue-50 to-blue-100',
          icon: '🏆'
        };
    }
  };

  // Render file preview/player based on type
  const renderFilePreview = () => {
    if (!product?.icon) {
      return (
        <div className="flex flex-col items-center justify-center text-center space-y-4">
          <div className="w-32 h-32 bg-purple-200 rounded-3xl flex items-center justify-center">
            <ShoppingBag className="w-16 h-16 text-purple-600" />
          </div>
          <p className="text-purple-600 font-medium">Sin archivo disponible</p>
        </div>
      );
    }

    const fileName = product.icon;

    // Show loading state while fetching signed URL
    if (!signedUrl) {
      return (
        <div className="flex flex-col items-center justify-center text-center space-y-4">
          <div className="w-32 h-32 bg-purple-100 rounded-3xl flex items-center justify-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600"></div>
          </div>
          <p className="text-purple-600 font-medium">Cargando archivo...</p>
        </div>
      );
    }

    switch (fileType) {
      case 'image':
        return (
          <div className="relative w-full h-full max-w-md max-h-md">
            <img 
              src={signedUrl} 
              alt={product.name}
              className="w-full h-full object-cover rounded-2xl shadow-2xl"
              onError={() => {
                console.error('Error loading image:', signedUrl);
                toast.error('Error al cargar la imagen');
              }}
            />
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-black/10 to-transparent"></div>
          </div>
        );
      
      case 'video':
        return (
          <div className="w-full max-w-md">
            <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
              <video
                src={signedUrl}
                controls
                className="w-full h-64 object-cover"
                preload="metadata"
                onError={() => {
                  console.error('Error loading video:', signedUrl);
                  toast.error('Error al cargar el video');
                }}
              >
                Tu navegador no soporta el elemento de video.
              </video>
              <div className="p-4">
                <div className="flex items-center space-x-2">
                  <FileVideo className="w-5 h-5 text-purple-500" />
                  <p className="text-sm font-medium text-gray-800">{fileName}</p>
                </div>
                <p className="text-xs text-gray-500 mt-1">Video MP4</p>
              </div>
            </div>
          </div>
        );
      
      case 'audio':
        return (
          <div className="w-full max-w-md">
            <div className="bg-white rounded-2xl shadow-2xl p-8">
              <div className="flex flex-col items-center space-y-4">
                <div className="w-24 h-24 bg-green-100 rounded-2xl flex items-center justify-center">
                  <FileAudio className="w-12 h-12 text-green-500" />
                </div>
                <div className="text-center">
                  <p className="text-sm font-medium text-gray-800">{fileName}</p>
                  <p className="text-xs text-gray-500">Audio MP3</p>
                </div>
                <audio
                  src={signedUrl}
                  controls
                  className="w-full"
                  preload="metadata"
                  onError={() => {
                    console.error('Error loading audio:', signedUrl);
                    toast.error('Error al cargar el audio');
                  }}
                >
                  Tu navegador no soporta el elemento de audio.
                </audio>
              </div>
            </div>
          </div>
        );
      
      default:
        return (
          <div className="flex flex-col items-center justify-center text-center space-y-4">
            <div className="w-32 h-32 bg-purple-200 rounded-3xl flex items-center justify-center">
              <ShoppingBag className="w-16 h-16 text-purple-600" />
            </div>
            <p className="text-purple-600 font-medium">Archivo no compatible</p>
          </div>
        );
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <div className="text-center bg-white rounded-2xl shadow-sm p-12">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <ShoppingBag className="w-8 h-8 text-gray-400" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Recompensa no encontrada</h2>
          <p className="text-gray-600 mb-6">La recompensa que buscas no existe o ha sido eliminada.</p>
          <Link 
            to="/store" 
            className="inline-flex items-center space-x-2 px-6 py-3 bg-purple-600 text-white rounded-xl hover:bg-purple-700 transition-colors duration-200 shadow-lg hover:shadow-xl"
          >
            <ArrowLeft size={18} />
            <span>Volver a la tienda</span>
          </Link>
        </div>
      </div>
    );
  }

  const typeConfig = getTypeConfig(product.type);

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* Header with navigation and actions */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <Link 
          to="/store" 
          className="inline-flex items-center space-x-2 text-purple-600 hover:text-purple-700 font-medium transition-colors duration-200"
        >
          <ArrowLeft size={20} />
          <span>Volver a la tienda</span>
        </Link>
        
        <div className="flex items-center space-x-3">
          <Link
            to={`/store/${product.id}/edit`}
            className="inline-flex items-center space-x-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors duration-200 shadow-sm"
          >
            <Edit size={16} />
            <span>Editar</span>
          </Link>
          <button
            onClick={handleDeleteProduct}
            className="inline-flex items-center space-x-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors duration-200 shadow-sm"
          >
            <Trash2 size={16} />
            <span>Eliminar</span>
          </button>
        </div>
      </div>

      {/* Main content card */}
      <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
        <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[600px]">
          {/* Left side - File Preview */}
          <div className="relative bg-gradient-to-br from-purple-50 to-pink-100 flex items-center justify-center p-8">
            {renderFilePreview()}
          </div>

          {/* Right side - Details */}
          <div className="p-8 lg:p-12 flex flex-col justify-center space-y-8">
            {/* Title and type */}
            <div className="space-y-4">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-lg">
                  <ShoppingBag className="w-6 h-6 text-white" />
                </div>
                <span className={`inline-flex items-center px-4 py-2 rounded-xl text-sm font-bold border-2 ${typeConfig.bg} ${typeConfig.color} ${typeConfig.border}`}>
                  <span className="mr-2 text-base">{typeConfig.icon}</span>
                  {product.type}
                </span>
              </div>
              <h1 className="text-4xl font-bold text-gray-900 leading-tight">{product.name}</h1>
              <p className="text-lg text-gray-600 leading-relaxed">{product.description}</p>
            </div>

            {/* Price section */}
            <div className="bg-gradient-to-br from-pink-50 to-pink-100 rounded-2xl p-6 border border-pink-200">
              <div className="flex items-center space-x-3 mb-3">
                <div className="w-10 h-10 bg-pink-600 rounded-xl flex items-center justify-center">
                  <CircleDollarSign className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-sm font-semibold text-pink-900 uppercase tracking-wide">Precio</h3>
              </div>
              <div className="flex items-center space-x-3">
                <p className="text-3xl font-bold text-pink-900">{product.cost_in_vits}</p>
                <span className="px-4 py-2 bg-pink-200 text-pink-800 text-lg font-bold rounded-xl border border-pink-300">
                  vits
                </span>
              </div>
            </div>

            {/* Type details */}
            <div className={`bg-gradient-to-br ${typeConfig.gradient} rounded-2xl p-6 border ${typeConfig.border}`}>
              <div className="flex items-center space-x-3 mb-3">
                <div className={`w-10 h-10 ${typeConfig.bg} rounded-xl flex items-center justify-center border ${typeConfig.border}`}>
                  <Star className={`w-5 h-5 ${typeConfig.color}`} />
                </div>
                <h3 className={`text-sm font-semibold ${typeConfig.color} uppercase tracking-wide`}>Categoría de recompensa</h3>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-2xl">{typeConfig.icon}</span>
                <p className={`text-lg font-bold ${typeConfig.color}`}>
                  Recompensa {product.type}
                </p>
              </div>
              <p className={`text-sm ${typeConfig.color} mt-2 opacity-80`}>
                {product.type === 'Golden' && 'Recompensa premium de máximo valor'}
                {product.type === 'Silver' && 'Recompensa de valor intermedio'}
                {product.type === 'Bronze' && 'Recompensa de valor básico'}
              </p>
            </div>

            {/* Purchase info */}
            <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-2xl p-6 border border-emerald-200">
              <div className="flex items-center space-x-3 mb-3">
                <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center">
                  <ShoppingBag className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-sm font-semibold text-emerald-900 uppercase tracking-wide">Disponibilidad</h3>
              </div>
              <p className="text-emerald-800 font-medium">
                Esta recompensa está disponible para canje en la tienda por {product.cost_in_vits} vits
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;