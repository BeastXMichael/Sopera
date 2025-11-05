
'use client';
import { Movie, movies } from '@/lib/data';
import React, { useRef, useState, useEffect, useMemo } from 'react';
import { ShortsPlayer } from '@/components/shorts/shorts-player';
import { useInView } from 'react-intersection-observer';
import { notFound, useParams } from 'next/navigation';

const EPISODE_COUNT = 50;
const RENDER_WINDOW = 3; // Number of items to render around the active one

export default function EpisodePage() {
  const params = useParams();
  const { id: movieId, episodeId } = params;

  const movie = useMemo(() => movies.find(m => m.id === Number(movieId)), [movieId]);

  if (!movie) {
    notFound();
  }

  const episodes = useMemo(() => Array.from({ length: EPISODE_COUNT }, (_, i) => {
    const episodeNum = i + 1;
    const videoIndex = (i % 5) + 1;
    return {
      ...movie,
      id: movie.id * 100 + episodeNum,
      movieId: movie.id,
      title: `${movie.title} - Episode ${episodeNum}`,
      videoUrl: `/video${videoIndex}.MP4`,
    };
  }), [movie]);

  const containerRef = useRef<HTMLDivElement>(null);
  const [activeEpisodeIndex, setActiveEpisodeIndex] = useState<number>(0);
  
  useEffect(() => {
    const initialEpisodeNum = parseInt(episodeId as string, 10);
    const initialIndex = episodes.findIndex(e => e.id === movie.id * 100 + initialEpisodeNum);

    if (initialIndex !== -1) {
        setActiveEpisodeIndex(initialIndex);
    } else if (episodes.length > 0) {
        setActiveEpisodeIndex(0);
    }

    if (containerRef.current && initialEpisodeNum > 1) {
        const itemHeight = containerRef.current.scrollHeight / EPISODE_COUNT;
        containerRef.current.scrollTop = itemHeight * (initialEpisodeNum - 1);
    }
  }, [episodeId, episodes, movie.id]);

  const renderedEpisodes = useMemo(() => {
    const startIndex = Math.max(0, activeEpisodeIndex - Math.floor(RENDER_WINDOW / 2));
    const endIndex = Math.min(episodes.length, startIndex + RENDER_WINDOW);
    return episodes.slice(startIndex, endIndex).map((episode, i) => ({
      episode,
      index: startIndex + i,
    }));
  }, [activeEpisodeIndex, episodes]);


  return (
    <div
      ref={containerRef}
      className="h-full snap-y snap-mandatory overflow-y-scroll overflow-x-hidden no-scrollbar"
    >
      {Array.from({ length: episodes.length }).map((_, index) => {
        const item = renderedEpisodes.find(e => e.index === index);
        const isActive = index === activeEpisodeIndex;

        return (
          <div key={episodes[index].id} className="h-full w-full snap-start relative">
            {item ? (
              <EpisodeItem
                episode={item.episode}
                isActive={isActive}
                onInView={() => {
                  if (activeEpisodeIndex !== index) {
                    setActiveEpisodeIndex(index);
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

function EpisodeItem({
  episode,
  isActive,
  onInView,
}: {
  episode: Movie & { id: number; videoUrl: string, movieId: number };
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
      <ShortsPlayer short={episode} isActive={isActive} />
    </div>
  );
}
