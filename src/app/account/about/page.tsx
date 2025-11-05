
'use client';
import Logo from '@/components/logo';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { ArrowLeft, FileText, Shield } from 'lucide-react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function AboutPage() {
    const router = useRouter();

  return (
    <div className="container mx-auto max-w-2xl py-8 flex flex-col h-full">
        <div className="relative flex items-center justify-center mb-8">
            <Button variant="ghost" size="icon" className="absolute left-0" onClick={() => router.back()}>
                <ArrowLeft className="h-6 w-6" />
            </Button>
            <h1 className="text-2xl font-bold text-center">About CineScroll</h1>
        </div>

      <div className="flex-grow flex flex-col items-center justify-center text-center">
          <Logo className="h-24 w-auto mb-4" />
          <h2 className="text-lg font-semibold">CineScroll Version 1.0.0</h2>
          <p className="text-muted-foreground mt-2 max-w-md">
            Binge-worthy vertical dramas, made for Indonesian. Enjoy thousands of hours of quality films and drama series, directly from talented local filmmakers.
          </p>
      </div>

      <div className="flex-shrink-0 space-y-2">
          <Separator />
          <Link href="/terms-of-service" passHref>
            <div className="flex items-center p-3 hover:bg-muted/50 rounded-lg transition-colors cursor-pointer">
                <FileText className="w-5 h-5 mr-4 text-muted-foreground" />
                <span className="font-medium">Terms of Service</span>
            </div>
          </Link>
          <Link href="/privacy-policy" passHref>
             <div className="flex items-center p-3 hover:bg-muted/50 rounded-lg transition-colors cursor-pointer">
                <Shield className="w-5 h-5 mr-4 text-muted-foreground" />
                <span className="font-medium">Privacy Policy</span>
            </div>
          </Link>
      </div>
       <p className="text-xs text-muted-foreground text-center mt-6">
            © {new Date().getFullYear()} CineScroll. All Rights Reserved.
        </p>
    </div>
  );
}
