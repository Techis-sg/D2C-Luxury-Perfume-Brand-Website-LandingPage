import React from 'react';
import { IconStar as Star, IconAward as Award, IconDroplets as Droplets, IconSparkles as Sparkles, IconShieldCheck as ShieldCheck } from '@tabler/icons-react';

export const SocialProofBar: React.FC = () => {
  const pressItems = [
    {
      outlet: 'WALLPAPER*',
      quote: '“The benchmark for slow, architectural perfumery in 2026.”',
    },
    {
      outlet: 'VOGUE FRANCE',
      quote: '“A sensual triumph of radiant florals and sun-warmed amber.”',
    },
    {
      outlet: 'DAZED BEAUTY',
      quote: '“Hypnotic and boundary-breaking. Smells like sunlit memories in Grasse.”',
    },
    {
      outlet: 'MONOCLE',
      quote: '“Exceptional 32% extrait concentration crafted with radical restraint.”',
    },
    {
      outlet: 'ELLE INTERNATIONAL',
      quote: '“The most discussed Haute Parfumerie formulation of the decade.”',
    },
  ];

  return (
    <div
      className="relative z-20 border-y border-[#E8E0D5] bg-[#FAF4EC]/90 backdrop-blur-md py-6 overflow-hidden"
      id="social-proof-bar"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-4 flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-[#6B6358]">
        <div className="flex items-center gap-3">
          <div className="flex text-[#C9A86A]">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-3.5 h-3.5 fill-[#C9A86A] text-[#C9A86A]" />
            ))}
          </div>
          <span className="text-[#1C1917] font-bold tracking-wider">4.98 / 5.0 RATING</span>
          <span className="text-[#D4C8B8]">|</span>
          <span className="tracking-wide text-[#4A4238]">14,800+ HAND-NUMBERED FLACONS DELIVERED</span>
        </div>

        <div className="flex items-center gap-6 text-[10px] uppercase tracking-[0.25em] text-[#6B6358]">
          <span className="flex items-center gap-2">
            <Award className="w-3.5 h-3.5 text-[#9F7E44]" />
            <span className="font-semibold text-[#1C1917]">FIFI AWARDS 2026 NOMINEE</span>
          </span>
          <span className="hidden md:flex items-center gap-2">
            <Droplets className="w-3.5 h-3.5 text-[#9F7E44]" />
            <span className="font-semibold text-[#1C1917]">100% COLD-MACERATED IN GRASSE</span>
          </span>
        </div>
      </div>

      {/* Press Quotes Marquee Ticker */}
      <div className="relative w-full overflow-hidden mask-fade-edges">
        <div className="animate-marquee gap-12 text-[#4A4238]">
          {[...pressItems, ...pressItems].map((item, idx) => (
            <div
              key={idx}
              className="flex items-center gap-4 px-6 py-2.5 rounded-full bg-white border border-[#E8E0D5] whitespace-nowrap hover:border-[#C9A86A] shadow-xs transition-colors"
            >
              <span className="font-serif font-bold text-xs tracking-[0.2em] text-[#9F7E44] uppercase">
                {item.outlet}
              </span>
              <span className="font-serif italic text-sm text-[#1C1917]">
                {item.quote}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

