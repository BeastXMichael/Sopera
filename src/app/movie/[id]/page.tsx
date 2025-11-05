'use client';

import { movies } from '@/lib/data';
import { getImageUrl } from '@/lib/utils';
import { notFound, useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowLeft, ChevronRight, Play } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';

export default function MovieDetailPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const movie = movies.find((m) => m.id === Number(params.id));

  if (!movie) {
    notFound();
  }

  const poster = getImageUrl(movie.posterImageId);
  const episodes = Array.from({ length: 50 }, (_, i) => i + 1);

  return (
    <div className="flex flex-col h-full">
      <div className="relative h-64 w-full">
        <div className="absolute top-4 left-4 z-20">
            <Button variant="ghost" size="icon" onClick={() => router.back()} className="bg-black/30 hover:bg-black/50 text-white rounded-full">
                <ArrowLeft className="h-6 w-6" />
            </Button>
        </div>
        <Image
          src={poster.src}
          alt={movie.title}
          fill
          className="object-cover"
          priority
          data-ai-hint={poster.hint}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
      </div>

      <div className="flex-1 p-4 -mt-16 z-10">
        <h1 className="text-3xl font-extrabold mb-2">{movie.title}</h1>
        <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
          <span>{movie.year}</span>
          <span>{movie.genre}</span>
          <span>{movie.duration}</span>
        </div>
        <p className="text-sm mb-6">{movie.description}</p>
        
        <Link href={`/movie/${movie.id}/episode/1`}>
            <Button className="w-full" size="lg">
                <Play className="mr-2 h-5 w-5 fill-current" /> Play Episode 1
            </Button>
        </Link>
      </div>

       <div className="flex-shrink-0 px-4 pb-4">
        <h2 className="text-lg font-bold mb-3">Episodes</h2>
        <ScrollArea className="h-48 w-full rounded-md border">
           <div className="p-2">
            {episodes.map((episodeNum) => (
                <Link key={episodeNum} href={`/movie/${movie.id}/episode/${episodeNum}`}>
                    <div className="flex items-center p-3 hover:bg-muted/50 rounded-lg transition-colors cursor-pointer">
                        <span className="font-medium flex-grow">Episode {episodeNum}</span>
                        <ChevronRight className="h-5 w-5 text-muted-foreground" />
                    </div>
                </Link>
            ))}
           </div>
        </ScrollArea>
      </div>
    </div>
  );
}
