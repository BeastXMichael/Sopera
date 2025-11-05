
'use client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { useToast } from '@/hooks/use-toast';
import { ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function PrivacySettingsPage() {
    const router = useRouter();
    const { toast } = useToast();

    const [isPrivate, setIsPrivate] = useState(false);
    const [showActivity, setShowActivity] = useState(true);
    const [allowDm, setAllowDm] = useState(true);

    const handleSave = () => {
        toast({
            title: "Pengaturan Disimpan",
            description: "Pengaturan privasi Anda telah diperbarui."
        });
        router.push('/account');
    }

  return (
    <div className="container mx-auto max-w-2xl py-8">
        <div className="relative flex items-center justify-center mb-8">
            <Button variant="ghost" size="icon" className="absolute left-0" onClick={() => router.back()}>
                <ArrowLeft className="h-6 w-6" />
            </Button>
            <h1 className="text-2xl font-bold text-center">Privasi & Keamanan</h1>
        </div>
      <Card>
          <CardHeader>
              <CardTitle>Pengaturan Privasi Akun</CardTitle>
              <CardDescription>Kontrol informasi yang Anda bagikan.</CardDescription>
          </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between space-x-4">
            <div className="space-y-1">
                <Label htmlFor="private-account" className="font-medium">Akun Privat</Label>
                <p className="text-xs text-muted-foreground">Jika diaktifkan, hanya pengikut Anda yang dapat melihat aktivitas Anda.</p>
            </div>
            <Switch id="private-account" checked={isPrivate} onCheckedChange={setIsPrivate} />
          </div>
          <div className="flex items-center justify-between space-x-4">
            <div className="space-y-1">
                <Label htmlFor="show-activity" className="font-medium">Tampilkan Status Aktivitas</Label>
                <p className="text-xs text-muted-foreground">Izinkan akun yang Anda ikuti untuk melihat saat Anda aktif.</p>
            </div>
            <Switch id="show-activity" checked={showActivity} onCheckedChange={setShowActivity} />
          </div>
           <div className="flex items-center justify-between space-x-4">
            <div className="space-y-1">
                <Label htmlFor="allow-dm" className="font-medium">Izinkan Pesan Langsung</Label>
                <p className="text-xs text-muted-foreground">Kontrol siapa yang dapat mengirimi Anda pesan langsung.</p>
            </div>
            <Switch id="allow-dm" checked={allowDm} onCheckedChange={setAllowDm} />
          </div>
          <div className="flex items-center justify-between space-x-4 pt-4 border-t">
            <div className="space-y-1">
                <Label className="font-medium">Otentikasi Dua Faktor</Label>
                <p className="text-xs text-muted-foreground">Tambahkan lapisan keamanan ekstra pada akun Anda.</p>
            </div>
            <Button variant="outline">Aktifkan</Button>
          </div>
        </CardContent>
      </Card>
      <div className="flex justify-end gap-4 mt-8">
            <Button variant="outline" onClick={() => router.back()}>
                Batal
            </Button>
            <Button onClick={handleSave}>Simpan</Button>
        </div>
    </div>
  );
}
