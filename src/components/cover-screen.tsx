
'use client';

import React from 'react';
import Logo from './logo';
import { Button } from './ui/button';
import { motion } from 'framer-motion';

type CoverScreenProps = {
  onEnter: () => void;
};

export default function CoverScreen({ onEnter }: CoverScreenProps) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-background"
      role="dialog"
      aria-label="Cover screen"
      onClick={onEnter}
    >
      <div className="relative flex flex-col items-center justify-center text-center p-8 overflow-hidden h-full w-full cursor-pointer">
        <div className="absolute inset-0 bg-primary opacity-10 dark:opacity-20"></div>
        <motion.div 
          className="z-10 flex flex-col items-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <Logo className="h-20 w-auto mb-4" />
          <p className="text-lg md:text-xl text-muted-foreground font-medium mb-12 max-w-xs">
            Binge-worthy vertical dramas, made for Indonesian
          </p>
          <motion.div
             animate={{
                scale: [1, 1.05, 1],
              }}
              transition={{
                duration: 2,
                ease: "easeInOut",
                repeat: Infinity,
              }}
          >
            <Button
                size="lg"
                variant="premium"
                className="rounded-full shadow-lg pointer-events-none"
                aria-label="Enter the app"
            >
                Tap to enter
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
