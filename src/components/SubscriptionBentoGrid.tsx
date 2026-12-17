import React, { useState, useRef } from 'react';
import { motion } from 'motion/react';
import { IconPackage as Package, IconSparkles as Sparkles, IconDroplets as Droplets, IconBook as BookOpen, IconShieldCheck as ShieldCheck, IconArrowRight as ArrowRight, IconCheck as Check, IconCompass as Compass, IconLayersIntersect as Layers, IconShoppingBag as ShoppingBag } from '@tabler/icons-react';
import { BENTO_BOX_ITEMS } from '../data/fragranceData';
import { BentoBoxItem } from '../types';

interface SubscriptionBentoGridProps {
  onOpenQuiz: () => void;
}

// 3D Card Component with cursor-tracked perspective tilt & spotlight glare
const TiltBentoCard: React.FC<{ item: BentoBoxItem; index: number; onOpenQuiz: () => void }> = ({
  item,
  index,
  onOpenQuiz,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [glarePos, setGlarePos] = useState({ x: 50, y: 50 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotX = -((y - centerY) / centerY) * 8;
    const rotY = ((x - centerX) / centerX) * 8;

    setRotateX(rotX);
    setRotateY(rotY);
    setGlarePos({ x: (x / rect.width) * 100, y: (y / rect.height) * 100 });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setRotateX(0);
    setRotateY(0);
  };

  const getItemVisual = (id: string) => {
    switch (id) {
      case 'item-1':
        return (
          <div className="relative w-full h-44 rounded-xl bg-gradient-to-b from-white to-[#FAF4EC] border border-[#E8E0D5] flex items-center justify-center overflow-hidden mb-4 shadow-xs">
            <div className="relative z-10 flex flex-col items-center gap-2">
              <div className="w-16 h-24 rounded-lg border-2 border-[#C9A86A] bg-white flex flex-col items-center justify-center p-2 shadow-md">
                <span className="text-[9px] font-mono text-[#9F7E44] font-bold uppercase tracking-wider text-center">
                  50 ML EXTRAIT
                </span>
              </div>
              <span className="text-[10px] font-mono text-[#8C827A]">NUMBERED FLACON</span>
            </div>
          </div>
        );
      case 'item-2':
        return (
          <div className="relative w-full h-36 rounded-xl bg-gradient-to-b from-white to-[#FAF4EC] border border-[#E8E0D5] flex items-center justify-center gap-3 mb-4 shadow-xs">
            {[1, 2, 3].map((v) => (
              <div
                key={v}
                className="w-7 h-20 rounded-md border border-[#C9A86A] bg-white flex flex-col justify-end p-1.5 text-center shadow-xs"
              >
                <span className="text-[9px] font-mono text-[#9F7E44] font-bold">0{v}</span>
              </div>
            ))}
          </div>
        );
      case 'item-3':
        return (
          <div className="relative w-full h-36 rounded-xl bg-gradient-to-b from-white to-[#FAF4EC] border border-[#E8E0D5] flex items-center justify-center mb-4 shadow-xs">
            <div className="w-20 h-20 rounded-full border-2 border-[#E8E0D5] bg-white flex items-center justify-center shadow-sm">
              <div className="w-12 h-12 rounded-full border border-[#C9A86A] bg-[#FAF4EC] animate-pulse" />
            </div>
          </div>
        );
      case 'item-4':
      default:
        return (
          <div className="relative w-full h-44 rounded-xl bg-gradient-to-b from-white to-[#FAF4EC] border border-[#E8E0D5] flex items-center justify-center mb-4 overflow-hidden shadow-xs">
            <div className="w-48 h-32 rounded-lg border border-[#E8E0D5] bg-white p-3 flex flex-col justify-between shadow-md">
              <div className="flex justify-between items-center text-[9px] font-mono text-[#9F7E44] font-bold">
                <span>ORPHÉE PRESS</span>
                <span>VOL. IX</span>
              </div>
              <div className="h-1 bg-[#FAF4EC] w-3/4 rounded-full" />
              <div className="h-1 bg-[#FAF4EC] w-1/2 rounded-full" />
              <div className="text-[9px] font-mono text-[#8C827A] text-right">32 PAGES COTTON RAG</div>
            </div>
          </div>
        );
    }
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(${
          isHovered ? 1.02 : 1
        }, ${isHovered ? 1.02 : 1}, 1)`,
        transition: isHovered ? 'transform 0.1s ease-out' : 'transform 0.5s ease-out',
      }}
      className={`${item.gridSpan} relative rounded-2xl bg-white border transition-all duration-300 p-6 sm:p-8 flex flex-col justify-between overflow-hidden group shadow-sm ${
        isHovered ? 'border-[#C9A86A] shadow-lg' : 'border-[#E8E0D5]'
      }`}
    >
      {/* Interactive Cursor Spotlight Glare */}
      {isHovered && (
        <div
          className="absolute inset-0 pointer-events-none transition-opacity duration-300 opacity-30"
          style={{
            background: `radial-gradient(circle 260px at ${glarePos.x}% ${glarePos.y}%, rgba(201, 168, 106, 0.25), transparent 80%)`,
          }}
        />
      )}

      {/* Top Tag & Dimensions */}
      <div>
        <div className="flex items-center justify-between gap-2 mb-4 text-xs font-mono">
          <span className="px-2.5 py-1 rounded-full bg-[#FAF4EC] border border-[#E8DCC8] text-[#9F7E44] text-[9px] tracking-wider uppercase font-bold">
            {item.badge}
          </span>
          <span className="text-[#8C827A] text-[10px]">{item.dimensions}</span>
        </div>

        {/* Visual Graphic Representation */}
        {getItemVisual(item.id)}

        <h3 className="font-serif text-2xl text-[#1C1917] font-bold mb-2 group-hover:text-[#9F7E44] transition-colors">
          {item.title}
        </h3>
        <p className="text-xs text-[#6B6358] font-sans leading-relaxed mb-4">
          {item.description}
        </p>
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-[#F0EAE1] text-xs font-mono text-[#6B6358]">
        <span className="text-[#9F7E44] font-bold">{item.detailKey}</span>
        <span className="text-[#8C827A] uppercase tracking-widest text-[9px]">INCLUDED IN QUARTERLY BOX</span>
      </div>
    </div>
  );
};

export const SubscriptionBentoGrid: React.FC<SubscriptionBentoGridProps> = ({ onOpenQuiz }) => {
  return (
    <section
      className="relative py-24 px-4 sm:px-6 lg:px-8 bg-[#FAF8F5] border-b border-[#E8E0D5] overflow-hidden"
      id="subscription-bento-section"
    >
      {/* Ambient background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-[#C9A86A]/8 blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10 space-y-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#E8E0D5] pb-8">
          <div className="space-y-3">
            <div className="flex items-center gap-2.5 text-[11px] font-semibold tracking-widest text-[#9F7E44] uppercase">
              <Package className="w-4 h-4 text-[#9F7E44]" />
              <span>THE QUARTERLY ARCHIVE PASS</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-[#1C1917] font-bold tracking-tight">
              L’Abonnement Olfactif
            </h2>
          </div>
          <p className="max-w-md text-sm font-sans text-[#6B6358] leading-relaxed">
            Delivered directly from our Grasse distillation cellars at each seasonal equinox.
            Four museum-grade objects curated for an intimate olfactory ritual.
          </p>
        </div>

        {/* 3D Bento Grid Cards */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {BENTO_BOX_ITEMS.map((item, idx) => (
            <TiltBentoCard key={item.id} item={item} index={idx} onOpenQuiz={onOpenQuiz} />
          ))}
        </div>

        {/* Subscription Guarantee & Action Bar */}
        <div className="p-8 sm:p-10 rounded-2xl bg-white border border-[#E8E0D5] shadow-md flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="space-y-2 text-center lg:text-left">
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 text-xs font-mono text-[#9F7E44]">
              <span className="flex items-center gap-1.5">
                <Check className="w-4 h-4 text-[#2D6A4F]" />
                <span className="text-[11px] uppercase tracking-wider text-[#4A4238] font-semibold">Pause or Cancel Anytime</span>
              </span>
              <span className="text-[#D4C8B8]">·</span>
              <span className="flex items-center gap-1.5">
                <Check className="w-4 h-4 text-[#2D6A4F]" />
                <span className="text-[11px] uppercase tracking-wider text-[#4A4238] font-semibold">Free Insured Global Delivery</span>
              </span>
              <span className="text-[#D4C8B8]">·</span>
              <span className="flex items-center gap-1.5">
                <Check className="w-4 h-4 text-[#2D6A4F]" />
                <span className="text-[11px] uppercase tracking-wider text-[#4A4238] font-semibold">Cellar Batch Allocation</span>
              </span>
            </div>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#1C1917]">
              $165 per quarter <span className="text-base text-[#8C827A] font-sans font-normal">($340 retail value)</span>
            </h3>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4 w-full lg:w-auto">
            <button
              onClick={onOpenQuiz}
              id="subscribe-quiz-btn"
              type="button"
              className="w-full sm:w-auto px-9 py-4 rounded-full bg-[#1C1917] hover:bg-[#9F7E44] text-[#FAF8F5] font-mono text-xs uppercase tracking-widest font-bold transition-all shadow-md flex items-center justify-center gap-2.5 cursor-pointer active:scale-98 whitespace-nowrap"
            >
              <Sparkles className="w-4 h-4 text-[#C9A86A]" />
              <span>Personalize Your Quarterly Box</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

