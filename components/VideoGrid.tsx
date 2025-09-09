// FIX: Implemented the VideoGrid component from scratch to replace placeholder content.
import React from 'react';

interface VideoGridProps {
  videos: string[];
}

const VideoGrid: React.FC<VideoGridProps> = ({ videos }) => {
  if (videos.length === 0) {
    return null;
  }

  return (
    <div className="mt-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {videos.map((videoSrc, index) => (
          <div key={index} className="relative group overflow-hidden rounded-lg bg-black aspect-video shadow-lg">
            <video controls src={videoSrc} className="w-full h-full object-contain" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default VideoGrid;
