import React from 'react';
import { IconStar as Star, IconQuote as Quote, IconCircleCheck as CheckCircle2, IconAward as Award, IconHeart as Heart } from '@tabler/icons-react';
import { REVIEWS_COLLECTION } from '../data/fragranceData';

export const MarqueeReviews: React.FC = () => {
  const row1 = REVIEWS_COLLECTION.slice(0, 3);
  const row2 = REVIEWS_COLLECTION.slice(3, 6);

  return (
    <section
      className="relative py-24 bg-[#FAF8F5] border-b border-[#E8E0D5] overflow-hidden"
      id="marquee-reviews-section"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/3 -translate-y-1/2 w-96 h-96 rounded-full bg-[#C9A86A]/8 blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 text-center space-y-3">
        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#FAF4EC] border border-[#E8DCC8] text-[10px] font-mono tracking-widest text-[#9F7E44] uppercase font-bold">
          <Star className="w-3.5 h-3.5 fill-[#C9A86A] text-[#C9A86A]" />
          <span>VERIFIED COLLECTOR VERDICTS</span>
        </div>
        <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-[#1C1917] font-bold tracking-tight">
          Spoken in Whispers & Print
        </h2>
        <p className="max-w-xl mx-auto text-sm font-sans text-[#6B6358] leading-relaxed">
          Evaluated by master noses, design critics, and everyday connoisseurs across Paris, Grasse, Tokyo, and New York.
        </p>
      </div>

      {/* Row 1: Forward Marquee Ticker */}
      <div className="relative w-full overflow-hidden mask-fade-edges mb-6">
        <div className="animate-marquee gap-6">
          {[...row1, ...row1, ...row1].map((review, idx) => (
            <div
              key={`${review.id}-r1-${idx}`}
              className="w-[380px] sm:w-[460px] p-6 sm:p-8 rounded-2xl bg-white border border-[#E8E0D5] hover:border-[#C9A86A] transition-all duration-300 flex flex-col justify-between flex-shrink-0 group shadow-xs hover:shadow-md"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex text-[#C9A86A]">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-[#C9A86A] text-[#C9A86A]" />
                    ))}
                  </div>
                  {review.publication ? (
                    <span className="font-serif text-xs text-[#9F7E44] font-bold tracking-widest uppercase">
                      {review.publication}
                    </span>
                  ) : (
                    <span className="flex items-center gap-1.5 text-[10px] font-mono text-[#2D6A4F] font-bold">
                      <CheckCircle2 className="w-3 h-3 text-[#2D6A4F]" />
                      <span>Verified Collector</span>
                    </span>
                  )}
                </div>

                <p className="font-serif italic text-base sm:text-lg text-[#1C1917] leading-relaxed">
                  &ldquo;{review.quote}&rdquo;
                </p>
              </div>

              <div className="pt-4 border-t border-[#F0EAE1] flex items-center justify-between text-xs font-mono">
                <div>
                  <h4 className="text-[#1C1917] font-bold">{review.author}</h4>
                  <span className="text-[#8C827A] text-[11px]">{review.roleOrLocation}</span>
                </div>
                <div className="text-right">
                  <span className="text-[#9F7E44] block text-[11px] font-bold uppercase tracking-wider">{review.fragrancePicked}</span>
                  <span className="text-[#8C827A] text-[10px]">{review.longevityVerdict}</span>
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
              className="w-[380px] sm:w-[460px] p-6 sm:p-8 rounded-2xl bg-white border border-[#E8E0D5] hover:border-[#C9A86A] transition-all duration-300 flex flex-col justify-between flex-shrink-0 group shadow-xs hover:shadow-md"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex text-[#C9A86A]">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-[#C9A86A] text-[#C9A86A]" />
                    ))}
                  </div>
                  {review.publication ? (
                    <span className="font-serif text-xs text-[#9F7E44] font-bold tracking-widest uppercase">
                      {review.publication}
                    </span>
                  ) : (
                    <span className="flex items-center gap-1.5 text-[10px] font-mono text-[#2D6A4F] font-bold">
                      <CheckCircle2 className="w-3 h-3 text-[#2D6A4F]" />
                      <span>Verified Collector</span>
                    </span>
                  )}
                </div>

                <p className="font-serif italic text-base sm:text-lg text-[#1C1917] leading-relaxed">
                  &ldquo;{review.quote}&rdquo;
                </p>
              </div>

              <div className="pt-4 border-t border-[#F0EAE1] flex items-center justify-between text-xs font-mono">
                <div>
                  <h4 className="text-[#1C1917] font-bold">{review.author}</h4>
                  <span className="text-[#8C827A] text-[11px]">{review.roleOrLocation}</span>
                </div>
                <div className="text-right">
                  <span className="text-[#9F7E44] block text-[11px] font-bold uppercase tracking-wider">{review.fragrancePicked}</span>
                  <span className="text-[#8C827A] text-[10px]">{review.longevityVerdict}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

