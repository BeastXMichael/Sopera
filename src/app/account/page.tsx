
'use client';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { user, getImageById } from '@/lib/data';
import { getImageUrl } from '@/lib/utils';
import {
  ChevronRight,
  CreditCard,
  Heart,
  HelpCircle,
  Info,
  LogOut,
  Pen,
  Settings,
  Shield,
  Star,
} from 'lucide-react';
import Link from 'next/link';
import React, { useState } from 'react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';

const menuSections = [
  {
    title: 'Langganan',
    items: [
      {
        label: 'Paket Premium',
        icon: Star,
        href: '/account/premium',
        badge: 'Aktif',
      },
    ],
  },
  {
    title: 'Pengaturan',
    items: [
      { label: 'Pengaturan Umum', icon: Settings, href: '/account/settings' },
      {
        label: 'Privasi & Keamanan',
        icon: Shield,
        href: '/account/privacy',
      },
      { label: 'Pembayaran', icon: CreditCard, href: '/account/payment' },
      { label: 'Tentang Aplikasi', icon: Info, href: '/account/about' },
      {
        label: 'Bantuan & Dukungan',
        icon: HelpCircle,
        href: '/account/help',
      },
    ],
  },
  {
    title: 'Lainnya',
    items: [{ label: 'Keluar', icon: LogOut, href: '#logout' }],
  },
];

const AccountMenuItem = ({
  item,
  onClick,
}: {
  item: {
    label: string;
    icon: React.ElementType;
    href: string;
    badge?: string;
  };
  onClick?: (e: React.MouseEvent) => void;
}) => (
  <Link href={item.href} passHref>
    <div
      onClick={onClick}
      className="flex items-center p-4 hover:bg-muted/50 rounded-lg transition-colors cursor-pointer"
    >
      <item.icon className="w-5 h-5 mr-4 text-muted-foreground" />
      <span className="flex-grow font-medium">{item.label}</span>
      {item.badge && <Badge variant="premium">{item.badge}</Badge>}
      <ChevronRight className="w-5 h-5 ml-4 text-muted-foreground" />
    </div>
  </Link>
);

export default function AccountPage() {
  const avatar = getImageUrl(user.avatarImageId);
  const [showLogoutDialog, setShowLogoutDialog] = useState(false);
  const router = useRouter();
  const { toast } = useToast();

  const handleLogoutClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setShowLogoutDialog(true);
  };

  const handleLogoutConfirm = () => {
    setShowLogoutDialog(false);
    toast({
      title: 'Anda Telah Keluar',
      description: 'Sampai jumpa lagi!',
    });
    // Here you would typically redirect to a login page
    // For now, we'll just go to the homepage
    router.push('/');
  };

  return (
    <>
      <div className="container mx-auto max-w-3xl py-8 px-4">
        <header className="flex items-center gap-4 md:gap-6 mb-8">
          <Avatar className="w-20 h-20 md:w-24 md:h-24 border-4 border-background shadow-md">
            <AvatarImage
              src={avatar.src}
              alt={user.name}
              data-ai-hint={avatar.hint}
            />
            <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div className="flex-grow">
            <div className="flex items-center gap-4">
              <h1 className="text-2xl md:text-3xl font-bold">{user.name}</h1>
              <Link href="/account/edit">
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <Pen className="h-4 w-4" />
                  <span className="sr-only">Ubah profil</span>
                </Button>
              </Link>
            </div>
            <p className="text-muted-foreground">{user.email}</p>
          </div>
        </header>

        <main className="space-y-8">
          {menuSections.map((section) => (
            <Card key={section.title}>
              <div className="p-2">
                <h2 className="p-2 text-xs font-semibold uppercase text-muted-foreground tracking-wider">
                  {section.title}
                </h2>
                <div>
                  {section.items.map((item) => (
                    <AccountMenuItem
                      key={item.label}
                      item={item}
                      onClick={item.href === '#logout' ? handleLogoutClick : undefined}
                    />
                  ))}
                </div>
              </div>
            </Card>
          ))}
        </main>
      </div>

      <AlertDialog open={showLogoutDialog} onOpenChange={setShowLogoutDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Apakah Anda yakin ingin keluar?</AlertDialogTitle>
            <AlertDialogDescription>
              Anda akan perlu masuk kembali untuk mengakses konten dan preferensi Anda.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Batal</AlertDialogCancel>
            <AlertDialogAction onClick={handleLogoutConfirm}>
              Keluar
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
