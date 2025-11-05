import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { getImageUrl } from '@/lib/utils';
import { Play } from 'lucide-react';

const shorts = [
    { id: 'short-form-1', user: '@cerita_kita', likes: '1.2M' },
    { id: 'short-form-2', user: '@dapur_asyik', likes: '890K' },
    { id: 'short-form-3', user: '@kucing_lucu', likes: '2.5M' },
    { id: 'short-form-4', user: '@jalan_jalan', likes: '500K' },
];

export default function ShortsPage() {
  return (
    <div className="container mx-auto max-w-md py-8 px-2 text-center">
       <h1 className="text-3xl font-bold mb-2">Shorts</h1>
       <p className="text-muted-foreground mb-8">Tonton cuplikan dan momen seru di sini. Segera hadir!</p>

      <div className="relative h-[70vh] w-full max-w-sm mx-auto overflow-hidden rounded-2xl">
        <div className="absolute inset-0 flex flex-col gap-4 p-2 animate-pulse">
            {shorts.map(item => {
                const image = getImageUrl(item.id);
                return (
                    <Card key={item.id} className="w-full h-1/3 flex-shrink-0 relative overflow-hidden">
                        <Image src={image.src} alt="Short video thumbnail" fill className="object-cover" data-ai-hint={image.hint} />
                         <div className="absolute inset-0 bg-black/30" />
                         <div className="absolute bottom-2 left-2 text-white text-left">
                            <p className="font-bold text-sm">{item.user}</p>
                            <p className="text-xs flex items-center"><Play className="w-3 h-3 mr-1 fill-white"/>{item.likes}</p>
                         </div>
                    </Card>
                )
            })}
        </div>
        <div className="absolute inset-0 bg-background/50 backdrop-blur-sm flex items-center justify-center">
            <div className="bg-background/80 p-6 rounded-lg shadow-xl">
                 <h2 className="text-xl font-bold">Fitur Shorts Segera Hadir</h2>
                 <p className="text-muted-foreground">Nantikan pengalaman video vertikal baru!</p>
            </div>
        </div>
      </div>
    </div>
  );
}
