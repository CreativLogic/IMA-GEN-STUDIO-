// FIX: Implemented the ImageGrid component from scratch to replace placeholder content.
import React from 'react';
import type { EditingImageState } from '../types';

interface ImageGridProps {
  images: { src: string; base64Data: string; mimeType: string; }[];
  onImageClick: (image: EditingImageState) => void;
}

const ImageGrid: React.FC<ImageGridProps> = ({ images, onImageClick }) => {
  if (images.length === 0) {
    return null;
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {images.map((image, index) => (
        <div key={index} className="relative group overflow-hidden rounded-lg aspect-square cursor-pointer shadow-lg hover:shadow-purple-500/30 transition-shadow" onClick={() => onImageClick(image)}>
          <img
            src={image.src}
            alt={`Generated image ${index + 1}`}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-4">
            <p className="text-white text-lg font-semibold text-center">Click to Edit</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ImageGrid;
