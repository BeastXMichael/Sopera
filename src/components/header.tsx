'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Bell, Film, Clapperboard, Search, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Logo from './logo';
import { cn } from '@/lib/utils';
import { SearchSheet } from './search-sheet';
import { NotificationsPopover } from './notifications-popover';

const navItems = [
  { href: '/', label: 'Library', icon: Clapperboard },
  { href: '/shorts', label: 'Shorts', icon: Film },
  { href: '/account', label: 'Akun', icon: User },
];

export default function Header() {
  const pathname = usePathname();
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-40 bg-background/80 backdrop-blur-sm border-b">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            <div className="flex items-center gap-8">
              <Link href="/" className="flex-shrink-0">
                <Logo />
              </Link>
              <nav className="hidden md:flex items-center gap-6">
                {navItems.map((item) => {
                  const isActive =
                    item.href === '/'
                      ? pathname === item.href
                      : pathname.startsWith(item.href);
                  return (
                    <Link
                      key={item.label}
                      href={item.href}
                      className={cn(
                        'text-sm font-medium text-muted-foreground hover:text-foreground transition-colors',
                        isActive && 'text-primary font-semibold'
                      )}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </nav>
            </div>

            <div className="flex items-center gap-2 md:gap-4">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsSearchOpen(true)}
              >
                <Search className="h-5 w-5" />
                <span className="sr-only">Cari</span>
              </Button>
              <NotificationsPopover />
              <div className="hidden md:block">
                 <Link href="/account">
                    <Button variant="outline" size="sm">Akun Saya</Button>
                 </Link>
              </div>
            </div>
          </div>
        </div>
      </header>
      <SearchSheet open={isSearchOpen} onOpenChange={setIsSearchOpen} />
    </>
  );
}
