
import React from 'react';
import Spinner from './Spinner';

interface ImageGridProps {
  images: string[];
  onImageClick: (imgSrc: string, index: number) => void;
  loading: boolean;
}

const ImageGrid: React.FC<ImageGridProps> = ({ images, onImageClick, loading }) => {
  if (loading) {
    return (
      <div className="mt-8 text-center">
        <Spinner />
        <p className="text-lg text-gray-400 mt-4">Generating your images, please wait...</p>
      </div>
    );
  }

  if (images.length === 0) {
    return null;
  }

  return (
    <div className="mt-8">
      <h2 className="text-2xl font-bold text-gray-200 mb-4">Generated Images</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {images.map((imgSrc, index) => (
          <div key={index} className="relative group overflow-hidden rounded-lg aspect-square">
            <img
              src={imgSrc}
              alt={`Generated image ${index + 1}`}
              onClick={() => onImageClick(imgSrc, index)}
              className="w-full h-full object-cover rounded-lg border-2 border-gray-700 transition-transform duration-300 ease-in-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 cursor-pointer" onClick={() => onImageClick(imgSrc, index)}>
                <p className="text-white text-lg font-semibold">Click to Edit</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ImageGrid;
