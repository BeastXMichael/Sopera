
"use client";

import React, { useState, useEffect } from 'react';
import CoverScreen from './cover-screen';
import Header from './header';
import BottomNav from './bottom-nav';
import { usePathname } from 'next/navigation';
import { AnimatePresence } from 'framer-motion';

function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const showBottomNav = !pathname.includes('/episode/');
  
  return (
    <div className="relative flex flex-col h-full">
      <Header />
      <main className="flex-1 overflow-y-auto pt-14 pb-14">
        {children}
      </main>
      {showBottomNav && <BottomNav />}
    </div>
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
  
  const isPlayerPage = pathname.includes('/episode/') || pathname.includes('/shorts');

  return (
    <>
      <AnimatePresence>
        {showCover && <CoverScreen onEnter={handleEnter} />}
      </AnimatePresence>
      
      {!showCover && (
        <div className="h-full w-full">
            {isPlayerPage ? (
                 <main className="h-full">{children}</main>
            ) : (
                <AppLayout>{children}</AppLayout>
            )}
        </div>
      )}
    </>
  );
}
