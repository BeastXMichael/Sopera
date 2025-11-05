'use client';
import { movies } from '@/lib/data';
import React, { useRef, useState, useEffect } from 'react';
import { ShortsPlayer } from '@/components/shorts/shorts-player';
import { useInView } from 'react-intersection-observer';
import { notFound, useParams } from 'next/navigation';

export default function EpisodePage() {
  const params = useParams();
  const { id: movieId } = params;

  const movie = movies.find(m => m.id === Number(movieId));

  if (!movie) {
    notFound();
  }

  const episodes = Array.from({ length: 50 }, (_, i) => ({
    ...movie,
    id: movie.id * 100 + i + 1,
    title: `${movie.title} - Episode ${i + 1}`,
  }));

  const containerRef = useRef<HTMLDivElement>(null);
  const [activeEpisodeId, setActiveEpisodeId] = useState<number | null>(null);

  useEffect(() => {
    // Set the first short as active on initial load
    if (episodes.length > 0) {
      setActiveEpisodeId(episodes[0].id);
    }
  }, []);

  return (
    <div
      ref={containerRef}
      className="h-screen snap-y snap-mandatory overflow-y-scroll overflow-x-hidden no-scrollbar"
    >
      {episodes.map((episode) => (
        <EpisodeItem
          key={episode.id}
          episode={episode}
          isActive={activeEpisodeId === episode.id}
          setActiveEpisodeId={setActiveEpisodeId}
        />
      ))}
    </div>
  );
}

function EpisodeItem({
  episode,
  isActive,
  setActiveEpisodeId,
}: {
  episode: (typeof movies)[0];
  isActive: boolean;
  setActiveEpisodeId: (id: number) => void;
}) {
  const { ref, inView } = useInView({
    threshold: 0.5,
  });

  useEffect(() => {
    if (inView) {
      setActiveEpisodeId(episode.id);
    }
  }, [inView, episode.id, setActiveEpisodeId]);

  return (
    <div ref={ref} className="h-full w-full snap-start relative">
      <ShortsPlayer short={episode} isActive={isActive} />
    </div>
  );
}
