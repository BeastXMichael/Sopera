import { HeroSection } from '@/components/home/hero-section';
import { MovieRow } from '@/components/home/movie-row';
import { getMoviesByGenre, genres } from '@/lib/data';

export default function Home() {
  return (
    <div className="flex flex-col space-y-4">
      <HeroSection />

      <div className="flex flex-col space-y-6 pb-16">
        <MovieRow
          title="For You"
          movies={getMoviesByGenre('For You', 8)}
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
