import React, { useState } from 'react';
import { motion } from 'motion/react';
import { IconSparkles as Sparkles, IconArrowRight as ArrowRight, IconShieldCheck as ShieldCheck, IconDroplet as Droplet, IconStar as Star, IconShoppingBag as ShoppingBag, IconEye as Eye, IconAward as Award, IconCheck as Check } from '@tabler/icons-react';
import { LiquidHeroCanvas } from './LiquidHeroCanvas';
import { FRAGRANCE_PROFILES } from '../data/fragranceData';
import { FragranceProfile } from '../types';

interface HeroSectionProps {
  onOpenQuiz: () => void;
  onAddToCart: (fragrance: FragranceProfile, size?: string) => void;
  onSelectFragrance: (fragrance: FragranceProfile) => void;
  currentFragrance: FragranceProfile;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenQuiz,
  onAddToCart,
  onSelectFragrance,
  currentFragrance,
}) => {
  const [addedAnimation, setAddedAnimation] = useState(false);

  const handleAddHeroItem = () => {
    onAddToCart(currentFragrance, '100ml');
    setAddedAnimation(true);
    setTimeout(() => setAddedAnimation(false), 2000);
  };

  const scrollToAtelier = () => {
    const el = document.getElementById('product-showcase-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      className="relative min-h-[92vh] flex flex-col justify-between pt-28 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden bg-[#FAF8F5]"
      id="hero-fragrance-section"
    >
      {/* Sunlit organic fluid canvas background */}
      <LiquidHeroCanvas />

      {/* Subtle Luxury Pattern Mesh */}
      <div className="absolute inset-0 bg-radial from-transparent via-[#FAF8F5]/40 to-[#FAF8F5] pointer-events-none z-10" />

      {/* Top Editorial Monogram & Micro Badging */}
      <div className="max-w-7xl mx-auto w-full relative z-20 pt-2">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E8E0D5] pb-3 text-xs tracking-wider text-[#6B6358]"
        >
          <div className="flex items-center gap-3">
            <span className="h-[1px] w-8 bg-[#C9A86A]" />
            <span className="text-[10px] uppercase font-bold tracking-[0.3em] text-[#9F7E44]">
              {currentFragrance.editionNumber} — {currentFragrance.archetype}
            </span>
            <span className="opacity-40">·</span>
            <span className="text-[10px] tracking-[0.15em] text-[#8C827A] uppercase font-mono font-medium">
              32% PURE EXTRAIT DE PARFUM
            </span>
          </div>

          <div className="flex items-center gap-4">
            <span className="hidden sm:inline text-[#8C827A] text-[10px] uppercase tracking-widest font-mono">
              ORIGIN: GRASSE, FRANCE
            </span>
            <span className="text-[#9F7E44] flex items-center gap-1.5 text-xs font-semibold">
              <Star className="w-3.5 h-3.5 fill-[#C9A86A] text-[#C9A86A]" />
              <span className="font-mono">4.98 / 5.0 (18,400+ Collectors)</span>
            </span>
          </div>
        </motion.div>
      </div>

      {/* Main Hero Showcase Grid */}
      <div className="max-w-7xl mx-auto w-full relative z-20 my-auto py-6 lg:py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        
        {/* Left Column: Storytelling Headline & High-Converting Value Proposition */}
        <div className="lg:col-span-7 space-y-6 text-left">
          {/* Scent Sub-badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white border border-[#E8DCC8] shadow-xs text-[11px] font-semibold tracking-wider text-[#9F7E44] uppercase"
          >
            <span className="w-2 h-2 rounded-full bg-[#E29578] animate-pulse" />
            <span>Artisanal Harvest 2026 · Hand-Bottled in Grasse</span>
          </motion.div>

          {/* Master Display Typography */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.3 }}
            className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-[76px] text-[#1C1917] font-bold tracking-[-0.03em] leading-[1.02]"
          >
            Liquid Poetry.<br />
            <span className="italic font-normal bg-gradient-to-r from-[#9F7E44] via-[#C9A86A] to-[#8C6228] bg-clip-text text-transparent">
              Distilled from Sunlit Petals.
            </span>
          </motion.h1>

          {/* Concise 5-second Value Proposition */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="text-base sm:text-lg text-[#5A5248] font-sans leading-relaxed max-w-xl"
          >
            Experience pure high-concentration Extraits formulated with first-dawn May Roses, Calabria Bergamot, and aged Mysore Sandalwood. Uncompromising French craftsmanship with a legendary 16-hour sillage.
          </motion.p>

          {/* Fragrance Selector Tabs */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.55 }}
            className="space-y-2 pt-1"
          >
            <p className="text-xs uppercase tracking-widest font-mono text-[#8C827A]">
              Select Scent Profile to Preview:
            </p>
            <div className="flex flex-wrap gap-2">
              {FRAGRANCE_PROFILES.map((frag) => {
                const isActive = currentFragrance.id === frag.id;
                return (
                  <button
                    key={frag.id}
                    onClick={() => onSelectFragrance(frag)}
                    className={`px-3.5 py-2 rounded-full text-xs font-semibold transition-all flex items-center gap-2 border ${
                      isActive
                        ? 'bg-[#1C1917] text-[#FAF8F5] border-[#1C1917] shadow-sm scale-105'
                        : 'bg-white/80 text-[#4A4238] border-[#E8E0D5] hover:border-[#C9A86A] hover:bg-white'
                    }`}
                  >
                    <span
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: frag.bottleColor }}
                    />
                    <span>{frag.name}</span>
                  </button>
                );
              })}
            </div>
          </motion.div>

          {/* Primary Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.65 }}
            className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4"
          >
            {/* Direct Shop/Add-to-Bag Button */}
            <button
              onClick={handleAddHeroItem}
              id="hero-shop-now-btn"
              className="px-8 py-4 bg-[#1C1917] hover:bg-[#9F7E44] text-[#FAF8F5] rounded-full font-bold text-xs uppercase tracking-[0.2em] shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2.5 active:scale-95 group"
            >
              {addedAnimation ? (
                <>
                  <Check className="w-4 h-4 text-[#A7F3D0]" />
                  <span>Added to Scent Bag!</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="w-4 h-4 text-[#C9A86A] group-hover:scale-110 transition-transform" />
                  <span>Shop {currentFragrance.name} · ${currentFragrance.priceNum}</span>
                </>
              )}
            </button>

            {/* Scent Consultation / Finder Button */}
            <button
              onClick={onOpenQuiz}
              id="hero-quiz-cta-btn"
              className="px-6 py-4 bg-white hover:bg-[#FAF4EC] text-[#1C1917] border border-[#C9A86A] rounded-full font-semibold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-xs"
            >
              <Sparkles className="w-4 h-4 text-[#9F7E44]" />
              <span>Scent Match Quiz</span>
            </button>
          </motion.div>

          {/* Trust Guarantees */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-mono text-[#7A7268] pt-2"
          >
            <span className="flex items-center gap-1.5">
              <Droplet className="w-3.5 h-3.5 text-[#9F7E44]" />
              <span>Free 2ml Matching Sample with 100ml</span>
            </span>
            <span className="hidden sm:inline text-[#D4C8B8]">·</span>
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-[#9F7E44]" />
              <span>30-Day Scent Match Guarantee</span>
            </span>
            <span className="hidden sm:inline text-[#D4C8B8]">·</span>
            <span className="flex items-center gap-1.5">
              <Award className="w-3.5 h-3.5 text-[#9F7E44]" />
              <span>Grasse Master Formula</span>
            </span>
          </motion.div>
        </div>

        {/* Right Column: Vivid Editorial Product Card with Quick Look */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="lg:col-span-5 relative"
        >
          <div className="relative bg-white/90 backdrop-blur-md rounded-2xl p-6 sm:p-8 border border-[#E8E0D5] shadow-xl overflow-hidden group">
            {/* Ambient Background Glow */}
            <div
              className="absolute -top-20 -right-20 w-64 h-64 rounded-full blur-3xl pointer-events-none opacity-40 transition-colors duration-700"
              style={{ backgroundColor: currentFragrance.bottleColor }}
            />

            {/* Top Badging on Card */}
            <div className="flex items-center justify-between border-b border-[#F0EAE1] pb-4 mb-6">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#9F7E44]">
                  FEATURED EXTRAIT
                </span>
                <h3 className="font-serif text-2xl font-bold text-[#1C1917]">
                  {currentFragrance.name}
                </h3>
              </div>
              <span className="font-mono text-xl font-bold text-[#1C1917]">
                ${currentFragrance.priceNum}
              </span>
            </div>

            {/* Vivid Fragrance Visual with Sensory Atmosphere */}
            <div className="relative rounded-xl overflow-hidden aspect-4/3 mb-6 bg-[#FAF4EC] border border-[#E8E0D5]">
              <img
                src={currentFragrance.heroImage}
                alt={currentFragrance.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex flex-col justify-end p-4 text-white">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#E5C78B]">
                  {currentFragrance.primaryAccord || currentFragrance.archetype}
                </span>
                <p className="text-sm font-serif italic text-white/90">
                  &ldquo;{currentFragrance.subtitle}&rdquo;
                </p>
              </div>
            </div>

            {/* Note Pyramid Snapshot */}
            <div className="grid grid-cols-3 gap-2 text-center text-xs pb-6 border-b border-[#F0EAE1]">
              <div className="p-2.5 rounded-lg bg-[#FAF8F5] border border-[#F0EAE1]">
                <span className="text-[9px] uppercase font-mono text-[#8C827A] block">Top</span>
                <span className="font-medium text-[#1C1917] truncate block text-[11px] mt-0.5">
                  {currentFragrance.topNotes?.[0] || 'Bergamot'}
                </span>
              </div>
              <div className="p-2.5 rounded-lg bg-[#FAF8F5] border border-[#F0EAE1]">
                <span className="text-[9px] uppercase font-mono text-[#8C827A] block">Heart</span>
                <span className="font-medium text-[#1C1917] truncate block text-[11px] mt-0.5">
                  {currentFragrance.heartNotes?.[0] || 'Centifolia Rose'}
                </span>
              </div>
              <div className="p-2.5 rounded-lg bg-[#FAF8F5] border border-[#F0EAE1]">
                <span className="text-[9px] uppercase font-mono text-[#8C827A] block">Base</span>
                <span className="font-medium text-[#1C1917] truncate block text-[11px] mt-0.5">
                  {currentFragrance.baseNotes?.[0] || 'Sandalwood'}
                </span>
              </div>
            </div>

            {/* Interactive Bottom Actions */}
            <div className="pt-4 flex items-center justify-between gap-3">
              <button
                onClick={scrollToAtelier}
                className="flex-1 py-3 px-4 rounded-xl bg-[#FAF4EC] hover:bg-[#F3E8D7] text-[#9F7E44] font-semibold text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-1.5"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>3D Flacon Atelier</span>
              </button>
              <button
                onClick={handleAddHeroItem}
                className="flex-1 py-3 px-4 rounded-xl bg-[#1C1917] hover:bg-[#9F7E44] text-[#FAF8F5] font-semibold text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-1.5 shadow-xs"
              >
                <ShoppingBag className="w-3.5 h-3.5 text-[#C9A86A]" />
                <span>Quick Add</span>
              </button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom Scroll Prompt Bar */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.0 }}
        className="max-w-7xl mx-auto w-full relative z-20 flex items-center justify-between pt-4 border-t border-[#E8E0D5] text-xs font-mono text-[#8C827A]"
      >
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#C9A86A]" />
          <span>CURRENT FOCUS: {currentFragrance.name} ({currentFragrance.editionNumber})</span>
        </div>

        <button
          onClick={scrollToAtelier}
          className="flex items-center gap-2 text-[#4A4238] hover:text-[#9F7E44] transition-colors cursor-pointer"
        >
          <span className="uppercase tracking-widest text-[10px]">SCROLL TO EXPLORE NOTES & ATELIER</span>
          <span className="w-5 h-5 rounded-full border border-[#C9A86A] flex items-center justify-center text-[10px] text-[#9F7E44] animate-bounce">
            ↓
          </span>
        </button>
      </motion.div>
    </section>
  );
};

