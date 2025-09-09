// FIX: Implemented the ImageGrid component from scratch to replace placeholder content.
import React from 'react';
import type { EditingImageState } from '../types';

interface ImageGridProps {
  images: EditingImageState[];
  onImageClick: (image: EditingImageState) => void;
  onGenerateVariations: (image: EditingImageState) => void;
}

const ImageGrid: React.FC<ImageGridProps> = ({ images, onImageClick, onGenerateVariations }) => {
  if (images.length === 0) {
    return null;
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
      {images.map((image, index) => (
        <div key={index} className="relative group overflow-hidden rounded-lg aspect-square shadow-lg hover:shadow-purple-500/30 transition-shadow">
          <img
            src={image.src}
            alt={`Generated image ${index + 1}`}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <div 
            className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center p-4 gap-4"
          >
            <button 
                onClick={() => onImageClick(image)}
                className="w-3/4 py-2 px-4 bg-gray-200 text-gray-900 font-semibold rounded-md hover:bg-white transition-colors"
            >
                Edit
            </button>
            <button 
                onClick={(e) => { e.stopPropagation(); onGenerateVariations(image); }}
                className="w-3/4 py-2 px-4 bg-purple-600 text-white font-semibold rounded-md hover:bg-purple-700 transition-colors"
            >
                Variations
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ImageGrid;
