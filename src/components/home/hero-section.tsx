import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { getImageUrl } from '@/lib/utils';
import { Info, Play } from 'lucide-react';

export function HeroSection() {
  const heroImage = getImageUrl('hero-cinta-musim-hujan');
  return (
    <div className="relative w-full h-[50vh]">
      <Image
        src={heroImage.src}
        alt="Hero background image"
        fill
        className="object-cover"
        priority
        data-ai-hint={heroImage.hint}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-background via-background/20 to-transparent" />
      
      <div className="relative z-10 flex flex-col justify-end h-full p-4 md:p-6 lg:p-8">
        <div className="max-w-xl">
          <h1 className="text-3xl md:text-4xl font-extrabold text-foreground mb-2">
            Cinta di Musim Hujan
          </h1>
          <p className="text-xs md:text-sm text-muted-foreground mb-4 line-clamp-3">
            Kisah romantis tentang dua insan yang dipertemukan saat musim
            hujan. Drama romantis yang penuh dengan konflik dan perasaan
            mendalam.
          </p>
          <div className="flex items-center gap-2">
            <Button size="sm" className="rounded-full">
              <Play className="mr-2 h-4 w-4 fill-current" /> Putar
            </Button>
            <Button size="sm" variant="outline" className="rounded-full">
              <Info className="mr-2 h-4 w-4" /> Info
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
