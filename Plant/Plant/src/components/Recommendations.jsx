import React from 'react';

const RecommendationDialog = ({ recommendation, onClose }) => {
  if (!recommendation) return null;

  const { name, type, careInstructions } = recommendation;
  const care = careInstructions && careInstructions[0];

  return (
    <div className="fixed inset-0 flex items-center bg-black bg-opacity-30 justify-center z-50">
      <div className="w-full max-w-lg bg-white rounded-lg shadow-lg">
        <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">{name}</h2>
            <p className="text-sm text-gray-600">{type}</p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-600 hover:text-gray-800 text-2xl leading-none"
          >
            &times;
          </button>
        </div>

        <div className="px-6 py-4">
          {care ? (
            <>
              {/* Growth Stage */}
              <div className="mb-4">
                <h3 className="text-xl font-semibold text-gray-700">
                  {care.growthStage}
                </h3>
              </div>
              {/* Watering Schedule */}
              <div className="mb-3">
                <p>
                  <span className="font-medium text-gray-700">Watering Schedule:</span>{" "}
                  <span className="text-gray-600">{care.wateringSchedule}</span>
                </p>
              </div>
              {/* Fertilization Plan */}
              <div className="mb-3">
                <p>
                  <span className="font-medium text-gray-700">Fertilization Plan:</span>{" "}
                  <span className="text-gray-600">{care.fertilizationPlan}</span>
                </p>
              </div>
              {/* Pest Control */}
              <div>
                <p>
                  <span className="font-medium text-gray-700">Pest Control:</span>{" "}
                  <span className="text-gray-600">{care.pestControl}</span>
                </p>
              </div>
            </>
          ) : (
            <p className="text-gray-600">No care instructions available.</p>
          )}
        </div>

        <div className="px-6 py-4 border-t border-gray-200 text-right">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default RecommendationDialog;
