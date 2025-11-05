"use client";

import React, { useState, useEffect } from 'react';
import CoverScreen from './cover-screen';
import Header from './header';
import BottomNav from './bottom-nav';
import { usePathname } from 'next/navigation';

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

  const isPlayerPage = pathname.includes('/episode/');
  const isShortsPage = pathname === '/shorts';

  if (!isMounted) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-black">
        <div className="w-full max-w-sm h-screen bg-background" />
      </div>
    );
  }

  if (showCover) {
    return <CoverScreen onEnter={handleEnter} />;
  }
  
  if (isPlayerPage) {
    return (
      <div className="flex flex-col h-screen">
        <main className="flex-1 overflow-y-auto pb-16">{children}</main>
        <BottomNav />
      </div>
    );
  }

  if (isShortsPage) {
    return (
        <div className="flex flex-col h-screen">
            <Header />
            <main className="flex-1 pt-16 md:pt-20 overflow-y-auto pb-16">{children}</main>
            <BottomNav />
        </div>
    );
  }

  return (
    <div className="flex flex-col h-screen">
      <Header />
      <main className="flex-1 pt-16 md:pt-20 overflow-y-auto pb-16">{children}</main>
      <BottomNav />
    </div>
  );
}
