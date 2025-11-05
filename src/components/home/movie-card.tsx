'use client';
import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import type { Movie } from '@/lib/data';
import { getImageUrl } from '@/lib/utils';
import { cn } from '@/lib/utils';
import { VolumeX, PlayCircle } from 'lucide-react';

type MovieCardProps = {
  movie: Movie;
  isActive: boolean;
};

export function MovieCard({ movie, isActive }: MovieCardProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [showVideo, setShowVideo] = useState(false);
  const poster = getImageUrl(movie.posterImageId);

  useEffect(() => {
    const videoElement = videoRef.current;
    if (!videoElement) return;

    const playVideo = async () => {
      try {
        await videoElement.play();
        setShowVideo(true);
      } catch (error) {
        console.error('Video play failed:', error);
        setShowVideo(false);
      }
    };

    const pauseVideo = () => {
      videoElement.pause();
      videoElement.currentTime = 0;
      setShowVideo(false);
    };

    if (isActive) {
      playVideo();
    } else {
      pauseVideo();
    }
  }, [isActive]);

  return (
    <div className="aspect-[9/16] w-full relative rounded-lg overflow-hidden shadow-lg group transition-all duration-300 ease-in-out transform hover:scale-105">
      <Image
        src={poster.src}
        alt={movie.title}
        fill
        className={cn(
          'object-cover transition-opacity duration-300',
          showVideo ? 'opacity-0' : 'opacity-100'
        )}
        data-ai-hint={poster.hint}
      />
      <video
        ref={videoRef}
        src={movie.videoUrl}
        loop
        muted
        playsInline
        className={cn(
          'absolute inset-0 w-full h-full object-cover transition-opacity duration-300',
          showVideo ? 'opacity-100' : 'opacity-0'
        )}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20" />
      <div className="absolute bottom-0 left-0 right-0 p-3 text-white">
        <h3 className="font-bold truncate">{movie.title}</h3>
        <p className="text-xs text-white/80">{movie.genre}</p>
      </div>
      <div className="absolute top-2 right-2 bg-black/50 p-1 rounded-full">
        <VolumeX className="w-4 h-4 text-white" />
      </div>
      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
        <PlayCircle className="w-16 h-16 text-white/80" />
      </div>
    </div>
  );
}
