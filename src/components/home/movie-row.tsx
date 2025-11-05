'use client';

import React, { useState } from 'react';
import type { Movie } from '@/lib/data';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from '@/components/ui/carousel';
import { MovieCard } from './movie-card';

type MovieRowProps = {
  title: string;
  movies: Movie[];
};

export function MovieRow({ title, movies }: MovieRowProps) {
  const [api, setApi] = useState<CarouselApi>();

  return (
    <div className="w-full">
      <h2 className="text-xl font-bold mb-3 px-4">{title}</h2>
      <Carousel setApi={setApi} opts={{ align: 'start', loop: true }}>
        <CarouselContent className="-ml-2">
          {movies.map((movie) => (
            <CarouselItem
              key={movie.id}
              className="pl-4 basis-1/3"
            >
              <MovieCard movie={movie} />
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </div>
  );
}
