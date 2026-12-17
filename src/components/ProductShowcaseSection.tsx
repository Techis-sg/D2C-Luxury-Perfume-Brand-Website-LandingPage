import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { IconSparkles as Sparkles, IconCompass as Compass, IconEye as Eye, IconShieldCheck as ShieldCheck, IconArrowRight as ArrowRight, IconRotate3d as Rotate3d, IconLayersIntersect as Layers, IconShoppingBag as ShoppingBag, IconDroplets as Droplets, IconWand as Wand2, IconCheck as Check } from '@tabler/icons-react';
import { InteractiveBottle3D } from './InteractiveBottle3D';
import { BOTTLE_CALLOUTS, FRAGRANCE_PROFILES } from '../data/fragranceData';
import { FragranceProfile } from '../types';

interface ProductShowcaseProps {
  onOpenQuiz: () => void;
  onAddToCart: (fragrance: FragranceProfile, size?: string, engraving?: string) => void;
  currentFragrance: FragranceProfile;
  onSelectFragrance: (fragrance: FragranceProfile) => void;
}

export const ProductShowcaseSection: React.FC<ProductShowcaseProps> = ({
  onOpenQuiz,
  onAddToCart,
  currentFragrance,
  onSelectFragrance,
}) => {
  const [currentDegrees, setCurrentDegrees] = useState(0);
  const [engravingText, setEngravingText] = useState('');
  const [selectedSize, setSelectedSize] = useState('100ml');
  const [sprayCount, setSprayCount] = useState(0);
  const [addedToast, setAddedToast] = useState(false);

  // Compute active callout
  const activeCalloutIndex = Math.floor(((currentDegrees + 45) % 360) / 90) % BOTTLE_CALLOUTS.length;

  const currentSizeObj = currentFragrance.sizes.find((s) => s.size === selectedSize) || currentFragrance.sizes[1];

  const handleAddToCart = () => {
    onAddToCart(currentFragrance, selectedSize, engravingText);
    setAddedToast(true);
    setTimeout(() => setAddedToast(false), 2200);
  };

  const triggerSpray = () => {
    setSprayCount((prev) => prev + 1);
  };

  return (
    <section
      className="relative py-24 px-4 sm:px-6 lg:px-8 bg-[#FAF8F5] border-b border-[#E8E0D5] overflow-hidden"
      id="product-showcase-section"
    >
      {/* Subtle ambient warm gold radial aura */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-[#C9A86A]/8 blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10 space-y-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white border border-[#E8DCC8] shadow-xs text-[11px] font-semibold tracking-widest text-[#9F7E44] uppercase">
            <Rotate3d className="w-3.5 h-3.5" />
            <span>360° ATELIER FLACON INSPECTION</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-[#1C1917] font-bold tracking-tight">
            The Crystal Sanctuary
          </h2>
          <p className="text-sm sm:text-base font-sans text-[#6B6358] leading-relaxed max-w-2xl mx-auto">
            Rotate the hand-polished French crystal flacon. Customize your 24k gold leaf bespoke engraving, test the atomizer mist, and explore origin extraction ratios.
          </p>

          {/* Fragrance Switcher */}
          <div className="flex flex-wrap justify-center gap-2 pt-2">
            {FRAGRANCE_PROFILES.map((frag) => {
              const isSelected = currentFragrance.id === frag.id;
              return (
                <button
                  key={frag.id}
                  onClick={() => onSelectFragrance(frag)}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all flex items-center gap-2 border ${
                    isSelected
                      ? 'bg-[#1C1917] text-white border-[#1C1917] shadow-xs'
                      : 'bg-white text-[#4A4238] border-[#E8E0D5] hover:border-[#C9A86A]'
                  }`}
                >
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: frag.bottleColor }} />
                  <span>{frag.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Central 3D Stage with Bespoke Customizer & Provenance Callouts */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center min-h-[580px]">
          {/* Left Column: Terroir Anatomy Cards */}
          <div className="lg:col-span-3 order-2 lg:order-1 space-y-4">
            {BOTTLE_CALLOUTS.slice(0, 2).map((callout, idx) => {
              const isHighlighted = activeCalloutIndex === idx;
              return (
                <div
                  key={callout.title}
                  className={`p-5 rounded-xl border transition-all duration-300 ${
                    isHighlighted
                      ? 'bg-white border-[#C9A86A] shadow-md scale-[1.02]'
                      : 'bg-white/70 border-[#E8E0D5] opacity-75 hover:opacity-100 hover:bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-mono mb-2">
                    <span className="text-[#9F7E44] tracking-wider font-bold text-[10px] uppercase">
                      {callout.percentage} FRACTION
                    </span>
                    <span className="text-[#8C827A] text-[10px]">{callout.origin}</span>
                  </div>
                  <h4 className="font-serif text-lg text-[#1C1917] font-bold mb-1">
                    {callout.title}
                  </h4>
                  <p className="text-xs text-[#6B6358] font-sans leading-relaxed">
                    {callout.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Center Column: 3D Interactive Bottle Canvas with Spray & Angle HUD */}
          <div className="lg:col-span-6 order-1 lg:order-2 flex flex-col items-center">
            <div className="relative w-full h-[460px] sm:h-[520px] rounded-2xl bg-gradient-to-b from-white via-[#FAF4EC] to-[#F5EFE6] border border-[#E8E0D5] overflow-hidden flex items-center justify-center shadow-lg">
              {/* Bottle 3D Canvas */}
              <InteractiveBottle3D
                className="w-full h-full"
                autoRotateSpeed={0.35}
                interactive={true}
                scrollRotationFactor={1.2}
                onRotationChange={(deg) => setCurrentDegrees(deg)}
                accentColor={currentFragrance.bottleColor}
                fragranceName={currentFragrance.name}
                engravedText={engravingText}
                sprayTrigger={sprayCount}
                mode="showcase"
              />

              {/* Dynamic angle HUD badge */}
              <div className="absolute top-4 left-4 z-20 flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/90 border border-[#E8E0D5] text-[10px] font-mono text-[#6B6358] backdrop-blur-md uppercase tracking-wider shadow-xs">
                <Compass className="w-3 h-3 text-[#9F7E44]" />
                <span>ORIENTATION: {Math.round(currentDegrees)}°</span>
              </div>

              {/* Fragrance Edition badge */}
              <div className="absolute top-4 right-4 z-20 px-3 py-1.5 rounded-full bg-[#FAF4EC] border border-[#E8DCC8] text-[10px] font-mono text-[#9F7E44] backdrop-blur-md font-bold uppercase tracking-widest shadow-xs">
                <span>{currentFragrance.editionNumber}</span>
              </div>

              {/* Interactive Spray Mist Button over the 3D canvas */}
              <button
                onClick={triggerSpray}
                className="absolute bottom-4 right-4 z-20 px-3.5 py-2 rounded-full bg-white/95 hover:bg-[#FAF4EC] text-[#1C1917] border border-[#C9A86A] text-xs font-semibold shadow-md flex items-center gap-1.5 hover:scale-105 active:scale-95 transition-all cursor-pointer"
              >
                <Droplets className="w-3.5 h-3.5 text-[#9F7E44] animate-pulse" />
                <span>Spray Mist</span>
              </button>
            </div>

            {/* Manual Angle Rotation Slider */}
            <div className="w-full max-w-sm mt-3 px-4 flex items-center gap-3">
              <span className="text-[10px] font-mono text-[#8C827A] uppercase">0°</span>
              <div className="flex-1 relative">
                <div className="h-1.5 bg-[#E8E0D5] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#C9A86A] transition-all duration-75"
                    style={{ width: `${(currentDegrees / 360) * 100}%` }}
                  />
                </div>
              </div>
              <span className="text-[10px] font-mono text-[#8C827A] uppercase">360°</span>
            </div>
          </div>

          {/* Right Column: Bespoke Customizer & Add to Wardrobe Controls */}
          <div className="lg:col-span-3 order-3 space-y-4">
            <div className="p-5 rounded-2xl bg-white border border-[#E8E0D5] shadow-md space-y-4">
              <div className="flex items-center justify-between border-b border-[#F0EAE1] pb-3">
                <div className="flex items-center gap-2">
                  <Wand2 className="w-4 h-4 text-[#9F7E44]" />
                  <span className="text-xs font-bold uppercase tracking-wider text-[#1C1917]">
                    Bespoke Atelier
                  </span>
                </div>
                <span className="text-[10px] font-mono text-[#2D6A4F] bg-[#EBF5ED] px-2 py-0.5 rounded-full font-bold">
                  FREE ENGRAVING
                </span>
              </div>

              {/* Custom Monogram / Name Input */}
              <div className="space-y-1.5">
                <label className="text-[11px] font-medium text-[#4A4238] block">
                  Engrave Bottle Plate (Up to 12 chars):
                </label>
                <input
                  type="text"
                  maxLength={12}
                  value={engravingText}
                  onChange={(e) => setEngravingText(e.target.value)}
                  placeholder="e.g. ELEANOR · 2026"
                  className="w-full px-3 py-2 text-xs font-mono uppercase bg-[#FAF8F5] border border-[#E8E0D5] rounded-lg focus:outline-none focus:border-[#C9A86A] text-[#1C1917]"
                />
                <span className="text-[10px] text-[#8C827A] block">
                  Updates in real-time gold foil on the 3D crystal bottle
                </span>
              </div>

              {/* Size Selector */}
              <div className="space-y-2 pt-1 border-t border-[#F0EAE1]">
                <label className="text-[11px] font-medium text-[#4A4238] block">
                  Select Concentration & Volume:
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {currentFragrance.sizes.map((s) => {
                    const isSizeActive = selectedSize === s.size;
                    return (
                      <button
                        key={s.size}
                        onClick={() => setSelectedSize(s.size)}
                        className={`p-2 rounded-lg border text-left transition-all ${
                          isSizeActive
                            ? 'bg-[#FAF4EC] border-[#C9A86A] text-[#1C1917] font-semibold'
                            : 'bg-white border-[#E8E0D5] text-[#5A5248] hover:border-[#C9A86A]'
                        }`}
                      >
                        <span className="block text-xs">{s.size}</span>
                        <span className="block font-mono text-[11px] text-[#9F7E44] font-bold">
                          ${s.price}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Direct Add to Cart Action */}
              <button
                onClick={handleAddToCart}
                id="atelier-add-to-cart-btn"
                className="w-full py-3.5 rounded-xl bg-[#1C1917] hover:bg-[#9F7E44] text-[#FAF8F5] font-bold text-xs uppercase tracking-widest shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-98"
              >
                {addedToast ? (
                  <>
                    <Check className="w-4 h-4 text-[#A7F3D0]" />
                    <span>Added to Wardrobe!</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4 text-[#C9A86A]" />
                    <span>Add {currentSizeObj.size} · ${currentSizeObj.price}</span>
                  </>
                )}
              </button>

              <p className="text-[11px] text-center text-[#8C827A] flex items-center justify-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-[#9F7E44]" />
                Includes 2ml trial vial & free exchanges
              </p>
            </div>

            {/* Provenance Card */}
            {BOTTLE_CALLOUTS.slice(2, 3).map((callout) => (
              <div
                key={callout.title}
                className="p-4 rounded-xl bg-white/80 border border-[#E8E0D5] text-xs space-y-1"
              >
                <div className="flex justify-between text-[#9F7E44] font-mono text-[10px] font-bold uppercase">
                  <span>{callout.percentage}</span>
                  <span>{callout.origin}</span>
                </div>
                <h5 className="font-serif font-bold text-[#1C1917]">{callout.title}</h5>
                <p className="text-[#6B6358]">{callout.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Showcase Bottom Action Bar */}
        <div className="p-6 sm:p-8 rounded-2xl bg-white border border-[#E8E0D5] shadow-xs flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <h3 className="font-serif text-2xl font-bold text-[#1C1917]">
              Undecided on your signature note?
            </h3>
            <p className="text-xs text-[#6B6358]">
              Take our interactive Scent Consultation or order the complete Discovery Trio with a $38 store credit.
            </p>
          </div>

          <div className="flex items-center gap-3 flex-wrap justify-center">
            <button
              onClick={onOpenQuiz}
              id="showcase-quiz-cta-btn"
              type="button"
              className="px-6 py-3 rounded-full bg-[#1C1917] hover:bg-[#9F7E44] text-[#FAF8F5] font-semibold text-xs tracking-wider uppercase transition-all flex items-center gap-2 shadow-sm"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#E5C78B]" />
              <span>Scent Match Quiz</span>
            </button>
            <button
              onClick={handleAddToCart}
              className="px-6 py-3 rounded-full bg-[#FAF4EC] hover:bg-[#F3E8D7] text-[#9F7E44] border border-[#C9A86A] font-semibold text-xs tracking-wider uppercase transition-all flex items-center gap-2"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Claim Limited Edition</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

