'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Check, X, ArrowLeft, Star } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { cn } from '@/lib/utils';

const features = [
    { name: 'Nonton Konten', free: 'Terbatas', premium: 'Semua Konten Eksklusif', icon: true },
    { name: 'Episode per Hari', free: '5 Episode', premium: 'Tanpa Batas', icon: true },
    { name: 'Bebas Iklan', free: false, premium: true, icon: false },
    { name: 'Lencana Premium', free: false, premium: true, icon: false },
    { name: 'Kualitas Video', free: 'Standar (480p)', premium: 'Full HD (1080p)', icon: true },
    { name: 'Dukungan Prioritas', free: false, premium: true, icon: false },
];

export default function PremiumPage() {
  const router = useRouter();

  const plans = [
    {
      name: 'Gratis',
      price: 'Rp 0',
      description: 'Coba Sopera dengan batasan fitur.',
      isCurrent: true,
      isPremium: false,
      cta: 'Paket Anda Saat Ini'
    },
    {
      name: 'Premium',
      price: 'Rp 19.000',
      priceDetail: '/ bulan',
      description: 'Nikmati semua fitur terbaik Sopera.',
      isCurrent: false,
      isPremium: true,
      cta: 'Pilih Paket Premium'
    }
  ];

  return (
    <div className="container mx-auto max-w-3xl py-8 px-4 flex flex-col h-full">
      <div className="relative flex items-center justify-center mb-6">
        <Button variant="ghost" size="icon" className="absolute left-0" onClick={() => router.back()}>
          <ArrowLeft className="h-6 w-6" />
        </Button>
        <h1 className="text-2xl font-bold">Langganan Sopera</h1>
      </div>
      
      <p className="text-center text-muted-foreground mb-8">
        Pilih paket yang paling sesuai untuk pengalaman menonton terbaik Anda.
      </p>

      <div className="grid grid-cols-1 gap-6">
        {plans.map((plan) => (
          <Card key={plan.name} className={cn(
            "flex flex-col",
            plan.isPremium && "border-primary border-2 shadow-lg shadow-primary/20 relative"
          )}>
            {plan.isPremium && (
                <div className="absolute -top-4 right-4 bg-primary text-primary-foreground px-3 py-1 text-sm font-bold rounded-full flex items-center gap-1 shadow-md">
                    <Star className="w-4 h-4" />
                    Paling Populer
                </div>
            )}
            <CardHeader className="text-center">
              <CardTitle className={cn("text-2xl font-bold", plan.isPremium && "text-primary")}>{plan.name}</CardTitle>
              <div className="flex items-baseline justify-center gap-1">
                 <p className="text-4xl font-extrabold">{plan.price}</p>
                 {plan.priceDetail && <p className="text-muted-foreground">{plan.priceDetail}</p>}
              </div>
              <CardDescription>{plan.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col flex-grow">
                <ul className="space-y-4 mb-8 flex-grow">
                    {features.map((feature) => {
                        const hasFeature = plan.isPremium ? feature.premium : feature.free;
                        const isBoolean = typeof hasFeature === 'boolean';
                        return (
                            <li key={feature.name} className="flex items-center gap-3">
                                {isBoolean ? (
                                    hasFeature ? <Check className="w-5 h-5 text-green-500" /> : <X className="w-5 h-5 text-muted-foreground" />
                                ) : (
                                    <Check className="w-5 h-5 text-green-500" />
                                )}
                                <span className="flex-grow">{feature.name}</span>
                                <span className="text-right font-medium">{isBoolean ? '' : hasFeature}</span>
                            </li>
                        );
                    })}
                </ul>
              <Button 
                className="w-full mt-auto" 
                size="lg"
                variant={plan.isPremium ? 'default' : 'outline'}
                disabled={plan.isCurrent}
              >
                {plan.cta}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
