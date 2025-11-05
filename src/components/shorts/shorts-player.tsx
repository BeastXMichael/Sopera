
'use client';

import type { Comment, Movie } from '@/lib/data';
import {
  ArrowLeft,
  Heart,
  MessageCircle,
  Send,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import React, { useEffect, useRef, useState } from 'react';
import { Button } from '../ui/button';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Input } from '../ui/input';
import { ScrollArea } from '../ui/scroll-area';
import { getImageUrl } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

function CommentSheet({
  comments: initialComments,
  isOpen,
  onClose,
}: {
  comments: Comment[];
  isOpen: boolean;
  onClose: () => void;
}) {
  const [comments, setComments] = useState(initialComments);
  const [newComment, setNewComment] = useState('');

  const handlePostComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (newComment.trim()) {
      const newCommentObj: Comment = {
        id: Date.now(),
        user: {
          name: 'My Account',
          avatarImageId: 'avatar-default',
        },
        text: newComment.trim(),
        timestamp: 'Just now',
      };
      setComments([newCommentObj, ...comments]);
      setNewComment('');
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ y: '100%' }}
          animate={{ y: '0%' }}
          exit={{ y: '100%' }}
          transition={{ type: 'spring', damping: 30, stiffness: 300 }}
          className="absolute bottom-0 left-0 right-0 h-[50vh] bg-background rounded-t-2xl z-20 flex flex-col p-4 border-t"
        >
          <div className="flex justify-center items-center relative mb-4">
             <h2 className="font-semibold">{comments.length} Comments</h2>
            <Button variant="ghost" size="icon" className="absolute right-0 top-1/2 -translate-y-1/2" onClick={onClose}>
                <X className="h-5 w-5" />
            </Button>
          </div>
          

          <ScrollArea className="flex-1 pr-2">
            <div className="space-y-6">
              {comments.map((comment) => {
                const avatar = getImageUrl(comment.user.avatarImageId);
                return (
                  <div key={comment.id} className="flex items-start gap-3">
                    <Avatar className="h-8 w-8 border">
                      <AvatarImage
                        src={avatar.src}
                        alt={comment.user.name}
                        data-ai-hint={avatar.hint}
                      />
                      <AvatarFallback>
                        {comment.user.name.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <p className="text-xs text-muted-foreground">
                        {comment.user.name}
                      </p>
                      <p className="text-sm">{comment.text}</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {comment.timestamp}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </ScrollArea>

          <div className="mt-4 border-t pt-4">
            <form
              onSubmit={handlePostComment}
              className="flex items-center gap-2"
            >
              <Avatar className="h-8 w-8">
                <AvatarImage
                  src={getImageUrl('avatar-default').src}
                  data-ai-hint={getImageUrl('avatar-default').hint}
                />
                <AvatarFallback>A</AvatarFallback>
              </Avatar>
              <Input
                placeholder="Add a comment..."
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                className="flex-1"
              />
              <Button type="submit" size="icon" disabled={!newComment.trim()}>
                <Send className="h-4 w-4" />
              </Button>
            </form>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function ShortsPlayer({
  short,
  isActive,
}: {
  short: Movie & { videoUrl: string; movieId: number; };
  isActive: boolean;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isMuted, setIsMuted] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(12300);
  const [isCommentOpen, setIsCommentOpen] = useState(false);
  const router = useRouter();
  const { toast } = useToast();

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (isActive) {
      video.currentTime = 0;
      video.play().catch((error) => {
        console.error('Video autoplay was prevented:', error);
        // Fallback to muted autoplay if unmuted fails
        if (video.muted === false) {
            video.muted = true;
            setIsMuted(true);
            video.play();
        }
      });
    } else {
      video.pause();
    }
  }, [isActive]);
  
  useEffect(() => {
    const video = videoRef.current;
    if(video && video.muted) {
        setIsMuted(true);
    }
  }, []);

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

  const handleShare = () => {
    if (navigator.share) {
      navigator
        .share({
          title: short.title,
          text: short.description,
          url: window.location.href,
        })
        .catch(console.error);
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast({
        title: 'Link Copied',
        description: 'The video link has been copied to your clipboard.',
      });
    }
  };

  const formatCount = (num: number) => {
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'k';
    }
    return num.toString();
  };

  return (
    <div className="relative h-full w-full bg-black overflow-hidden">
      <video
        ref={videoRef}
        src={short.videoUrl}
        loop
        playsInline
        className="h-full w-full object-cover"
        preload="metadata"
        onClick={toggleMute}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />

      <div className="absolute top-4 left-4 z-10">
        <Button
          variant="ghost"
          size="icon"
          onClick={handleBack}
          className="bg-black/30 hover:bg-black/50 text-white rounded-full"
        >
          <ArrowLeft className="h-6 w-6" />
        </Button>
      </div>
      
      <div className="absolute bottom-0 left-0 right-0 px-4 text-white z-10 pb-[calc(env(safe-area-inset-bottom)+1rem)]">
          <div className="flex justify-between items-end">
              <div className="max-w-[70%] space-y-2">
                 <Link href={`/movie/${short.movieId}`}>
                    <h3 className="font-semibold hover:underline">{short.title}</h3>
                  </Link>
                  <p className="text-xs text-white/80 line-clamp-2">
                    {short.description}
                  </p>
              </div>
              <div className="flex flex-col items-center gap-4">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={handleLike}
                  className="text-white h-12 w-12 flex-col gap-1"
                >
                  <Heart
                    className={cn('h-7 w-7', isLiked && 'fill-red-500 text-red-500')}
                  />
                  <span className="text-xs">{formatCount(likeCount)}</span>
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsCommentOpen(true)}
                  className="text-white h-12 w-12 flex-col gap-1"
                >
                  <MessageCircle className="h-7 w-7" />
                  <span className="text-xs">1.2k</span>
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={handleShare}
                  className="text-white h-12 w-12"
                >
                  <Send className="h-7 w-7" />
                </Button>
              </div>
          </div>
      </div>


      <div className="absolute top-4 right-4 z-10">
        <Button
          variant="ghost"
          size="icon"
          onClick={toggleMute}
          className="bg-black/30 hover:bg-black/50 text-white rounded-full"
        >
          {isMuted ? (
            <VolumeX className="h-5 w-5" />
          ) : (
            <Volume2 className="h-5 w-5" />
          )}
        </Button>
      </div>

      <CommentSheet
        comments={short.comments || []}
        isOpen={isCommentOpen}
        onClose={() => setIsCommentOpen(false)}
      />
    </div>
  );
}
