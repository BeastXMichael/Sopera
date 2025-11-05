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
        Hasil Pencarian
      </h1>
      <p className="text-muted-foreground mb-8">
        {results.length > 0
          ? `Menampilkan ${results.length} hasil untuk "${query}"`
          : `Tidak ada hasil untuk "${query}"`}
      </p>

      {results.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
          {results.map((movie) => (
            // isActive is false because we don't want video playback on the search grid
            <MovieCard key={movie.id} movie={movie} isActive={false} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <p className="text-lg font-medium">Coba cari kata kunci lain</p>
          <p className="text-muted-foreground">Saran: "Romantis", "Horor", "2023"</p>
        </div>
      )}
    </div>
  );
}
