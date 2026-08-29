import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, ArrowRight, ShieldCheck, Droplet, Compass, Star } from 'lucide-react';
import { InteractiveBottle3D } from './InteractiveBottle3D';

interface FinalCTASectionProps {
  onOpenQuiz: () => void;
}

export const FinalCTASection: React.FC<FinalCTASectionProps> = ({ onOpenQuiz }) => {
  return (
    <section
      className="relative min-h-screen py-32 px-4 sm:px-6 lg:px-8 bg-[#070707] border-t border-white/10 overflow-hidden flex flex-col justify-between"
      id="final-cta-section"
    >
      {/* Deep atmospheric spotlight glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-[#BC9B6A]/10 blur-[180px] pointer-events-none" />
      <div className="absolute inset-0 film-grain pointer-events-none opacity-40" />

      {/* Top coordinates & batch counter */}
      <div className="max-w-7xl mx-auto w-full relative z-10 flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-white/40 border-b border-white/10 pb-6">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#BC9B6A] animate-pulse" />
          <span className="tracking-wider">AUTUMN/WINTER BATCH N° 01 IN ACTIVE CELLAR MACERATION</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="tracking-wider">ALLOCATION: 420 / 500 FLACONS REMAINING</span>
        </div>
      </div>

      {/* Central 3D Spinning Bottle Stage & High-Impact Typography */}
      <div className="max-w-5xl mx-auto w-full my-auto py-12 relative z-10 text-center flex flex-col items-center">
        {/* 3D Spinning Bottle Viewer in Finale Mode */}
        <div className="w-full h-80 sm:h-96 relative flex items-center justify-center mb-6">
          <InteractiveBottle3D
            className="w-full h-full"
            autoRotateSpeed={0.8}
            interactive={true}
            mode="finale"
          />
        </div>

        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/[0.03] border border-white/10 text-[10px] font-mono tracking-[0.35em] text-[#BC9B6A] uppercase mb-6 backdrop-blur-md">
          <Sparkles className="w-3.5 h-3.5" />
          <span>YOUR INITIATION BEGINS</span>
        </div>

        <h2 className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-8xl text-[#F0F0F0] font-normal tracking-[-0.02em] leading-[1.05] text-balance mb-6">
          Claim Your Olfactory Memory
        </h2>

        <p className="max-w-2xl mx-auto text-base sm:text-lg text-white/60 font-sans leading-relaxed text-pretty mb-10">
          Begin with our 2-minute diagnostic to receive your tailor-matched 100ml flacon,
          accompanied by complimentary 2ml laboratory discovery vials to test in solitude.
        </p>

        {/* Primary CTA button */}
        <div className="flex flex-col items-center gap-5 w-full">
          <button
            onClick={onOpenQuiz}
            id="final-primary-cta-btn"
            type="button"
            className="group relative inline-flex items-center gap-3 px-12 sm:px-14 py-5 sm:py-6 rounded-none bg-[#F0F0F0] text-black hover:bg-[#BC9B6A] hover:text-white font-mono text-sm sm:text-base font-bold tracking-[0.2em] uppercase shadow-2xl transition-all duration-300 cursor-pointer active:scale-95"
          >
            <Sparkles className="w-4 h-4 group-hover:rotate-12 transition-transform" />
            <span>Find Your Scent — 2-Min Quiz</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>

          {/* Friction-reducing guarantee */}
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-mono text-white/50 mt-2">
            <span className="flex items-center gap-1.5">
              <Droplet className="w-3.5 h-3.5 text-[#BC9B6A]" />
              <span>Complimentary Discovery Vials Included</span>
            </span>
            <span className="hidden sm:inline text-white/20">·</span>
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-[#BC9B6A]" />
              <span>100% Risk-Free Return Guarantee</span>
            </span>
            <span className="hidden sm:inline text-white/20">·</span>
            <span>Free Insured Worldwide Shipping</span>
          </div>
        </div>
      </div>

      {/* Luxury Editorial Footer */}
      <footer className="max-w-7xl mx-auto w-full relative z-10 pt-12 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-6 text-xs font-mono text-white/40">
        <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
          <span className="font-serif text-[#F0F0F0] font-bold text-sm tracking-[0.2em]">
            AURA NOIR
          </span>
          <span className="hidden sm:inline text-white/20">|</span>
          <span>© 2026 MAISON DE HAUTE PARFUMERIE. ALL RIGHTS RESERVED.</span>
        </div>

        <div className="flex items-center gap-6">
          <button onClick={onOpenQuiz} className="hover:text-[#BC9B6A] transition-colors cursor-pointer">
            Scent Quiz
          </button>
          <a href="#scent-pyramid-section" className="hover:text-[#BC9B6A] transition-colors">
            Notes Pyramid
          </a>
          <a href="#founder-story-section" className="hover:text-[#BC9B6A] transition-colors">
            Grasse Atelier
          </a>
          <a href="#subscription-bento-section" className="hover:text-[#BC9B6A] transition-colors">
            Quarterly Box
          </a>
        </div>
      </footer>
    </section>
  );
};
