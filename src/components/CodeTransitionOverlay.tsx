import React from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface CodeTransitionOverlayProps {
  isTransitioning: boolean;
  targetPageName: string;
}

export const CodeTransitionOverlay: React.FC<CodeTransitionOverlayProps> = ({
  isTransitioning,
}) => {
  return (
    <AnimatePresence>
      {isTransitioning && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16, ease: 'easeOut' }}
          className="fixed inset-0 z-[120] pointer-events-none bg-white/70 backdrop-blur-[3px]"
        >
          {/* Minimalist top progress bar sweep */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="h-0.5 w-full origin-left bg-[#629F96]"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
};
