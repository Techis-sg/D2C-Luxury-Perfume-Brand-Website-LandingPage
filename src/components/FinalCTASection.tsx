import React from 'react';
import { motion } from 'motion/react';
import { IconSparkles as Sparkles, IconArrowRight as ArrowRight, IconShieldCheck as ShieldCheck, IconDroplet as Droplet, IconCompass as Compass, IconStar as Star, IconShoppingBag as ShoppingBag } from '@tabler/icons-react';
import { InteractiveBottle3D } from './InteractiveBottle3D';

interface FinalCTASectionProps {
  onOpenQuiz: () => void;
}

export const FinalCTASection: React.FC<FinalCTASectionProps> = ({ onOpenQuiz }) => {
  return (
    <section
      className="relative min-h-screen py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#FAF8F5] via-[#FAF4EC] to-white border-t border-[#E8E0D5] overflow-hidden flex flex-col justify-between"
      id="final-cta-section"
    >
      {/* Warm champagne spotlight glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-[#C9A86A]/12 blur-[180px] pointer-events-none" />

      {/* Top coordinates & batch counter */}
      <div className="max-w-7xl mx-auto w-full relative z-10 flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-[#6B6358] border-b border-[#E8E0D5] pb-6">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#9F7E44] animate-pulse" />
          <span className="tracking-wider font-semibold text-[#1C1917]">AUTUMN/WINTER BATCH N° 01 IN ACTIVE CELLAR MACERATION</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="tracking-wider text-[#8C827A]">ALLOCATION: 420 / 500 FLACONS REMAINING</span>
        </div>
      </div>

      {/* Central 3D Spinning Bottle Stage & High-Impact Typography */}
      <div className="max-w-5xl mx-auto w-full my-auto py-10 relative z-10 text-center flex flex-col items-center">
        {/* 3D Spinning Bottle Viewer in Finale Mode */}
        <div className="w-full h-80 sm:h-96 relative flex items-center justify-center mb-6">
          <InteractiveBottle3D
            className="w-full h-full"
            autoRotateSpeed={0.8}
            interactive={true}
            mode="finale"
          />
        </div>

        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white border border-[#E8DCC8] text-[10px] font-mono tracking-widest text-[#9F7E44] uppercase mb-6 shadow-xs font-bold">
          <Sparkles className="w-3.5 h-3.5 text-[#C9A86A]" />
          <span>YOUR INITIATION BEGINS</span>
        </div>

        <h2 className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-8xl text-[#1C1917] font-bold tracking-tight leading-[1.05] text-balance mb-6">
          Claim Your Olfactory Memory
        </h2>

        <p className="max-w-2xl mx-auto text-base sm:text-lg text-[#6B6358] font-sans leading-relaxed text-pretty mb-10">
          Begin with our 2-minute diagnostic to discover your personal scent signature,
          accompanied by complimentary 2ml laboratory discovery vials to experience in intimacy.
        </p>

        {/* Primary CTA button */}
        <div className="flex flex-col items-center gap-5 w-full">
          <button
            onClick={onOpenQuiz}
            id="final-primary-cta-btn"
            type="button"
            className="group relative inline-flex items-center gap-3 px-12 sm:px-14 py-5 sm:py-6 rounded-full bg-[#1C1917] hover:bg-[#9F7E44] text-[#FAF8F5] font-mono text-sm sm:text-base font-bold tracking-widest uppercase shadow-xl transition-all duration-300 cursor-pointer active:scale-98"
          >
            <Sparkles className="w-4 h-4 text-[#C9A86A] group-hover:rotate-12 transition-transform" />
            <span>Discover Your Scent Match — 2-Min Quiz</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>

          {/* Friction-reducing guarantee */}
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-mono text-[#6B6358] mt-2">
            <span className="flex items-center gap-1.5">
              <Droplet className="w-3.5 h-3.5 text-[#9F7E44]" />
              <span className="text-[#4A4238]">Complimentary Discovery Vials Included</span>
            </span>
            <span className="hidden sm:inline text-[#D4C8B8]">·</span>
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-[#2D6A4F]" />
              <span className="text-[#4A4238]">100% Risk-Free Return Guarantee</span>
            </span>
            <span className="hidden sm:inline text-[#D4C8B8]">·</span>
            <span className="text-[#4A4238]">Free Insured Global Shipping</span>
          </div>
        </div>
      </div>

      {/* Luxury Editorial Footer */}
      <footer className="max-w-7xl mx-auto w-full relative z-10 pt-10 border-t border-[#E8E0D5] flex flex-col md:flex-row items-center justify-between gap-6 text-xs font-mono text-[#8C827A]">
        <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
          <span className="font-serif text-[#1C1917] font-bold text-sm tracking-widest">
            MAISON D’ORPHÉE
          </span>
          <span className="hidden sm:inline text-[#D4C8B8]">|</span>
          <span>© 2026 HAUTE PARFUMERIE GRASSE. ALL RIGHTS RESERVED.</span>
        </div>

        <div className="flex items-center gap-6">
          <button onClick={onOpenQuiz} className="hover:text-[#9F7E44] transition-colors cursor-pointer">
            Scent Quiz
          </button>
          <a href="#scent-pyramid-section" className="hover:text-[#9F7E44] transition-colors">
            Notes Pyramid
          </a>
          <a href="#founder-story-section" className="hover:text-[#9F7E44] transition-colors">
            Grasse Atelier
          </a>
          <a href="#subscription-bento-section" className="hover:text-[#9F7E44] transition-colors">
            Quarterly Box
          </a>
        </div>
      </footer>
    </section>
  );
};

