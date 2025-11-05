"use client";

import React, { useState, useEffect } from 'react';
import CoverScreen from './cover-screen';
import Header from './header';
import BottomNav from './bottom-nav';
import { usePathname } from 'next/navigation';
import { AnimatePresence } from 'framer-motion';

function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isPlayerPage = pathname.includes('/episode/');

  if (isPlayerPage) {
    return <main className="flex-1 h-full overflow-y-auto">{children}</main>;
  }

  return (
    <>
      <Header />
      <main className="flex-1 pt-24 overflow-y-auto pb-16">{children}</main>
      <BottomNav />
    </>
  );
}

export default function AppProvider({ children }: { children: React.ReactNode }) {
  const [showCover, setShowCover] = useState(true);
  const [isMounted, setIsMounted] = useState(false);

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

  return (
    <>
      <AnimatePresence>
        {showCover && <CoverScreen onEnter={handleEnter} />}
      </AnimatePresence>
      
      {!showCover && (
        <div className="flex flex-col h-screen">
          <AppLayout>{children}</AppLayout>
        </div>
      )}
    </>
  );
}
