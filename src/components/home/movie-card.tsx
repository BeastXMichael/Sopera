'use client';
import React from 'react';
import Image from 'next/image';
import type { Movie } from '@/lib/data';
import { getImageUrl } from '@/lib/utils';
import { cn } from '@/lib/utils';
import { PlayCircle } from 'lucide-react';
import Link from 'next/link';

type MovieCardProps = {
  movie: Movie;
};

export function MovieCard({ movie }: MovieCardProps) {
  const poster = getImageUrl(movie.posterImageId);

  return (
    <Link href={`/movie/${movie.id}`}>
      <div className="aspect-[9/16] w-full relative rounded-lg overflow-hidden shadow-lg group transition-all duration-300 ease-in-out transform hover:scale-105 cursor-pointer">
        <Image
          src={poster.src}
          alt={movie.title}
          fill
          className={cn('object-cover transition-opacity duration-300')}
          data-ai-hint={poster.hint}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20" />
        <div className="absolute bottom-0 left-0 right-0 p-3 text-white">
          <h3 className="font-bold truncate">{movie.title}</h3>
          <p className="text-xs text-white/80">{movie.genre}</p>
        </div>
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/40">
          <PlayCircle className="w-16 h-16 text-white/80" />
        </div>
      </div>
    </Link>
  );
}
