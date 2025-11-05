import { MovieCard } from '@/components/home/movie-card';
import { searchMovies } from '@/lib/data';
import React from 'react';

type SearchPageProps = {
  searchParams: {
    q?: string;
  };
};

export default function SearchPage({ searchParams }: SearchPageProps) {
  const query = searchParams.q || '';
  const results = searchMovies(query);

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold mb-2">
        Search Results
      </h1>
      <p className="text-muted-foreground mb-8">
        {results.length > 0
          ? `Showing ${results.length} results for "${query}"`
          : `No results for "${query}"`}
      </p>

      {results.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
          {results.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <p className="text-lg font-medium">Try searching for another keyword</p>
          <p className="text-muted-foreground">Suggestions: "Romance", "Horror", "2023"</p>
        </div>
      )}
    </div>
  );
}
