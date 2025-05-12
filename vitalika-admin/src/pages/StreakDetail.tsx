import React from 'react';
import { useParams } from 'react-router-dom';

const StreakDetail: React.FC = () => {
  const { id } = useParams();

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Streak Details</h1>
      <div className="bg-white rounded-lg shadow-sm p-6">
        <p className="text-gray-600">Viewing streak with ID: {id}</p>
      </div>
    </div>
  );
};

export default StreakDetail;