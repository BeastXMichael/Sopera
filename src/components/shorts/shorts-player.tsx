'use client';

import { getImageUrl } from '@/lib/utils';
import type { Movie } from '@/lib/data';
import { ArrowLeft, Heart, MessageCircle, Send, Volume2, VolumeX } from 'lucide-react';
import Image from 'next/image';
import React, { useEffect, useRef, useState } from 'react';
import { Button } from '../ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { useRouter } from 'next/navigation';

export function ShortsPlayer({
  short,
  isActive,
}: {
  short: Movie;
  isActive: boolean;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const router = useRouter();

  const poster = getImageUrl(short.posterImageId);
  const userAvatar = getImageUrl('avatar-default');

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (isActive) {
      video
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    } else {
      video.pause();
      setIsPlaying(false);
    }
  }, [isActive]);

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted;
      setIsMuted(videoRef.current.muted);
    }
  };

  const handleBack = () => {
    router.back();
  };

  return (
    <div className="relative h-full w-full bg-black">
      <video
        ref={videoRef}
        src={short.videoUrl}
        loop
        muted
        playsInline
        className="h-full w-full object-contain"
        poster={poster.src}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />

      <div className="absolute top-4 left-4 z-10">
        <Button variant="ghost" size="icon" onClick={handleBack} className="bg-black/30 hover:bg-black/50 text-white">
          <ArrowLeft className="h-6 w-6" />
        </Button>
      </div>

      <div className="absolute bottom-16 left-4 right-4 text-white z-10">
        <div className="flex items-center gap-2 mb-2">
          <Avatar className="w-8 h-8 border-2 border-white">
            <AvatarImage src={userAvatar.src} />
            <AvatarFallback>S</AvatarFallback>
          </Avatar>
          <p className="font-bold text-sm">@{short.genre.toLowerCase().replace(' ', '_')}_lover</p>
        </div>
        <h3 className="font-semibold">{short.title}</h3>
        <p className="text-xs text-white/80 line-clamp-2">
          {short.description}
        </p>
      </div>

      <div className="absolute right-2 bottom-16 flex flex-col items-center gap-4 z-10">
        <Button variant="ghost" size="icon" className="text-white h-12 w-12 flex-col gap-1">
          <Heart className="h-7 w-7" />
          <span className="text-xs">12.3k</span>
        </Button>
        <Button variant="ghost" size="icon" className="text-white h-12 w-12 flex-col gap-1">
          <MessageCircle className="h-7 w-7" />
           <span className="text-xs">1.2k</span>
        </Button>
        <Button variant="ghost" size="icon" className="text-white h-12 w-12">
          <Send className="h-7 w-7" />
        </Button>
      </div>

       <div className="absolute top-4 right-4 z-10">
        <Button variant="ghost" size="icon" onClick={toggleMute} className="bg-black/30 hover:bg-black/50 text-white">
          {isMuted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
        </Button>
      </div>
    </div>
  );
}
