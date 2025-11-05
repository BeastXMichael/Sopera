
'use client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { ArrowLeft, CreditCard, Receipt } from 'lucide-react';
import { useRouter } from 'next/navigation';
import React from 'react';

export default function PaymentPage() {
    const router = useRouter();
    const billingHistory = [
        { id: 'inv-001', date: '1 Juni 2024', amount: 'Rp 19.000', plan: 'Premium Bulanan' },
        { id: 'inv-002', date: '1 Mei 2024', amount: 'Rp 19.000', plan: 'Premium Bulanan' },
        { id: 'inv-003', date: '1 April 2024', amount: 'Rp 19.000', plan: 'Premium Bulanan' },
    ];

  return (
    <div className="container mx-auto max-w-2xl py-8">
        <div className="relative flex items-center justify-center mb-8">
            <Button variant="ghost" size="icon" className="absolute left-0" onClick={() => router.back()}>
                <ArrowLeft className="h-6 w-6" />
            </Button>
            <h1 className="text-2xl font-bold text-center">Pembayaran</h1>
        </div>

      <div className="space-y-8">
        <Card>
          <CardHeader>
              <CardTitle>Metode Pembayaran</CardTitle>
              <CardDescription>Metode pembayaran utama Anda untuk langganan.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center space-x-4">
                <CreditCard className="h-8 w-8 text-muted-foreground" />
                <div className="flex-grow">
                    <p className="font-medium">Visa •••• 1234</p>
                    <p className="text-sm text-muted-foreground">Berakhir pada 12/26</p>
                </div>
                <Button variant="outline">Ubah</Button>
            </div>
          </CardContent>
        </Card>
        
        <Card>
            <CardHeader>
              <CardTitle>Riwayat Tagihan</CardTitle>
              <CardDescription>Lihat riwayat pembayaran langganan Anda.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    {billingHistory.map((item, index) => (
                        <React.Fragment key={item.id}>
                            <div className="flex justify-between items-center">
                                <div className="space-y-1">
                                    <p className="font-medium">{item.plan}</p>
                                    <p className="text-sm text-muted-foreground">{item.date}</p>
                                </div>
                                <div className="text-right">
                                    <p className="font-semibold">{item.amount}</p>
                                    <a href="#" className="text-sm text-primary hover:underline">Lihat Invoice</a>
                                </div>
                            </div>
                            {index < billingHistory.length - 1 && <Separator />}
                        </React.Fragment>
                    ))}
                </div>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
