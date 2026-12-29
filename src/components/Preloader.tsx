import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { onImageError } from '../lib/imgFallback';

interface PreloaderProps {
  onComplete: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [isDone, setIsDone] = useState(false);
  const onCompleteRef = useRef(onComplete);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    let doneTimeout: number | undefined;
    let completeTimeout: number | undefined;

    const timer = window.setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          window.clearInterval(timer);
          doneTimeout = window.setTimeout(() => {
            setIsDone(true);
            completeTimeout = window.setTimeout(() => {
              onCompleteRef.current();
            }, shouldReduceMotion ? 220 : 620);
          }, 180);
          return 100;
        }
        const diff = prev < 65 ? Math.floor(Math.random() * 10) + 6 : Math.floor(Math.random() * 12) + 5;
        return Math.min(prev + diff, 100);
      });
    }, 34);

    return () => {
      window.clearInterval(timer);
      if (doneTimeout) window.clearTimeout(doneTimeout);
      if (completeTimeout) window.clearTimeout(completeTimeout);
    };
  }, [shouldReduceMotion]);

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div
          exit={{ opacity: 0 }}
          transition={{ duration: shouldReduceMotion ? 0.2 : 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[100] overflow-hidden flex flex-col items-center justify-between bg-[#FFFFFF] text-[#182026] select-none font-sans"
        >
          {/* Architectural Split Curtains on Exit */}
          <motion.div
            initial={{ y: 0 }}
            exit={{ y: shouldReduceMotion ? 0 : '-100%' }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-[#F4FAF9] to-[#FFFFFF] border-b border-[#E3ECEA]/70"
          />
          <motion.div
            initial={{ y: 0 }}
            exit={{ y: shouldReduceMotion ? 0 : '100%' }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#EEF7F5] to-[#FFFFFF]"
          />

          {/* Soft Radial Ambient Aura */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.15 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(98,159,150,0.12)_0%,rgba(237,246,245,0.4)_35%,transparent_68%)]"
          />

          {/* Top Hairline Framing Header */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-4xl px-6 pt-8 sm:pt-10 flex items-center justify-between text-xs font-medium text-[#64717A]"
          >
            <span>Mesrour Salah Eddine</span>
            <span>Casablanca</span>
          </motion.div>

          {/* Centerpiece: Orbital Geometry + New Teal Infinity Emblem Reveal */}
          <motion.div
            exit={{ opacity: 0, scale: shouldReduceMotion ? 1 : 1.06 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex flex-col items-center justify-center gap-7 px-6"
          >
            <div className="relative w-44 h-44 sm:w-52 sm:h-52 flex items-center justify-center">
              {/* Outer Precision Drawn Orbit SVG */}
              <svg
                viewBox="0 0 220 220"
                className="absolute inset-0 w-full h-full pointer-events-none"
                aria-hidden="true"
              >
                <motion.circle
                  cx="110"
                  cy="110"
                  r="102"
                  fill="none"
                  stroke="#DCECE9"
                  strokeWidth="1"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: shouldReduceMotion ? 0.2 : 0.9, ease: [0.16, 1, 0.3, 1] }}
                />
                <motion.circle
                  cx="110"
                  cy="110"
                  r="90"
                  fill="none"
                  stroke="#629F96"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeDasharray="120 445"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={shouldReduceMotion ? { opacity: 0.5 } : { rotate: 270, opacity: 0.75 }}
                  transition={{
                    rotate: { duration: 4.5, repeat: Infinity, ease: 'linear' },
                    opacity: { duration: 0.5 }
                  }}
                  style={{ transformOrigin: '110px 110px' }}
                />
                <motion.circle
                  cx="110"
                  cy="110"
                  r="78"
                  fill="none"
                  stroke="#0D7366"
                  strokeWidth="1"
                  strokeDasharray="4 10"
                  initial={{ rotate: 0, opacity: 0 }}
                  animate={shouldReduceMotion ? { opacity: 0.35 } : { rotate: -360, opacity: 0.4 }}
                  transition={{
                    rotate: { duration: 10, repeat: Infinity, ease: 'linear' },
                    opacity: { duration: 0.6 }
                  }}
                  style={{ transformOrigin: '110px 110px' }}
                />
              </svg>

              {/* Soft Expanding Halo Ring */}
              {!shouldReduceMotion && (
                <motion.div
                  initial={{ scale: 0.7, opacity: 0 }}
                  animate={{ scale: [0.92, 1.05, 0.92], opacity: [0.25, 0.5, 0.25] }}
                  transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute w-32 h-32 sm:w-36 sm:h-36 rounded-full bg-[#DDF2EE]/70 blur-xl pointer-events-none"
                />
              )}

              {/* New Teal Infinity Loop Emblem Lens */}
              <motion.div
                initial={{ scale: shouldReduceMotion ? 1 : 0.72, opacity: 0, filter: shouldReduceMotion ? 'none' : 'blur(8px)' }}
                animate={{ scale: 1, opacity: 1, filter: 'blur(0px)' }}
                transition={{ duration: shouldReduceMotion ? 0.25 : 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-full overflow-hidden border border-[#CBE4DF] bg-white shadow-[0_18px_48px_rgba(13,115,102,0.16)] p-1.5 flex items-center justify-center"
              >
                <img
                  src={PERSONAL_INFO.logo}
                  alt="Emblème Mesrour Salah Eddine"
                  referrerPolicy="no-referrer"
                  onError={onImageError}
                  decoding="async"
                  className="w-full h-full object-cover rounded-full"
                />

                {/* Diagonal Silk Sheen Sweep */}
                {!shouldReduceMotion && (
                  <motion.div
                    initial={{ x: '-140%' }}
                    animate={{ x: '160%' }}
                    transition={{ duration: 1.15, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    className="pointer-events-none absolute inset-y-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/55 to-transparent"
                  />
                )}
              </motion.div>
            </div>

            {/* Staggered Masked Editorial Wordmark */}
            <div className="text-center space-y-1.5">
              <div className="overflow-hidden">
                <motion.h1
                  initial={{ y: shouldReduceMotion ? 0 : '100%', opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.55, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
                  className="font-brand text-2xl sm:text-3xl font-extrabold tracking-[-0.03em] text-[#182026]"
                >
                  Mesrour <span className="text-[#0D7366]">Line</span>
                </motion.h1>
              </div>
              <div className="overflow-hidden">
                <motion.p
                  initial={{ y: shouldReduceMotion ? 0 : '100%', opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.55, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className="text-xs sm:text-sm font-medium text-[#55626B]"
                >
                  Graphic Designer · Full-Stack Developer
                </motion.p>
              </div>
            </div>
          </motion.div>

          {/* Bottom Precision Progress Bar & Tabular Readout */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-xs px-6 pb-10 space-y-2.5"
          >
            <div className="flex items-center justify-between text-xs font-medium text-[#64717A]">
              <span>Portfolio</span>
              <span className="font-mono font-semibold text-[#0D7366] tabular-nums">
                {String(progress).padStart(2, '0')}%
              </span>
            </div>
            <div className="h-1 w-full bg-[#E8F4F2] rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-[#629F96] to-[#0D7366] rounded-full"
                style={{ width: `${progress}%` }}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
