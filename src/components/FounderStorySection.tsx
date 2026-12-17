import React, { useState } from 'react';
import { motion } from 'motion/react';
import { IconCompass as Compass, IconSparkles as Sparkles, IconFeather as Feather, IconAward as Award, IconCircleCheck as CheckCircle2, IconArrowRight as ArrowRight } from '@tabler/icons-react';

interface FounderStoryProps {
  onOpenQuiz: () => void;
}

export const FounderStorySection: React.FC<FounderStoryProps> = ({ onOpenQuiz }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <section
      className="relative py-24 px-4 sm:px-6 lg:px-8 bg-white border-b border-[#E8E0D5] overflow-hidden"
      id="founder-story-section"
    >
      {/* Background subtle golden glow */}
      <div className="absolute top-1/3 right-0 w-[500px] h-[500px] rounded-full bg-[#C9A86A]/10 blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Atelier Visual with warm sunlit amber glow */}
          <div className="lg:col-span-6 relative">
            <div
              className="relative aspect-[4/5] w-full rounded-2xl overflow-hidden border border-[#E8E0D5] group shadow-lg bg-[#FAF8F5]"
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >
              {/* Base warm Grasse atelier photography */}
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-105"
                style={{
                  backgroundImage: `url('https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?q=80&w=1200&auto=format&fit=crop')`,
                }}
              />

              {/* Sunlit Rose & Amber gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#1C1917]/80 via-transparent to-transparent pointer-events-none" />

              {/* Floating Atelier Badge Overlay */}
              <div className="absolute bottom-6 left-6 right-6 p-6 rounded-xl bg-white/95 border border-[#E8E0D5] backdrop-blur-xl shadow-xl space-y-2">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-[#9F7E44] tracking-wider uppercase flex items-center gap-2 text-[10px] font-bold">
                    <Sparkles className="w-3.5 h-3.5 text-[#C9A86A]" />
                    <span>DOMAINE DE ROQUEFORT · GRASSE</span>
                  </span>
                  <span className="text-[#8C827A] font-mono text-[10px]">EST. 1926 STILLS</span>
                </div>
                <p className="text-sm font-serif italic text-[#1C1917]">
                  &ldquo;We do not formulate for fleeting trends. We harvest only when petals reach their peak aromatic vibration at dawn.&rdquo;
                </p>
                <div className="flex items-center justify-between pt-2 border-t border-[#F0EAE1] text-[11px] font-mono text-[#6B6358]">
                  <span>Maître Parfumeur: Jean-Baptiste Laurent</span>
                  <span className="text-[#9F7E44] font-bold">180-Day Cold Maceration</span>
                </div>
              </div>

              {/* Top tag */}
              <div className="absolute top-4 right-4 z-20 px-3 py-1.5 rounded-full bg-white/90 border border-[#E8E0D5] backdrop-blur-md text-[10px] font-mono text-[#1C1917] font-semibold uppercase tracking-wider shadow-sm">
                <span>HERITAGE ATELIER</span>
              </div>
            </div>
          </div>

          {/* Right Column: Narrative Editorial Copy */}
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2.5 text-[11px] font-semibold tracking-widest text-[#9F7E44] uppercase">
                <Feather className="w-3.5 h-3.5 text-[#9F7E44]" />
                <span>THE ATELIER MANIFESTO</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-[#1C1917] font-bold tracking-tight leading-[1.08]">
                Slow Extraction in an Accelerated World
              </h2>
            </div>

            <div className="space-y-4 text-[#4A4238] font-sans text-base sm:text-lg leading-relaxed">
              <p>
                In an industry flooded with synthetic shortcuts and mass production,
                <strong> MAISON D’ORPHÉE</strong> was founded upon a radical devotion to slow French artisanal perfumery.
              </p>
              <p className="text-[#6B6358] text-sm sm:text-base">
                Every flacon begins in our protected heirloom botanical reserves: Centifolia roses hand-picked at first light before the morning sun evaporates their volatile dew, sun-ripened Sicilian bergamot, and aged Mysore sandalwood cured in French oak casks.
              </p>
            </div>

            {/* Core Commitments Pillar Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-5 rounded-xl bg-[#FAF8F5] border border-[#E8E0D5] space-y-2 shadow-xs">
                <div className="flex items-center gap-2 text-xs font-mono text-[#9F7E44]">
                  <CheckCircle2 className="w-4 h-4 text-[#2D6A4F]" />
                  <span className="font-bold tracking-wider uppercase text-[11px]">32% Pure Extrait Strength</span>
                </div>
                <p className="text-xs text-[#6B6358] font-sans leading-relaxed">
                  More than triple the concentration of ordinary eau de parfum for 14+ hours of intimate skin sillage.
                </p>
              </div>

              <div className="p-5 rounded-xl bg-[#FAF8F5] border border-[#E8E0D5] space-y-2 shadow-xs">
                <div className="flex items-center gap-2 text-xs font-mono text-[#9F7E44]">
                  <CheckCircle2 className="w-4 h-4 text-[#2D6A4F]" />
                  <span className="font-bold tracking-wider uppercase text-[11px]">Zero Synthetic Colorants</span>
                </div>
                <p className="text-xs text-[#6B6358] font-sans leading-relaxed">
                  The luminous golden liquid is the pure unadulterated hue of raw floral absolutes and natural resins.
                </p>
              </div>
            </div>

            {/* Call to action */}
            <div className="pt-4 flex flex-col sm:flex-row items-center gap-5">
              <button
                onClick={onOpenQuiz}
                id="founder-story-cta-btn"
                type="button"
                className="w-full sm:w-auto px-9 py-4 rounded-full bg-[#1C1917] hover:bg-[#9F7E44] text-[#FAF8F5] font-mono text-xs tracking-widest uppercase font-bold transition-all shadow-md flex items-center justify-center gap-2.5 group cursor-pointer active:scale-98"
              >
                <span>Find Your Scent Diagnosis</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <span className="text-xs font-mono text-[#8C827A]">
                Complimentary 2ml trial flacon included with every acquisition.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

