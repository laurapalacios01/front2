import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Clock, Activity as ActivityIcon, Target, Edit, Trash2, Star, FileVideo, FileAudio, Image, TrendingUp } from 'lucide-react';
import { snackService, type Snack } from '../services/snacks';
import { toast } from 'react-hot-toast';
import StarRating from '../components/StarRating';

const SnackDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [snack, setSnack] = useState<Snack | null>(null);
  const [loading, setLoading] = useState(true);
  const [signedUrl, setSignedUrl] = useState<string | null>(null);
  const [fileType, setFileType] = useState<'image' | 'video' | 'audio' | null>(null);

  useEffect(() => {
    if (id) {
      fetchSnackDetails(id);
    }
  }, [id]);

  // Fetch signed URL when snack data is loaded
  useEffect(() => {
    if (snack?.icon) {
      const category = getFileTypeCategoryFromFilename(snack.icon);
      setFileType(category);
      fetchSignedUrl(snack.icon);
    }
  }, [snack?.icon]);

  const fetchSnackDetails = async (snackId: string) => {
    try {
      const data = await snackService.getSnackById(snackId);
      setSnack(data);
    } catch (error) {
      console.error('Error fetching snack details:', error);
      toast.error('Error al cargar los detalles del snack');
    } finally {
      setLoading(false);
    }
  };

  // Fetch pre-signed URL from backend
  const fetchSignedUrl = async (filename: string) => {
    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/utils/generate-s3-download-url?folder=snacks-assets&filename=${encodeURIComponent(filename)}`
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

  const handleDeleteSnack = async () => {
    if (!snack) return;
    
    if (window.confirm('¿Estás seguro de que quieres eliminar este snack?')) {
      try {
        await snackService.deleteSnack(snack.id);
        toast.success('Snack eliminado exitosamente');
        window.history.back();
      } catch (error) {
        console.error('Error deleting snack:', error);
        toast.error('Error al eliminar el snack');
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

  const formatDuration = (duration: number) => {
    if (duration === 0) {
      return 'No tiene';
    }
    return `${duration} minutos`;
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'muy fácil':
        return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      case 'fácil':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'intermedio':
        return 'bg-orange-100 text-orange-800 border-orange-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getAreaColor = (area: string) => {
    switch (area) {
      case 'yoga':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'pilates':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'movilidad':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'meditacion':
        return 'bg-indigo-100 text-indigo-800 border-indigo-200';
      case 'entrenamiento funcional y fuerza':
        return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'imagineria':
        return 'bg-pink-100 text-pink-800 border-pink-200';
      case 'alimentacion saludable':
        return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      case 'grounding':
        return 'bg-amber-100 text-amber-800 border-amber-200';
      case 'baile':
        return 'bg-rose-100 text-rose-800 border-rose-200';
      case 'juego':
        return 'bg-cyan-100 text-cyan-800 border-cyan-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  // Render file preview/player based on type
  const renderFilePreview = () => {
    if (!snack?.icon) {
      return (
        <div className="flex flex-col items-center justify-center text-center space-y-4">
          <div className="w-32 h-32 bg-blue-200 rounded-3xl flex items-center justify-center">
            <ActivityIcon className="w-16 h-16 text-blue-600" />
          </div>
          <p className="text-blue-600 font-medium">Sin archivo disponible</p>
        </div>
      );
    }

    const fileName = snack.icon;

    // Show loading state while fetching signed URL
    if (!signedUrl) {
      return (
        <div className="flex flex-col items-center justify-center text-center space-y-4">
          <div className="w-32 h-32 bg-blue-100 rounded-3xl flex items-center justify-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          </div>
          <p className="text-blue-600 font-medium">Cargando archivo...</p>
        </div>
      );
    }

    switch (fileType) {
      case 'image':
        return (
          <div className="relative w-full h-full max-w-md max-h-md">
            <img 
              src={signedUrl} 
              alt={snack.name}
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
            <div className="w-32 h-32 bg-blue-200 rounded-3xl flex items-center justify-center">
              <ActivityIcon className="w-16 h-16 text-blue-600" />
            </div>
            <p className="text-blue-600 font-medium">Archivo no compatible</p>
          </div>
        );
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!snack) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <div className="text-center bg-white rounded-2xl shadow-sm p-12">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <ActivityIcon className="w-8 h-8 text-gray-400" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Snack no encontrado</h2>
          <p className="text-gray-600 mb-6">El snack que buscas no existe o ha sido eliminado.</p>
          <Link 
            to="/snacks" 
            className="inline-flex items-center space-x-2 px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors duration-200 shadow-lg hover:shadow-xl"
          >
            <ArrowLeft size={18} />
            <span>Volver a snacks</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* Header with navigation and actions */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <Link 
          to="/snacks" 
          className="inline-flex items-center space-x-2 text-blue-600 hover:text-blue-700 font-medium transition-colors duration-200"
        >
          <ArrowLeft size={20} />
          <span>Volver a snacks</span>
        </Link>
        
        <div className="flex items-center space-x-3">
          <Link
            to={`/snacks/${snack.id}/edit`}
            className="inline-flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 shadow-sm"
          >
            <Edit size={16} />
            <span>Editar</span>
          </Link>
          <button
            onClick={handleDeleteSnack}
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
          <div className="relative bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-8">
            {renderFilePreview()}
          </div>

          {/* Right side - Details */}
          <div className="p-8 lg:p-12 flex flex-col justify-center space-y-8">
            {/* Title and description */}
            <div className="space-y-4">
              <h1 className="text-4xl font-bold text-gray-900 leading-tight">{snack.name}</h1>
              <p className="text-lg text-gray-600 leading-relaxed">{snack.description}</p>
            </div>

            {/* Rating section - Updated for 3 stars */}
            <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 rounded-2xl p-6 border border-yellow-200">
              <div className="flex items-center space-x-3 mb-3">
                <div className="w-10 h-10 bg-yellow-600 rounded-xl flex items-center justify-center">
                  <Star className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-sm font-semibold text-yellow-900 uppercase tracking-wide">Valoración promedio</h3>
              </div>
              <div className="flex items-center space-x-4">
                <StarRating 
                  rating={snack.avg_rating || 0} 
                  maxStars={3}
                  size={24} 
                  showValue={false}
                />
                <div className="flex flex-col">
                  <span className="text-2xl font-bold text-yellow-900">
                    {(snack.avg_rating || 0).toFixed(1)}
                  </span>
                  <span className="text-sm text-yellow-700">de 3 estrellas</span>
                </div>
              </div>
            </div>

            {/* Stats grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Duration */}
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-6 border border-blue-200">
                <div className="flex items-center space-x-3 mb-3">
                  <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">
                    <Clock className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-sm font-semibold text-blue-900 uppercase tracking-wide">Duración</h3>
                </div>
                <p className="text-2xl font-bold text-blue-900">{formatDuration(snack.duration_min)}</p>
              </div>

              {/* Difficulty */}
              <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-2xl p-6 border border-emerald-200">
                <div className="flex items-center space-x-3 mb-3">
                  <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center">
                    <Target className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-sm font-semibold text-emerald-900 uppercase tracking-wide">Dificultad</h3>
                </div>
                <span className={`inline-flex items-center px-4 py-2 rounded-xl text-sm font-bold border-2 ${getDifficultyColor(snack.difficulty)}`}>
                  {snack.difficulty}
                </span>
              </div>
            </div>

            {/* Swap Rate Section */}
            <div className="bg-gradient-to-br from-indigo-50 to-indigo-100 rounded-2xl p-6 border border-indigo-200">
              <div className="flex items-center space-x-3 mb-3">
                <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-sm font-semibold text-indigo-900 uppercase tracking-wide">Tasa de intercambio</h3>
              </div>
              <div className="flex items-center space-x-2">
                <p className="text-2xl font-bold text-indigo-900">{snack.swap_rate != null ? snack.swap_rate.toFixed(2) : 'N/A'}</p>
                <span className="px-3 py-1 bg-indigo-200 text-indigo-800 text-sm font-bold rounded-full border border-indigo-300">
                  ratio
                </span>
              </div>
              <p className="text-sm text-indigo-700 mt-2 opacity-80">
                Índice de intercambio del snack en el sistema
              </p>
            </div>

            {/* Area */}
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl p-6 border border-purple-200">
              <div className="flex items-center space-x-3 mb-3">
                <div className="w-10 h-10 bg-purple-600 rounded-xl flex items-center justify-center">
                  <ActivityIcon className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-sm font-semibold text-purple-900 uppercase tracking-wide">Área de práctica</h3>
              </div>
              <span className={`inline-flex items-center px-4 py-2 rounded-xl text-sm font-bold border-2 ${getAreaColor(snack.area)}`}>
                {snack.area}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SnackDetail;