import React from 'react';
import { Star, ShieldCheck, Award, Sparkles, Droplets } from 'lucide-react';

export const SocialProofBar: React.FC = () => {
  const pressItems = [
    {
      outlet: 'WALLPAPER*',
      quote: '“The benchmark for slow, architectural perfumery in 2026.”',
    },
    {
      outlet: 'VOGUE FRANCE',
      quote: '“A sensual triumph of dark resin and raw botanical extraction.”',
    },
    {
      outlet: 'DAZED BEAUTY',
      quote: '“Hypnotic and boundary-breaking. Smells like cinematic memory.”',
    },
    {
      outlet: 'MONOCLE',
      quote: '“Exceptional 32% extrait concentration crafted with radical restraint.”',
    },
    {
      outlet: 'GQ EDITORIAL',
      quote: '“The most discussed niche scent formulation of the decade.”',
    },
  ];

  return (
    <div
      className="relative z-20 border-y border-white/10 bg-[#0D0D0D] backdrop-blur-md py-6 overflow-hidden"
      id="social-proof-bar"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-4 flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-white/50">
        <div className="flex items-center gap-3">
          <div className="flex text-[#BC9B6A]">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-3.5 h-3.5 fill-[#BC9B6A]" />
            ))}
          </div>
          <span className="text-[#F0F0F0] font-semibold tracking-wider">4.98 / 5.0 RATING</span>
          <span className="text-white/20">|</span>
          <span className="tracking-wide">14,800+ ARCHIVE FLACONS DELIVERED</span>
        </div>

        <div className="flex items-center gap-6 text-[10px] uppercase tracking-[0.25em] text-white/50">
          <span className="flex items-center gap-2">
            <Award className="w-3.5 h-3.5 text-[#BC9B6A]" />
            <span>FIFI AWARDS 2026 NOMINEE</span>
          </span>
          <span className="hidden md:flex items-center gap-2">
            <Droplets className="w-3.5 h-3.5 text-[#BC9B6A]" />
            <span>100% COLD-MACERATED IN GRASSE</span>
          </span>
        </div>
      </div>

      {/* Press Quotes Marquee Ticker */}
      <div className="relative w-full overflow-hidden mask-fade-edges">
        <div className="animate-marquee gap-12 text-white/70">
          {[...pressItems, ...pressItems].map((item, idx) => (
            <div
              key={idx}
              className="flex items-center gap-4 px-6 py-2.5 rounded-sm bg-white/[0.02] border border-white/10 whitespace-nowrap hover:border-[#BC9B6A]/40 transition-colors"
            >
              <span className="font-serif font-bold text-xs tracking-[0.2em] text-[#BC9B6A] uppercase">
                {item.outlet}
              </span>
              <span className="font-serif italic text-sm text-[#F0F0F0]/80">
                {item.quote}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
