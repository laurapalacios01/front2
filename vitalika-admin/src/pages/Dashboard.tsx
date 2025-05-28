import React from 'react';
import { HardHat } from 'lucide-react';

const Dashboard: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
      <div className="bg-blue-50 p-8 rounded-full mb-6">
        <HardHat className="h-16 w-16 text-blue-600" />
      </div>
      <h1 className="text-2xl font-bold text-gray-800 mb-4">
        ¡Estamos trabajando para ti!
      </h1>
      <p className="text-gray-600 max-w-md">
        El dashboard está en construcción. Pronto tendrás acceso a estadísticas y métricas importantes sobre la plataforma.
      </p>
    </div>
  );
};

export default Dashboard;