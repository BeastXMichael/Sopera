
'use client';
import { Movie, movies } from '@/lib/data';
import React, { useRef, useState, useEffect } from 'react';
import { ShortsPlayer } from '@/components/shorts/shorts-player';
import { useInView } from 'react-intersection-observer';
import { notFound, useParams } from 'next/navigation';

export default function EpisodePage() {
  const params = useParams();
  const { id: movieId, episodeId } = params;

  const movie = movies.find(m => m.id === Number(movieId));

  if (!movie) {
    notFound();
  }

  const episodeCount = 50;
  const episodes = Array.from({ length: episodeCount }, (_, i) => {
    const episodeNum = i + 1;
    const videoIndex = (i % 5) + 1;
    return {
      ...movie,
      id: movie.id * 100 + episodeNum,
      title: `${movie.title} - Episode ${episodeNum}`,
      videoUrl: `/video${videoIndex}.mp4`,
    };
  });

  const containerRef = useRef<HTMLDivElement>(null);
  const [activeEpisodeId, setActiveEpisodeId] = useState<number | null>(null);

  useEffect(() => {
    const initialEpisodeNum = parseInt(episodeId as string, 10);
    const initialEpisode = episodes.find(e => e.id === movie.id * 100 + initialEpisodeNum);
    
    if (initialEpisode) {
      setActiveEpisodeId(initialEpisode.id);
    } else if (episodes.length > 0) {
      setActiveEpisodeId(episodes[0].id);
    }

    // Scroll to the current episode
    if (containerRef.current && initialEpisodeNum > 1) {
        const itemHeight = containerRef.current.scrollHeight / episodeCount;
        containerRef.current.scrollTop = itemHeight * (initialEpisodeNum - 1);
    }
  }, [episodeId, episodes, movie.id]);

  return (
    <div
      ref={containerRef}
      className="h-full snap-y snap-mandatory overflow-y-scroll overflow-x-hidden no-scrollbar"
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
  episode: Movie & { id: number; videoUrl: string };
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
