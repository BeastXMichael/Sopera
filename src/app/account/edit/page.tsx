'use client';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { user, getImageById } from '@/lib/data';
import { getImageUrl } from '@/lib/utils';
import { useRouter } from 'next/navigation';
import React, { useState } from 'react';

export default function EditProfilePage() {
  const router = useRouter();
  const { toast } = useToast();
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
  const avatar = getImageUrl(user.avatarImageId);

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setAvatarPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Here you would typically handle form submission, e.g., API call
    toast({
      title: 'Profil Diperbarui',
      description: 'Informasi profil Anda telah berhasil disimpan.',
    });
    router.push('/account');
  };

  return (
    <div className="container mx-auto max-w-2xl py-8">
      <h1 className="text-3xl font-bold mb-8 text-center">Ubah Profil</h1>
      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="flex flex-col items-center space-y-4">
          <Avatar className="w-32 h-32 border-4 border-background shadow-lg">
            <AvatarImage src={avatarPreview || avatar.src} alt={user.name} data-ai-hint={avatar.hint} />
            <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div className="text-center">
            <Label htmlFor="avatar-upload" className="text-primary cursor-pointer hover:underline">
              Ubah Foto Profil
            </Label>
            <Input
              id="avatar-upload"
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleAvatarChange}
            />
             <p className="text-xs text-muted-foreground mt-1">JPG, PNG. Ukuran maks 2MB.</p>
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="username">Nama Pengguna</Label>
          <Input id="username" defaultValue={user.name} />
        </div>

        <div className="space-y-2">
          <Label htmlFor="email">Alamat Email</Label>
          <Input id="email" type="email" defaultValue={user.email} />
        </div>
        
        <div className="flex justify-end gap-4 pt-4">
            <Button type="button" variant="outline" onClick={() => router.back()}>
                Batal
            </Button>
            <Button type="submit">Simpan</Button>
        </div>
      </form>
    </div>
  );
}
