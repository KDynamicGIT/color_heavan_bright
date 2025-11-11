
import React from 'react';
import { Service, MediaType } from '../types';
import BeforeAfterSlider from './BeforeAfterSlider';
import Carousel from './Carousel';
import VideoPlayer from './VideoPlayer';

interface ServiceCardProps {
  service: Service;
}

const MediaDisplay: React.FC<{ service: Service }> = ({ service }) => {
  switch (service.mediaType) {
    case MediaType.BeforeAfter:
      return <BeforeAfterSlider before={service.mediaData.before} after={service.mediaData.after} />;
    case MediaType.Carousel:
      return <Carousel images={service.mediaData.images} />;
    case MediaType.Video:
      return <VideoPlayer youtubeId={service.mediaData.youtubeId} />;
    case MediaType.Animated:
      return (
        <div className="relative w-full h-full flex items-center justify-center bg-slate-800">
            <img src={service.mediaData.placeholder} alt="E-Invite Placeholder" className="object-cover w-full h-full" />
            <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                <p className="text-white font-semibold tracking-wider">ANIMATED INVITE</p>
            </div>
        </div>
      );
    default:
      return null;
  }
};

const ServiceCard: React.FC<ServiceCardProps> = ({ service }) => {
  return (
    <div className="bg-slate-800/50 rounded-xl overflow-hidden shadow-lg border border-slate-700/50 flex flex-col transition-all duration-300 hover:shadow-cyan-500/10 hover:border-cyan-500/30 hover:-translate-y-1">
      <div className="aspect-video w-full overflow-hidden">
        <MediaDisplay service={service} />
      </div>
      <div className="p-6 flex-grow flex flex-col">
        <h3 className="text-xl font-bold text-slate-100 mb-2">{service.title}</h3>
        <div className="text-slate-400 text-sm space-y-1 flex-grow">
          {service.description.map((line, i) => (
            <p key={i}>{line}</p>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ServiceCard;
