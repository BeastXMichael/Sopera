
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
  { href: '/account', label: 'Account', icon: User },
];

function HeaderComponent() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-40 bg-background/80 backdrop-blur-sm border-b w-full max-w-sm mx-auto">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-8">
              <Link href="/" className="flex-shrink-0">
                <Logo className="h-20" />
              </Link>
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsSearchOpen(true)}
              >
                <Search className="h-5 w-5" />
                <span className="sr-only">Search</span>
              </Button>
              <NotificationsPopover />
            </div>
          </div>
        </div>
      </header>
      <SearchSheet open={isSearchOpen} onOpenChange={setIsSearchOpen} />
    </>
  );
}

const Header = React.memo(HeaderComponent);
export default Header;
