
'use client';

import React from 'react';
import Logo from './logo';
import { Button } from './ui/button';
import { motion } from 'framer-motion';

type CoverScreenProps = {
  onEnter: () => void;
};

const BatikOrnament = ({ className }: { className?: string }) => (
    <svg
      className={className}
      width="100"
      height="100"
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M50 0C77.6142 0 100 22.3858 100 50C100 77.6142 77.6142 100 50 100C22.3858 100 0 77.6142 0 50C0 22.3858 22.3858 0 50 0ZM50 10C72.0914 10 90 27.9086 90 50C90 72.0914 72.0914 90 50 90C27.9086 90 10 72.0914 10 50C10 27.9086 27.9086 10 50 10Z"
        fill="currentColor"
      />
      <path
        d="M50 20C66.5685 20 80 33.4315 80 50C80 66.5685 66.5685 80 50 80C33.4315 80 20 66.5685 20 50C20 33.4315 33.4315 20 50 20ZM50 30C61.0457 30 70 38.9543 70 50C70 61.0457 61.0457 70 50 70C38.9543 70 30 61.0457 30 50C30 38.9543 38.9543 30 50 30Z"
        fill="currentColor"
      />
      <path
        d="M50 40C55.5228 40 60 44.4772 60 50C60 55.5228 55.5228 60 50 60C44.4772 60 40 55.5228 40 50C40 44.4772 44.4772 40 50 40Z"
        fill="currentColor"
      />
    </svg>
  );

const WayangGunungan = ({ className }: { className?: string }) => (
  <svg
    className={className}
    width="80"
    height="120"
    viewBox="0 0 80 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M40 0L0 100H20L30 80H50L60 100H80L40 0Z"
      fill="currentColor"
      fillOpacity="0.8"
    />
    <path
        d="M40 15L15 95H25L32.5 80H47.5L55 95H65L40 15Z"
        fill="black"
      />
     <path
      d="M40 30L25 85H35L37.5 75H42.5L45 85H55L40 30Z"
      fill="currentColor"
      fillOpacity="0.6"
    />
  </svg>
);


export default function CoverScreen({ onEnter }: CoverScreenProps) {
  return (
    <motion.div
      className="relative z-50 flex items-center justify-center bg-black h-full w-full cursor-pointer"
      role="dialog"
      aria-label="Cover screen"
      onClick={onEnter}
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
    >
      <div className="relative flex flex-col items-center justify-center text-center p-8 overflow-hidden h-full w-full">
         <motion.div 
            className="absolute top-4 left-4 text-primary/20"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
        >
            <BatikOrnament />
        </motion.div>
        <motion.div 
            className="absolute bottom-4 right-4 text-primary/20"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
        >
            <WayangGunungan />
        </motion.div>
         <motion.div 
            className="absolute bottom-1/3 left-4 text-primary/10 transform -rotate-45"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.5, delay: 0.6 }}
        >
            <BatikOrnament className="w-20 h-20"/>
        </motion.div>
         <motion.div 
            className="absolute top-1/4 right-4 text-primary/10 transform rotate-45"
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.5, delay: 0.8 }}
        >
            <WayangGunungan className="w-16 h-24"/>
        </motion.div>

        <motion.div 
          className="z-10 flex flex-col items-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <Logo className="h-auto w-11/12 mb-6" />
          <p className="text-lg md:text-xl text-white/70 font-medium italic mb-12 max-w-xs">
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
                className="rounded-full shadow-lg pointer-events-none bg-primary/20 hover:bg-primary/30 text-white"
                aria-label="Enter the app"
            >
                Tap to enter
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
}
