'use client';

import React, { useState, useEffect } from 'react';
import type { Movie } from '@/lib/data';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from '@/components/ui/carousel';
import { MovieCard } from './movie-card';

type MovieRowProps = {
  title: string;
  movies: Movie[];
};

export function MovieRow({ title, movies }: MovieRowProps) {
  const [api, setApi] = useState<CarouselApi>();
  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => {
    if (!api) {
      return;
    }

    const onSelect = () => {
      setSelectedIndex(api.selectedScrollSnap());
    };

    api.on('select', onSelect);
    api.on('reInit', onSelect);

    // Set initial state
    onSelect();

    return () => {
      api.off('select', onSelect);
      api.off('reInit', onSelect);
    };
  }, [api]);

  return (
    <div className="w-full">
      <h2 className="text-xl font-bold mb-3 px-4">{title}</h2>
      <Carousel setApi={setApi} opts={{ align: 'start', loop: true }}>
        <CarouselContent className="-ml-2">
          {movies.map((movie, index) => (
            <CarouselItem
              key={movie.id}
              className="pl-4 basis-1/3"
            >
              <MovieCard movie={movie} isActive={index === selectedIndex} />
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </div>
  );
}
