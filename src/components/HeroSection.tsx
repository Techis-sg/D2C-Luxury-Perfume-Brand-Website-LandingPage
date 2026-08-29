import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, ArrowRight, ShieldCheck, Droplet, Star, Compass } from 'lucide-react';
import { LiquidHeroCanvas } from './LiquidHeroCanvas';
import { MASTER_FRAGRANCE } from '../data/fragranceData';

interface HeroSectionProps {
  onOpenQuiz: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenQuiz }) => {
  return (
    <section
      className="relative min-h-screen flex flex-col justify-between pt-32 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden"
      id="hero-fragrance-section"
    >
      {/* Full-bleed procedural swirling dark amber liquid simulation */}
      <LiquidHeroCanvas />

      {/* Film grain noise overlay */}
      <div className="absolute inset-0 pointer-events-none film-grain z-10" />

      {/* Dramatic cinematic spotlight beam */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-5xl h-96 amber-beam pointer-events-none z-10" />

      {/* Top Editorial Monogram & Micro Badging */}
      <div className="max-w-7xl mx-auto w-full relative z-20 pt-4">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4 text-xs font-mono tracking-widest text-white/50"
        >
          <div className="flex items-center gap-3">
            <span className="h-[1px] w-10 bg-[#BC9B6A]" />
            <span className="text-[10px] uppercase tracking-[0.4em] text-[#BC9B6A]">
              N° 004 — NOCTURNE ROYALE
            </span>
            <span className="opacity-40">·</span>
            <span className="text-[10px] tracking-[0.2em] text-white/40 uppercase">32% EXTRAIT</span>
          </div>

          <div className="flex items-center gap-4">
            <span className="hidden sm:inline text-white/40 text-[10px] tracking-widest">
              ORIGIN: GRASSE & CALABRIA
            </span>
            <span className="text-[#BC9B6A] flex items-center gap-1.5 text-[11px] font-semibold tracking-wider">
              <Star className="w-3.5 h-3.5 fill-[#BC9B6A]" />
              <span>4.98 / 5.0 (14,800+ COLLECTORS)</span>
            </span>
          </div>
        </motion.div>
      </div>

      {/* Central Headline Display */}
      <div className="max-w-5xl mx-auto w-full text-center relative z-20 my-auto py-12">
        {/* Subtle Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-white/[0.03] border border-white/10 text-[10px] font-mono tracking-[0.35em] text-[#BC9B6A] uppercase mb-8 backdrop-blur-md"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#BC9B6A] animate-pulse" />
          <span>Haute Parfumerie for Solitary Minds</span>
        </motion.div>

        {/* Master Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="font-serif text-5xl sm:text-7xl md:text-8xl lg:text-[104px] text-[#F0F0F0] font-normal tracking-[-0.02em] leading-[0.92] text-balance mb-8 drop-shadow-2xl"
        >
          BORN IN OBSCURITY.<br />
          <span className="italic text-[#BC9B6A]">DISTILLED FOR ETERNITY.</span>
        </motion.h1>

        {/* Value Proposition & Answering What / Who / Why in 5 seconds */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="max-w-2xl mx-auto text-sm sm:text-base text-white/50 font-sans leading-relaxed text-pretty mb-10"
        >
          A cinematic olfactory interpretation of shadows and light. Cold-distilled botanical extraits crafted from wild-harvested French cypress, sacred Somali resins, and aged Mysore sandalwood. Discover your singular olfactory signature before the seasonal cellar batch seals.
        </motion.p>

        {/* Primary Magnetic CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col items-center gap-5"
        >
          <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-8">
            <button
              onClick={onOpenQuiz}
              id="hero-primary-cta-btn"
              type="button"
              className="group bg-[#F0F0F0] text-black px-9 sm:px-12 py-4 sm:py-5 rounded-none font-bold text-xs uppercase tracking-[0.25em] hover:bg-[#BC9B6A] hover:text-white transition-all duration-300 flex items-center gap-3 cursor-pointer shadow-2xl active:scale-95"
            >
              <Sparkles className="w-4 h-4 group-hover:rotate-12 transition-transform duration-300" />
              <span>Find Your Scent</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <div className="flex flex-col text-left">
              <span className="text-[9px] uppercase tracking-tighter text-white/40 font-mono">Formulation Starts At</span>
              <span className="text-xl font-serif text-[#F0F0F0]">$185.00 <span className="text-xs text-white/40 font-sans font-normal">/ 100ml Extrait</span></span>
            </div>
          </div>

          {/* Friction-reducing reassurance copy */}
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-mono text-white/40 mt-2">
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
            <span>No Account Required</span>
          </div>
        </motion.div>
      </div>

      {/* Bottom Floating Visual Indicator & Scroll Prompt */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.1 }}
        className="max-w-7xl mx-auto w-full relative z-20 flex items-center justify-between pt-6 border-t border-white/10 text-xs font-mono text-white/40"
      >
        <div className="flex items-center gap-2.5">
          <Compass className="w-3.5 h-3.5 text-[#BC9B6A] animate-spin" style={{ animationDuration: '12s' }} />
          <span className="tracking-wider">CURRENT FOCUS: {MASTER_FRAGRANCE.name}</span>
        </div>

        <div className="flex items-center gap-2.5">
          <span className="uppercase tracking-[0.2em] text-[10px] text-white/50">SCROLL TO EXPLORE NOTES PYRAMID</span>
          <span className="w-5 h-5 rounded-full border border-white/20 flex items-center justify-center text-[10px] text-white/60 animate-bounce">
            ↓
          </span>
        </div>
      </motion.div>
    </section>
  );
};
