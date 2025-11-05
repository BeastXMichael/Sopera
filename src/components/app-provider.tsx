
"use client";

import React, { useState, useEffect } from 'react';
import CoverScreen from './cover-screen';
import Header from './header';
import BottomNav from './bottom-nav';
import { usePathname } from 'next/navigation';
import { AnimatePresence } from 'framer-motion';

function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isEpisodePage = pathname.includes('/episode/');
  const isShortsPage = pathname.includes('/shorts');

  if (isEpisodePage) {
    return <main className="flex-1 h-full overflow-y-auto">{children}</main>;
  }

  return (
    <>
      {!isShortsPage && <Header />}
      <main className={`flex-1 overflow-y-auto ${!isShortsPage ? 'pt-16 pb-14' : 'pb-14'}`}>
        {children}
      </main>
      <BottomNav />
    </>
  );
}

export default function AppProvider({ children }: { children: React.ReactNode }) {
  const [showCover, setShowCover] = useState(true);
  const [isMounted, setIsMounted] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setIsMounted(true);
    const hasVisited = sessionStorage.getItem('sopera_visited');
    if (hasVisited) {
      setShowCover(false);
    }
  }, []);

  const handleEnter = () => {
    sessionStorage.setItem('sopera_visited', 'true');
    setShowCover(false);
  };
  
  if (!isMounted) {
    return <div className="w-full h-screen bg-background" />;
  }
  
  const isEpisodePage = pathname.includes('/episode/');

  return (
    <>
      <AnimatePresence>
        {showCover && <CoverScreen onEnter={handleEnter} />}
      </AnimatePresence>
      
      {!showCover && (
        <div className="flex flex-col h-screen">
            {isEpisodePage ? (
                 <main className="flex-1 h-full overflow-y-auto">{children}</main>
            ) : (
                <AppLayout>{children}</AppLayout>
            )}
        </div>
      )}
    </>
  );
}
