"use client";

import React, { useState, useEffect } from 'react';
import CoverScreen from './cover-screen';
import Header from './header';
import BottomNav from './bottom-nav';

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
    return (
      <div className="flex justify-center items-center min-h-screen bg-black">
        <div className="w-full max-w-sm h-screen bg-background" />
      </div>
    );
  }

  if (showCover) {
    return <CoverScreen onEnter={handleEnter} />;
  }

  return (
    <div className="flex flex-col h-screen">
      <Header />
      <main className="flex-1 pt-16 md:pt-20 overflow-y-auto">{children}</main>
      <BottomNav />
    </div>
  );
}
