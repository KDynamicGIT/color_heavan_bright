
import React, { useState } from 'react';
import { PlayIcon } from './Icons';

interface VideoPlayerProps {
  youtubeId: string;
}

const VideoPlayer: React.FC<VideoPlayerProps> = ({ youtubeId }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const thumbnailUrl = `https://img.youtube.com/vi/${youtubeId}/hqdefault.jpg`;

  if (!isPlaying) {
    return (
      <div
        className="relative w-full h-full cursor-pointer group"
        onClick={() => setIsPlaying(true)}
      >
        <img src={thumbnailUrl} alt="Video thumbnail" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/40 transition-colors group-hover:bg-black/20"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <div className="bg-white/30 backdrop-blur-sm rounded-full w-16 h-16 flex items-center justify-center transition-transform group-hover:scale-110">
            <PlayIcon className="w-8 h-8 text-white" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full">
      <iframe
        className="w-full h-full"
        src={`https://www.youtube.com/embed/${youtubeId}?rel=0&autoplay=1`}
        title="YouTube video player"
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      ></iframe>
    </div>
  );
};

export default VideoPlayer;
