import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Compass, Sparkles, Feather, Award, CheckCircle2, ArrowRight } from 'lucide-react';

interface FounderStoryProps {
  onOpenQuiz: () => void;
}

export const FounderStorySection: React.FC<FounderStoryProps> = ({ onOpenQuiz }) => {
  const [colorIntensity, setColorIntensity] = useState(65); // Color accent slider / hover effect
  const [isHovered, setIsHovered] = useState(false);

  return (
    <section
      className="relative py-32 px-4 sm:px-6 lg:px-8 bg-[#0A0A0A] border-b border-white/10 overflow-hidden"
      id="founder-story-section"
    >
      {/* Background subtle light beam */}
      <div className="absolute top-1/3 right-0 w-[500px] h-[500px] rounded-full bg-[#BC9B6A]/5 blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Split-Screen Parallax Visual (B&W to Color Revelation) */}
          <div className="lg:col-span-6 relative">
            <div
              className="relative aspect-[4/5] w-full rounded-sm overflow-hidden border border-white/10 group shadow-2xl bg-[#0D0D0D]"
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >
              {/* Layer 1: Base Black & White Atmospheric Atelier Visual */}
              <div
                className="absolute inset-0 bg-cover bg-center transition-all duration-700 filter grayscale contrast-125"
                style={{
                  backgroundImage: `url('https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?q=80&w=1200&auto=format&fit=crop')`,
                }}
              />

              {/* Layer 2: Color Accent & Amber Glow overlay (Fades in on hover / scroll) */}
              <div
                className="absolute inset-0 bg-cover bg-center transition-all duration-700 mix-blend-screen opacity-70"
                style={{
                  backgroundImage: `url('https://images.unsplash.com/photo-1547887537-6158d64c35b3?q=80&w=1200&auto=format&fit=crop')`,
                  opacity: isHovered ? 0.9 : colorIntensity / 100,
                }}
              />

              {/* Film Grain & Editorial Vignette */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/30 to-transparent pointer-events-none" />
              <div className="absolute inset-0 film-grain pointer-events-none opacity-40" />

              {/* Floating Atelier Badge Overlay */}
              <div className="absolute bottom-6 left-6 right-6 p-6 rounded-sm bg-[#0D0D0D]/95 border border-white/10 backdrop-blur-xl space-y-2">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-[#BC9B6A] tracking-[0.2em] uppercase flex items-center gap-2 text-[10px] font-bold">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>DOMAINE DE ROQUEFORT · GRASSE</span>
                  </span>
                  <span className="text-white/40 font-mono text-[10px]">1926 STILLS</span>
                </div>
                <p className="text-sm font-serif italic text-white/80">
                  &ldquo;We do not formulate for markets or seasons. We harvest when the resin reaches its silent zenith.&rdquo;
                </p>
                <div className="flex items-center justify-between pt-2 border-t border-white/5 text-[11px] font-mono text-white/50">
                  <span>Maitre Nez: Jean-Baptiste Laurent</span>
                  <span className="text-[#BC9B6A]">180-Day Cold Maceration</span>
                </div>
              </div>

              {/* Color Fade Interaction Bar on top right */}
              <div className="absolute top-4 right-4 z-20 px-3 py-1.5 rounded-sm bg-black/80 border border-white/10 backdrop-blur-md text-[9px] font-mono text-white/50 uppercase tracking-wider">
                <span>HOVER TO REVEAL RESIN COLOR</span>
              </div>
            </div>
          </div>

          {/* Right Column: Narrative Editorial Copy */}
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2.5 text-[10px] font-mono tracking-[0.35em] text-[#BC9B6A] uppercase">
                <Feather className="w-3.5 h-3.5 text-[#BC9B6A]" />
                <span>THE ATELIER MANIFESTO</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-[#F0F0F0] font-normal tracking-tight leading-[1.08]">
                Slow Extraction in an Accelerating World
              </h2>
            </div>

            <div className="space-y-4 text-white/70 font-sans text-base sm:text-lg leading-relaxed">
              <p>
                In an industry defined by synthetic shortcuts and transient seasonal drops,
                AURA NOIR was established upon a radical return to slow French craftsmanship.
              </p>
              <p className="text-white/50 text-sm sm:text-base">
                Every flacon begins in heirloom agricultural reserves: wild cypress branches gathered
                by hand in Provence after autumn rain, golden Somali frankincense tears harvested from
                cliffside trees, and Mysore sandalwood aged in cedar casks for decades.
              </p>
            </div>

            {/* Core Commitments Pillar Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-5 rounded-sm bg-[#0D0D0D] border border-white/10 space-y-2">
                <div className="flex items-center gap-2 text-xs font-mono text-[#BC9B6A]">
                  <CheckCircle2 className="w-4 h-4 text-[#BC9B6A]" />
                  <span className="font-bold tracking-wider uppercase text-[10px]">32% Extrait Strength</span>
                </div>
                <p className="text-xs text-white/45 font-sans leading-relaxed">
                  More than triple the concentration of ordinary eau de parfum for unmatched longevity.
                </p>
              </div>

              <div className="p-5 rounded-sm bg-[#0D0D0D] border border-white/10 space-y-2">
                <div className="flex items-center gap-2 text-xs font-mono text-[#BC9B6A]">
                  <CheckCircle2 className="w-4 h-4 text-[#BC9B6A]" />
                  <span className="font-bold tracking-wider uppercase text-[10px]">Zero Synthetic Dyes</span>
                </div>
                <p className="text-xs text-white/45 font-sans leading-relaxed">
                  The deep amber fluid is the pure unadulterated color of wild resins and botanical concretes.
                </p>
              </div>
            </div>

            {/* Call to action */}
            <div className="pt-4 flex flex-col sm:flex-row items-center gap-5">
              <button
                onClick={onOpenQuiz}
                id="founder-story-cta-btn"
                type="button"
                className="w-full sm:w-auto px-9 py-4 rounded-none bg-[#F0F0F0] text-black hover:bg-[#BC9B6A] hover:text-white font-mono text-xs tracking-[0.2em] uppercase font-bold transition-all shadow-xl flex items-center justify-center gap-2.5 group cursor-pointer active:scale-95"
              >
                <span>Find Your Scent Diagnosis</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <span className="text-xs font-mono text-white/40">
                Complimentary 2ml trial flacon included with every order.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
