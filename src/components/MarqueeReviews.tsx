import React from 'react';
import { Star, Quote, CheckCircle2, Award, Heart } from 'lucide-react';
import { REVIEWS_COLLECTION } from '../data/fragranceData';

export const MarqueeReviews: React.FC = () => {
  const row1 = REVIEWS_COLLECTION.slice(0, 3);
  const row2 = REVIEWS_COLLECTION.slice(3, 6);

  return (
    <section
      className="relative py-28 bg-[#0A0A0A] border-b border-white/10 overflow-hidden"
      id="marquee-reviews-section"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/3 -translate-y-1/2 w-96 h-96 rounded-full bg-[#BC9B6A]/5 blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 text-center space-y-3">
        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/[0.03] border border-white/10 text-[10px] font-mono tracking-[0.3em] text-[#BC9B6A] uppercase">
          <Star className="w-3.5 h-3.5 fill-[#BC9B6A]" />
          <span>VERIFIED COLLECTOR VERDICTS</span>
        </div>
        <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-[#F0F0F0] font-normal tracking-tight">
          Spoken in Whispers & Print
        </h2>
        <p className="max-w-xl mx-auto text-sm font-sans text-white/50 leading-relaxed">
          Evaluated by nose connoisseurs, design critics, and everyday devotees across Paris, London, Tokyo, and New York.
        </p>
      </div>

      {/* Row 1: Forward Marquee Ticker */}
      <div className="relative w-full overflow-hidden mask-fade-edges mb-6">
        <div className="animate-marquee gap-6">
          {[...row1, ...row1, ...row1].map((review, idx) => (
            <div
              key={`${review.id}-r1-${idx}`}
              className="w-[380px] sm:w-[460px] p-6 sm:p-8 rounded-sm bg-[#0D0D0D] border border-white/10 hover:border-[#BC9B6A]/50 transition-all duration-300 flex flex-col justify-between flex-shrink-0 group shadow-2xl"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex text-[#BC9B6A]">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-[#BC9B6A]" />
                    ))}
                  </div>
                  {review.publication ? (
                    <span className="font-serif text-xs text-[#BC9B6A] font-bold tracking-[0.2em] uppercase">
                      {review.publication}
                    </span>
                  ) : (
                    <span className="flex items-center gap-1.5 text-[10px] font-mono text-[#BC9B6A]">
                      <CheckCircle2 className="w-3 h-3 text-[#BC9B6A]" />
                      <span>Verified Collector</span>
                    </span>
                  )}
                </div>

                <p className="font-serif italic text-base sm:text-lg text-white/80 leading-relaxed">
                  &ldquo;{review.quote}&rdquo;
                </p>
              </div>

              <div className="pt-4 border-t border-white/5 flex items-center justify-between text-xs font-mono">
                <div>
                  <h4 className="text-[#F0F0F0] font-medium">{review.author}</h4>
                  <span className="text-white/40 text-[11px]">{review.roleOrLocation}</span>
                </div>
                <div className="text-right">
                  <span className="text-[#BC9B6A] block text-[11px] font-bold uppercase tracking-wider">{review.fragrancePicked}</span>
                  <span className="text-white/40 text-[10px]">{review.longevityVerdict}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Row 2: Reverse Marquee Ticker */}
      <div className="relative w-full overflow-hidden mask-fade-edges">
        <div className="animate-marquee-reverse gap-6">
          {[...row2, ...row2, ...row2].map((review, idx) => (
            <div
              key={`${review.id}-r2-${idx}`}
              className="w-[380px] sm:w-[460px] p-6 sm:p-8 rounded-sm bg-[#0D0D0D] border border-white/10 hover:border-[#BC9B6A]/50 transition-all duration-300 flex flex-col justify-between flex-shrink-0 group shadow-2xl"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex text-[#BC9B6A]">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-[#BC9B6A]" />
                    ))}
                  </div>
                  {review.publication ? (
                    <span className="font-serif text-xs text-[#BC9B6A] font-bold tracking-[0.2em] uppercase">
                      {review.publication}
                    </span>
                  ) : (
                    <span className="flex items-center gap-1.5 text-[10px] font-mono text-[#BC9B6A]">
                      <CheckCircle2 className="w-3 h-3 text-[#BC9B6A]" />
                      <span>Verified Collector</span>
                    </span>
                  )}
                </div>

                <p className="font-serif italic text-base sm:text-lg text-white/80 leading-relaxed">
                  &ldquo;{review.quote}&rdquo;
                </p>
              </div>

              <div className="pt-4 border-t border-white/5 flex items-center justify-between text-xs font-mono">
                <div>
                  <h4 className="text-[#F0F0F0] font-medium">{review.author}</h4>
                  <span className="text-white/40 text-[11px]">{review.roleOrLocation}</span>
                </div>
                <div className="text-right">
                  <span className="text-[#BC9B6A] block text-[11px] font-bold uppercase tracking-wider">{review.fragrancePicked}</span>
                  <span className="text-white/40 text-[10px]">{review.longevityVerdict}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
