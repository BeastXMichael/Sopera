'use client';

import React from 'react';
import Logo from './logo';
import { Button } from './ui/button';
import { motion } from 'framer-motion';

// For Framer Motion, you would need to run: npm install framer-motion

type CoverScreenProps = {
  onEnter: () => void;
};

export default function CoverScreen({ onEnter }: CoverScreenProps) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-background"
      role="dialog"
      aria-label="Cover screen"
    >
      <div className="relative flex flex-col items-center justify-center text-center p-8 overflow-hidden h-full w-full">
        <div className="absolute inset-0 bg-primary opacity-10 dark:opacity-20"></div>
        <div className="z-10 flex flex-col items-center">
          <Logo className="text-6xl md:text-8xl mb-4" />
          <p className="text-lg md:text-xl text-muted-foreground font-medium mb-12">
            Streaming. Cerita. Emosi.
          </p>
          <Button
            onClick={onEnter}
            size="lg"
            variant="premium"
            className="rounded-full shadow-lg"
            aria-label="Masuk ke aplikasi"
          >
            Ketuk untuk masuk
          </Button>
        </div>
      </div>
    </div>
  );
}
