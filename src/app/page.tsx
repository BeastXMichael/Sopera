import { HeroSection } from '@/components/home/hero-section';
import { MovieRow } from '@/components/home/movie-row';
import { getMoviesByGenre, genres } from '@/lib/data';

export default function Home() {
  return (
    <div className="flex flex-col space-y-4 md:space-y-8">
      <HeroSection />

      <div className="flex flex-col space-y-6 md:space-y-12 px-4 md:px-8 lg:px-12 pb-16">
        <MovieRow
          title="Untuk Kamu"
          movies={getMoviesByGenre('Untuk Kamu', 8)}
        />
        {genres.map((genre) => (
          <MovieRow
            key={genre}
            title={genre}
            movies={getMoviesByGenre(genre, 8)}
          />
        ))}
      </div>
    </div>
  );
}
