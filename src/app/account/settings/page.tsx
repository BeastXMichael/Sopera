'use client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function GeneralSettingsPage() {
    const router = useRouter();
    const { toast } = useToast();

    // Add state for each setting
    const [language, setLanguage] = useState('id');
    const [theme, setTheme] = useState('light');
    const [autoQuality, setAutoQuality] = useState(true);
    const [notifications, setNotifications] = useState(true);

    const handleSave = () => {
        // Here you would typically save the settings to a backend or local storage
        console.log({ language, theme, autoQuality, notifications });
        
        toast({
            title: "Pengaturan Disimpan",
            description: "Pengaturan umum Anda telah diperbarui."
        });
        router.push('/account');
    }

  return (
    <div className="container mx-auto max-w-2xl py-8">
        <h1 className="text-3xl font-bold mb-8 text-center">Pengaturan Umum</h1>
      <Card>
          <CardHeader>
              <CardTitle>Preferensi</CardTitle>
              <CardDescription>Sesuaikan pengalaman Sopera Anda.</CardDescription>
          </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between space-x-4">
            <Label htmlFor="language" className="font-medium">
              Bahasa
            </Label>
            <Select value={language} onValueChange={setLanguage}>
              <SelectTrigger id="language" className="w-[180px]">
                <SelectValue placeholder="Pilih bahasa" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="id">Bahasa Indonesia</SelectItem>
                <SelectItem value="en">English</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-center justify-between space-x-4">
            <Label htmlFor="theme" className="font-medium">
              Tema
            </Label>
            <Select value={theme} onValueChange={setTheme}>
              <SelectTrigger id="theme" className="w-[180px]">
                <SelectValue placeholder="Pilih tema" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="light">Terang</SelectItem>
                <SelectItem value="dark">Gelap</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-center justify-between space-x-4">
            <div className="space-y-1">
                <Label htmlFor="auto-quality" className="font-medium">Kualitas Video Otomatis</Label>
                <p className="text-xs text-muted-foreground">Sesuaikan kualitas berdasarkan koneksi internet.</p>
            </div>
            <Switch id="auto-quality" checked={autoQuality} onCheckedChange={setAutoQuality} />
          </div>
          <div className="flex items-center justify-between space-x-4">
             <div className="space-y-1">
                <Label htmlFor="notifications" className="font-medium">Notifikasi</Label>
                <p className="text-xs text-muted-foreground">Terima pembaruan tentang konten baru.</p>
            </div>
            <Switch id="notifications" checked={notifications} onCheckedChange={setNotifications} />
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
