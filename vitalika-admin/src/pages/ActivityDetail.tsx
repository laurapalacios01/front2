import React from 'react';
import { useParams } from 'react-router-dom';

const ActivityDetail = () => {
  const { id } = useParams();

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Activity Details</h1>
      <div className="bg-white rounded-lg shadow p-6">
        <p className="text-gray-600">Viewing activity with ID: {id}</p>
      </div>
    </div>
  );
};

export default ActivityDetail;