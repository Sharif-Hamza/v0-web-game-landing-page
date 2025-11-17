'use client';

import { motion } from 'framer-motion';
import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';
import { DottedSurface } from '@/components/ui/dotted-surface';
import { EarthGlobe } from '@/components/ui/earth-globe';
import { LandingButtons } from '@/components/landing-buttons';

export default function Home() {
  const { setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setTheme('light');
  }, [setTheme]);

  if (!mounted) return null;

  return (
    <main className="relative w-full h-screen overflow-hidden">
      <DottedSurface />
      <EarthGlobe />

      <motion.div
        className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-12 pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <motion.h1
          className="text-5xl md:text-7xl font-bold text-white text-center text-balance drop-shadow-2xl max-w-4xl"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          WORLD GUESSER — ONLINE MULTIPLAYER
        </motion.h1>

        <div className="pointer-events-auto">
          <LandingButtons />
        </div>
      </motion.div>
    </main>
  );
}
