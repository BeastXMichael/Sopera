
'use client';

import type { Movie } from '@/lib/data';
import { ArrowLeft, Heart, MessageCircle, Send, Volume2, VolumeX } from 'lucide-react';
import React, { useEffect, useRef, useState } from 'react';
import { Button } from '../ui/button';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';
import Link from 'next/link';
import { cn } from '@/lib/utils';


export function ShortsPlayer({
  short,
  isActive,
}: {
  short: Movie & { videoUrl: string };
  isActive: boolean;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isMuted, setIsMuted] = useState(true);
  const [isLiked, setIsLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(12300);
  const router = useRouter();
  const { toast } = useToast();

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (isActive) {
      video.currentTime = 0; // Reset video to the beginning
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(error => {
          // Autoplay was prevented. This can happen if the video is not muted.
          // We will force mute it and try again.
          console.error("Video autoplay error:", error);
          setIsMuted(true);
          video.muted = true;
          video.play().catch(err => console.error("Second play attempt failed:", err));
        });
      }
    } else {
      video.pause();
    }
  }, [isActive]);

  const toggleMute = () => {
    if (videoRef.current) {
      const newMuted = !videoRef.current.muted;
      videoRef.current.muted = newMuted;
      setIsMuted(newMuted);
    }
  };

  const handleBack = () => {
    router.back();
  };

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikeCount(isLiked ? likeCount - 1 : likeCount + 1);
  };
  
  const handleComment = () => {
    toast({
        title: "Segera Hadir",
        description: "Fitur komentar akan segera tersedia!",
    });
  };

  const handleShare = () => {
    if (navigator.share) {
        navigator.share({
            title: short.title,
            text: short.description,
            url: window.location.href,
        }).catch(console.error);
    } else {
        navigator.clipboard.writeText(window.location.href);
        toast({
            title: "Tautan Disalin",
            description: "Tautan video telah disalin ke clipboard.",
        });
    }
  };

  const formatCount = (num: number) => {
    if (num >= 1000) {
        return (num / 1000).toFixed(1) + 'k';
    }
    return num.toString();
  }

  return (
    <div className="relative h-full w-full bg-black">
      <video
        ref={videoRef}
        src={short.videoUrl}
        loop
        muted={isMuted}
        playsInline // Essential for autoplay on iOS
        className="h-full w-full object-contain"
        preload="auto"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />

      <div className="absolute top-4 left-4 z-10">
        <Button variant="ghost" size="icon" onClick={handleBack} className="bg-black/30 hover:bg-black/50 text-white rounded-full">
          <ArrowLeft className="h-6 w-6" />
        </Button>
      </div>

      <div className="absolute bottom-16 left-4 right-20 text-white z-10">
        <Link href={`/movie/${short.id}`}>
            <h3 className="font-semibold hover:underline">{short.title}</h3>
        </Link>
        <p className="text-xs text-white/80 line-clamp-2">
          {short.description}
        </p>
      </div>

      <div className="absolute right-2 bottom-16 flex flex-col items-center gap-4 z-10">
        <Button variant="ghost" size="icon" onClick={handleLike} className="text-white h-12 w-12 flex-col gap-1">
          <Heart className={cn("h-7 w-7", isLiked && "fill-red-500 text-red-500")} />
          <span className="text-xs">{formatCount(likeCount)}</span>
        </Button>
        <Button variant="ghost" size="icon" onClick={handleComment} className="text-white h-12 w-12 flex-col gap-1">
          <MessageCircle className="h-7 w-7" />
           <span className="text-xs">1.2k</span>
        </Button>
        <Button variant="ghost" size="icon" onClick={handleShare} className="text-white h-12 w-12">
          <Send className="h-7 w-7" />
        </Button>
      </div>

       <div className="absolute top-4 right-4 z-10">
        <Button variant="ghost" size="icon" onClick={toggleMute} className="bg-black/30 hover:bg-black/50 text-white rounded-full">
          {isMuted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
        </Button>
      </div>
    </div>
  );
}
