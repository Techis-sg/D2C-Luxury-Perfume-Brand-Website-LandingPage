import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Compass, Eye, ShieldCheck, ArrowRight, Rotate3d, Layers } from 'lucide-react';
import { InteractiveBottle3D } from './InteractiveBottle3D';
import { BOTTLE_CALLOUTS, MASTER_FRAGRANCE } from '../data/fragranceData';

interface ProductShowcaseProps {
  onOpenQuiz: () => void;
}

export const ProductShowcaseSection: React.FC<ProductShowcaseProps> = ({ onOpenQuiz }) => {
  const [currentDegrees, setCurrentDegrees] = useState(0);

  // Compute which callout is closest to active angle
  const activeCalloutIndex = Math.floor(((currentDegrees + 45) % 360) / 90) % BOTTLE_CALLOUTS.length;
  const activeCallout = BOTTLE_CALLOUTS[activeCalloutIndex];

  return (
    <section
      className="relative py-28 px-4 sm:px-6 lg:px-8 bg-[#0A0A0A] border-b border-white/10 overflow-hidden"
      id="product-showcase-section"
    >
      {/* Background ambient spotlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[#BC9B6A]/5 blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10 space-y-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/[0.03] border border-white/10 text-[10px] font-mono tracking-[0.3em] text-[#BC9B6A] uppercase">
            <Rotate3d className="w-3.5 h-3.5" />
            <span>360° ARCHITECTURAL SHOWCASE</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-[#F0F0F0] font-normal tracking-tight">
            The Monument in Glass
          </h2>
          <p className="text-sm sm:text-base font-sans text-white/50 leading-relaxed text-pretty">
            Drag to rotate or scroll the page. As the flacon pivots, each facet reveals
            the structural chemistry, rare extraction ratios, and hand-cut glass anatomy.
          </p>
        </div>

        {/* Central 3D Stage & Floating Angle Callouts */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center min-h-[560px]">
          {/* Left Callouts */}
          <div className="lg:col-span-3 order-2 lg:order-1 space-y-6">
            {BOTTLE_CALLOUTS.slice(0, 2).map((callout, idx) => {
              const isHighlighted = activeCalloutIndex === idx;
              return (
                <div
                  key={callout.title}
                  className={`p-6 rounded-sm border transition-all duration-300 ${
                    isHighlighted
                      ? 'bg-[#141414] border-[#BC9B6A] shadow-2xl shadow-black'
                      : 'bg-[#0D0D0D] border-white/10 opacity-60 hover:opacity-100'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-mono mb-2">
                    <span className="text-[#BC9B6A] tracking-[0.2em] font-bold text-[10px] uppercase">
                      {callout.percentage} FRACTION
                    </span>
                    <span className="text-white/40 text-[10px]">{callout.origin}</span>
                  </div>
                  <h4 className="font-serif text-xl text-[#F0F0F0] font-medium mb-1">
                    {callout.title}
                  </h4>
                  <p className="text-xs text-white/50 font-sans leading-relaxed">
                    {callout.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Center 3D Interactive Bottle Canvas */}
          <div className="lg:col-span-6 order-1 lg:order-2 flex flex-col items-center">
            <div className="relative w-full h-[480px] sm:h-[540px] rounded-sm bg-gradient-to-b from-[#0D0D0D] to-[#070707] border border-white/10 overflow-hidden flex items-center justify-center shadow-2xl">
              {/* Bottle Canvas */}
              <InteractiveBottle3D
                className="w-full h-full"
                autoRotateSpeed={0.4}
                interactive={true}
                scrollRotationFactor={1.2}
                onRotationChange={(deg) => setCurrentDegrees(deg)}
                mode="showcase"
              />

              {/* Dynamic angle HUD badge */}
              <div className="absolute top-4 left-4 z-20 flex items-center gap-2 px-3 py-1.5 rounded-sm bg-black/80 border border-white/10 text-[9px] font-mono text-white/50 backdrop-blur-md uppercase tracking-wider">
                <Compass className="w-3 h-3 text-[#BC9B6A]" />
                <span>ORIENTATION: {Math.round(currentDegrees)}°</span>
              </div>

              {/* Fragrance badge */}
              <div className="absolute top-4 right-4 z-20 px-3 py-1.5 rounded-sm bg-[#BC9B6A]/10 border border-[#BC9B6A]/30 text-[9px] font-mono text-[#BC9B6A] backdrop-blur-md uppercase tracking-widest">
                <span>{MASTER_FRAGRANCE.editionNumber}</span>
              </div>
            </div>

            {/* Manual Rotation Angle Slider for accessibility & precise inspection */}
            <div className="w-full max-w-sm mt-4 px-4 flex items-center gap-3">
              <span className="text-[10px] font-mono text-white/30 uppercase">0°</span>
              <div className="flex-1 relative">
                <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#BC9B6A] transition-all duration-75"
                    style={{ width: `${(currentDegrees / 360) * 100}%` }}
                  />
                </div>
              </div>
              <span className="text-[10px] font-mono text-white/30 uppercase">360°</span>
            </div>
          </div>

          {/* Right Callouts */}
          <div className="lg:col-span-3 order-3 space-y-6">
            {BOTTLE_CALLOUTS.slice(2, 4).map((callout, idx) => {
              const actualIdx = idx + 2;
              const isHighlighted = activeCalloutIndex === actualIdx;
              return (
                <div
                  key={callout.title}
                  className={`p-6 rounded-sm border transition-all duration-300 ${
                    isHighlighted
                      ? 'bg-[#141414] border-[#BC9B6A] shadow-2xl shadow-black'
                      : 'bg-[#0D0D0D] border-white/10 opacity-60 hover:opacity-100'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-mono mb-2">
                    <span className="text-[#BC9B6A] tracking-[0.2em] font-bold text-[10px] uppercase">
                      {callout.percentage}
                    </span>
                    <span className="text-white/40 text-[10px]">{callout.origin}</span>
                  </div>
                  <h4 className="font-serif text-xl text-[#F0F0F0] font-medium mb-1">
                    {callout.title}
                  </h4>
                  <p className="text-xs text-white/50 font-sans leading-relaxed">
                    {callout.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Showcase Bottom Action Bar */}
        <div className="p-8 rounded-sm bg-[#0D0D0D] border border-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <h3 className="font-serif text-2xl text-[#F0F0F0]">
              Ready to experience this formulation on skin?
            </h3>
            <p className="text-xs font-mono text-white/40">
              Each 100ml flacon arrives sealed alongside two complimentary discovery vials.
            </p>
          </div>

          <button
            onClick={onOpenQuiz}
            id="showcase-quiz-cta-btn"
            type="button"
            className="px-8 py-4 rounded-none bg-[#F0F0F0] text-black hover:bg-[#BC9B6A] hover:text-white font-mono text-xs tracking-[0.2em] uppercase font-bold transition-all duration-300 flex items-center gap-2.5 shadow-xl whitespace-nowrap cursor-pointer active:scale-95"
          >
            <Sparkles className="w-4 h-4" />
            <span>Find Your Scent Formulation</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
