// FIX: Implemented the VideoGrid component from scratch to replace placeholder content.
import React from 'react';

interface VideoGridProps {
  videos: string[];
}

const VideoGrid: React.FC<VideoGridProps> = ({ videos }) => {
  // This component is not currently used in the main image generation flow.
  if (videos.length === 0) {
    return null;
  }

  return (
    <div className="mt-12 pt-8 border-t border-gray-700">
      <h2 className="text-2xl font-bold text-gray-200 mb-4">Generated Videos</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {videos.map((videoSrc, index) => (
          <div key={index} className="relative group overflow-hidden rounded-md bg-black">
            <video controls src={videoSrc} className="w-full h-full object-contain rounded-md" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default VideoGrid;
