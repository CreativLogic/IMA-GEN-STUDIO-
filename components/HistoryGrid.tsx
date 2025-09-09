
import React from 'react';

interface HistoryGridProps {
  historyImages: string[];
}

const HistoryGrid: React.FC<HistoryGridProps> = ({ historyImages }) => {
  if (historyImages.length === 0) {
    return null;
  }

  return (
    <div className="mt-12 pt-8 border-t border-gray-700">
      <h2 className="text-2xl font-bold text-gray-200 mb-4">Image History</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {historyImages.map((imgSrc, index) => (
          <div key={`history-${index}`} className="relative group overflow-hidden rounded-md aspect-square">
            <img
              src={imgSrc}
              alt={`History image ${index + 1}`}
              className="w-full h-full object-cover rounded-md border border-gray-800"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default HistoryGrid;
