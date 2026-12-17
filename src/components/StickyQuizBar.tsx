import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { IconSparkles as Sparkles, IconArrowRight as ArrowRight, IconDroplet as Droplet } from '@tabler/icons-react';

interface StickyQuizBarProps {
  onOpenQuiz: () => void;
}

export const StickyQuizBar: React.FC<StickyQuizBarProps> = ({ onOpenQuiz }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Appear once user scrolls past hero section (~550px)
      const shouldShow = window.scrollY > 550;
      setIsVisible(shouldShow);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 40, scale: 0.95 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 px-4 w-full max-w-md pointer-events-none"
          id="sticky-scent-quiz-container"
        >
          <div className="pointer-events-auto p-2 rounded-full bg-white/95 border border-[#E8E0D5] backdrop-blur-2xl shadow-xl flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 pl-3">
              <span className="w-2.5 h-2.5 rounded-full bg-[#9F7E44] animate-pulse" />
              <div className="flex flex-col">
                <span className="text-[11px] font-mono tracking-wider text-[#1C1917] font-bold">
                  Find Your Scent Match
                </span>
                <span className="text-[9px] font-mono text-[#9F7E44] flex items-center gap-1 font-medium">
                  <Droplet className="w-2.5 h-2.5" />
                  <span>Free 2ml discovery vials included</span>
                </span>
              </div>
            </div>

            <button
              onClick={onOpenQuiz}
              id="sticky-take-quiz-btn"
              type="button"
              className="px-5 py-2.5 rounded-full bg-[#1C1917] hover:bg-[#9F7E44] text-[#FAF8F5] font-mono text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all shadow-sm active:scale-95 whitespace-nowrap cursor-pointer"
            >
              <span>Take Quiz</span>
              <Sparkles className="w-3.5 h-3.5 text-[#C9A86A]" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

