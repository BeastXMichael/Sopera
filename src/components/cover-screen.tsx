
'use client';

import React from 'react';
import Logo from './logo';
import { Button } from './ui/button';
import { motion } from 'framer-motion';

type CoverScreenProps = {
  onEnter: () => void;
};

const Particles = () => {
    const particleCount = 50;
    const particles = Array.from({ length: particleCount }).map((_, i) => {
        const size = Math.random() * 5 + 1;
        const duration = Math.random() * 5 + 5;
        const delay = Math.random() * 5;
        const x = Math.random() * 100;
        const yStart = 110;
        const yEnd = -10;

        return (
            <motion.div
                key={i}
                className="absolute rounded-full bg-primary/20"
                style={{
                    width: size,
                    height: size,
                    left: `${x}%`,
                }}
                initial={{ y: `${yStart}%`, opacity: 0 }}
                animate={{ y: `${yEnd}%`, opacity: [0, 1, 0] }}
                transition={{
                    duration,
                    delay,
                    repeat: Infinity,
                    ease: 'linear',
                }}
            />
        );
    });
    return <div className="absolute inset-0 overflow-hidden">{particles}</div>;
}


export default function CoverScreen({ onEnter }: CoverScreenProps) {
  return (
    <div
      className="relative z-50 flex items-center justify-center bg-background h-full w-full"
      role="dialog"
      aria-label="Cover screen"
      onClick={onEnter}
    >
      <div className="relative flex flex-col items-center justify-center text-center p-8 overflow-hidden h-full w-full cursor-pointer">
        <Particles />
        <div className="absolute inset-0 bg-primary opacity-5 dark:opacity-10"></div>
        
        <motion.div 
          className="z-10 flex flex-col items-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <Logo className="h-24 w-auto mb-6" />
          <p className="text-lg md:text-xl text-muted-foreground font-medium italic mb-12 max-w-xs">
            "Binge-worthy vertical dramas, made for Indonesian"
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
