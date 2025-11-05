
'use client';
import { Movie, movies } from '@/lib/data';
import React, { useRef, useState, useEffect } from 'react';
import { ShortsPlayer } from '@/components/shorts/shorts-player';
import { useInView } from 'react-intersection-observer';

export default function ShortsPage() {
  const shortCount = 50; // Create a larger number of shorts for infinite looping illusion

  const shorts = Array.from({ length: shortCount }, (_, i) => {
    const movieIndex = i % movies.length;
    const videoIndex = (i % 5) + 1;
    const originalMovie = movies[movieIndex];
    
    return {
      ...originalMovie,
      id: (originalMovie.id * 1000) + i, // Create a unique ID for the short item
      movieId: originalMovie.id, // Keep the original movie ID
      videoUrl: `/video${videoIndex}.MP4`,
    };
  });

  const containerRef = useRef<HTMLDivElement>(null);
  const [activeShortId, setActiveShortId] = useState<number | null>(null);

  useEffect(() => {
    // Set the first short as active on initial load
    if (shorts.length > 0 && activeShortId === null) {
      setActiveShortId(shorts[0].id);
    }
  }, [shorts, activeShortId]);

  return (
    <div
      ref={containerRef}
      className="h-full snap-y snap-mandatory overflow-y-scroll overflow-x-hidden no-scrollbar"
    >
      {shorts.map((short) => (
        <ShortItem
          key={short.id}
          short={short}
          isActive={activeShortId === short.id}
          setActiveShortId={setActiveShortId}
        />
      ))}
    </div>
  );
}

function ShortItem({
  short,
  isActive,
  setActiveShortId,
}: {
  short: Movie & { id: number; videoUrl: string; movieId: number };
  isActive: boolean;
  setActiveShortId: (id: number) => void;
}) {
  const { ref, inView } = useInView({
    threshold: 0.5,
  });

  useEffect(() => {
    if (inView) {
      setActiveShortId(short.id);
    }
  }, [inView, short.id, setActiveShortId]);

  return (
    <div ref={ref} className="h-full w-full snap-start relative">
      <ShortsPlayer short={short} isActive={isActive} />
    </div>
  );
}
