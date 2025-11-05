'use client';
import { movies } from '@/lib/data';
import React, { useRef, useState, useEffect } from 'react';
import { ShortsPlayer } from '@/components/shorts/shorts-player';
import { useInView } from 'react-intersection-observer';

export default function ShortsPage() {
  const shorts = movies.slice(0, 5);
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeShortId, setActiveShortId] = useState<number | null>(null);

  useEffect(() => {
    // Set the first short as active on initial load
    if (shorts.length > 0) {
      setActiveShortId(shorts[0].id);
    }
  }, [shorts]);

  return (
    <div
      ref={containerRef}
      className="h-[calc(100vh-4rem)] md:h-[calc(100vh-5rem)] snap-y snap-mandatory overflow-y-scroll overflow-x-hidden"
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
  short: typeof movies[0];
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
