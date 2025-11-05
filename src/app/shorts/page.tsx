
'use client';
import { Movie, movies } from '@/lib/data';
import React, { useRef, useState, useEffect, useMemo } from 'react';
import { ShortsPlayer } from '@/components/shorts/shorts-player';
import { useInView } from 'react-intersection-observer';

const SHORT_COUNT = 50; // Total number of shorts in the virtual list
const RENDER_WINDOW = 3; // Number of items to render around the active one

export default function ShortsPage() {
  const shorts = useMemo(() => Array.from({ length: SHORT_COUNT }, (_, i) => {
    const movieIndex = i % movies.length;
    const videoIndex = (i % 5) + 1;
    const originalMovie = movies[movieIndex];
    
    return {
      ...originalMovie,
      id: (originalMovie.id * 1000) + i, 
      movieId: originalMovie.id,
      videoUrl: `/video${videoIndex}.MP4`,
    };
  }), []);

  const containerRef = useRef<HTMLDivElement>(null);
  const [activeShortIndex, setActiveShortIndex] = useState<number>(0);

  useEffect(() => {
    if (shorts.length > 0 && activeShortIndex === 0) {
      // Set the first short as active on initial load
      setActiveShortIndex(0);
    }
  }, [shorts, activeShortIndex]);

  const renderedShorts = useMemo(() => {
    const startIndex = Math.max(0, activeShortIndex - Math.floor(RENDER_WINDOW / 2));
    const endIndex = Math.min(shorts.length, startIndex + RENDER_WINDOW);
    return shorts.slice(startIndex, endIndex).map((short, i) => ({
      short,
      index: startIndex + i,
    }));
  }, [activeShortIndex, shorts]);

  return (
    <div
      ref={containerRef}
      className="h-full snap-y snap-mandatory overflow-y-scroll overflow-x-hidden no-scrollbar"
    >
      {Array.from({ length: shorts.length }).map((_, index) => {
        const item = renderedShorts.find(s => s.index === index);
        const isActive = index === activeShortIndex;

        return (
          <div key={shorts[index].id} className="h-full w-full snap-start relative">
            {item ? (
              <ShortItem
                short={item.short}
                isActive={isActive}
                onInView={() => {
                  if (activeShortIndex !== index) {
                    setActiveShortIndex(index);
                  }
                }}
              />
            ) : (
              <div className="h-full w-full bg-black" /> // Placeholder for non-rendered items
            )}
          </div>
        );
      })}
    </div>
  );
}

function ShortItem({
  short,
  isActive,
  onInView,
}: {
  short: Movie & { id: number; videoUrl: string; movieId: number };
  isActive: boolean;
  onInView: () => void;
}) {
  const { ref, inView } = useInView({
    threshold: 0.5,
  });

  useEffect(() => {
    if (inView) {
      onInView();
    }
  }, [inView, onInView]);

  return (
    <div ref={ref} className="h-full w-full">
      <ShortsPlayer short={short} isActive={isActive} />
    </div>
  );
}
