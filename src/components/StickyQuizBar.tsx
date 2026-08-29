import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, ArrowRight, Droplet } from 'lucide-react';

interface StickyQuizBarProps {
  onOpenQuiz: () => void;
}

export const StickyQuizBar: React.FC<StickyQuizBarProps> = ({ onOpenQuiz }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Appear once user scrolls past hero section (~650px)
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
          <div className="pointer-events-auto p-2.5 rounded-sm bg-[#0D0D0D]/95 border border-[#BC9B6A]/50 backdrop-blur-2xl shadow-2xl flex items-center justify-between gap-3 shadow-black">
            <div className="flex items-center gap-2.5 pl-3">
              <span className="w-2 h-2 rounded-full bg-[#BC9B6A] animate-pulse" />
              <div className="flex flex-col">
                <span className="text-[11px] font-mono tracking-wider text-[#F0F0F0] font-medium">
                  Find Your Scent Signature
                </span>
                <span className="text-[9px] font-mono text-[#BC9B6A] flex items-center gap-1">
                  <Droplet className="w-2.5 h-2.5" />
                  <span>Free 2ml discovery vials included</span>
                </span>
              </div>
            </div>

            <button
              onClick={onOpenQuiz}
              id="sticky-take-quiz-btn"
              type="button"
              className="px-5 py-2.5 rounded-none bg-[#F0F0F0] hover:bg-[#BC9B6A] text-black hover:text-white font-mono text-xs font-bold uppercase tracking-[0.15em] flex items-center gap-1.5 transition-all shadow-md active:scale-95 whitespace-nowrap cursor-pointer"
            >
              <span>Take Quiz</span>
              <Sparkles className="w-3.5 h-3.5" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
