import React, { useState, useRef } from 'react';
import { motion } from 'motion/react';
import { Package, Sparkles, Droplets, BookOpen, ShieldCheck, ArrowRight, Check, Compass, Layers } from 'lucide-react';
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

    const rotX = -((y - centerY) / centerY) * 10;
    const rotY = ((x - centerX) / centerX) * 10;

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
          <div className="relative w-full h-44 rounded-sm bg-[#070707] border border-white/10 flex items-center justify-center overflow-hidden mb-4">
            <div className="absolute inset-0 bg-[radial-gradient(#BC9B6A_1px,transparent_1px)] [background-size:16px_16px] opacity-15" />
            <div className="relative z-10 flex flex-col items-center gap-2">
              <div className="w-16 h-24 rounded-sm border-2 border-[#BC9B6A]/60 bg-[#BC9B6A]/10 flex flex-col items-center justify-center p-2 shadow-2xl backdrop-blur-md">
                <span className="text-[9px] font-mono text-[#BC9B6A] uppercase tracking-widest text-center">
                  50 ML EXTRAIT
                </span>
              </div>
              <span className="text-[10px] font-mono text-white/40">NUMBERED FLACON</span>
            </div>
          </div>
        );
      case 'item-2':
        return (
          <div className="relative w-full h-36 rounded-sm bg-[#070707] border border-white/10 flex items-center justify-center gap-3 mb-4">
            {[1, 2, 3].map((v) => (
              <div
                key={v}
                className="w-7 h-20 rounded-sm border border-[#BC9B6A]/40 bg-[#BC9B6A]/5 flex flex-col justify-end p-1.5 text-center shadow-lg"
              >
                <span className="text-[8px] font-mono text-[#BC9B6A]">0{v}</span>
              </div>
            ))}
          </div>
        );
      case 'item-3':
        return (
          <div className="relative w-full h-36 rounded-sm bg-[#070707] border border-white/10 flex items-center justify-center mb-4">
            <div className="w-20 h-20 rounded-full border-2 border-white/20 bg-white/5 flex items-center justify-center shadow-xl">
              <div className="w-12 h-12 rounded-full border border-[#BC9B6A]/50 bg-[#BC9B6A]/10 animate-pulse" />
            </div>
          </div>
        );
      case 'item-4':
      default:
        return (
          <div className="relative w-full h-44 rounded-sm bg-[#070707] border border-white/10 flex items-center justify-center mb-4 overflow-hidden">
            <div className="w-48 h-32 rounded-sm border border-white/20 bg-[#121212] p-3 flex flex-col justify-between shadow-2xl">
              <div className="flex justify-between items-center text-[9px] font-mono text-[#BC9B6A]">
                <span>AURA NOIR PRESS</span>
                <span>VOL. VII</span>
              </div>
              <div className="h-1 bg-white/10 w-3/4 rounded-full" />
              <div className="h-1 bg-white/10 w-1/2 rounded-full" />
              <div className="text-[8px] font-mono text-white/40 text-right">32 PAGES COTTON RAG</div>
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
      className={`${item.gridSpan} relative rounded-sm bg-[#0D0D0D] border transition-all duration-300 p-6 sm:p-8 flex flex-col justify-between overflow-hidden group shadow-2xl ${
        isHovered ? 'border-[#BC9B6A] shadow-black' : 'border-white/10'
      }`}
    >
      {/* Interactive Cursor Spotlight Glare */}
      {isHovered && (
        <div
          className="absolute inset-0 pointer-events-none transition-opacity duration-300 opacity-20"
          style={{
            background: `radial-gradient(circle 260px at ${glarePos.x}% ${glarePos.y}%, rgba(188, 155, 106, 0.4), transparent 80%)`,
          }}
        />
      )}

      {/* Top Tag & Dimensions */}
      <div>
        <div className="flex items-center justify-between gap-2 mb-4 text-xs font-mono">
          <span className="px-2.5 py-1 rounded-sm bg-[#BC9B6A]/10 border border-[#BC9B6A]/30 text-[#BC9B6A] text-[9px] tracking-widest uppercase font-bold">
            {item.badge}
          </span>
          <span className="text-white/40 text-[10px]">{item.dimensions}</span>
        </div>

        {/* Visual Graphic Representation */}
        {getItemVisual(item.id)}

        <h3 className="font-serif text-2xl text-[#F0F0F0] font-medium mb-2 group-hover:text-white transition-colors">
          {item.title}
        </h3>
        <p className="text-xs text-white/50 font-sans leading-relaxed mb-4">
          {item.description}
        </p>
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-white/5 text-xs font-mono text-white/50">
        <span className="text-[#BC9B6A]">{item.detailKey}</span>
        <span className="text-white/30 uppercase tracking-widest text-[9px]">INCLUDED IN BOX</span>
      </div>
    </div>
  );
};

export const SubscriptionBentoGrid: React.FC<SubscriptionBentoGridProps> = ({ onOpenQuiz }) => {
  return (
    <section
      className="relative py-32 px-4 sm:px-6 lg:px-8 bg-[#0A0A0A] border-b border-white/10 overflow-hidden"
      id="subscription-bento-section"
    >
      {/* Ambient background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-[#BC9B6A]/5 blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10 space-y-16">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/10 pb-8">
          <div className="space-y-3">
            <div className="flex items-center gap-2.5 text-[10px] font-mono tracking-[0.35em] text-[#BC9B6A] uppercase">
              <Package className="w-4 h-4 text-[#BC9B6A]" />
              <span>THE QUARTERLY ARCHIVE PASS</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-[#F0F0F0] font-normal tracking-tight">
              L’Abonnement Olfactif
            </h2>
          </div>
          <p className="max-w-md text-sm font-sans text-white/50 leading-relaxed">
            Delivered directly from the Grasse distillation cellars at each seasonal equinox.
            Four museum-grade objects curated for rigorous sensory exploration.
          </p>
        </div>

        {/* 3D Bento Grid Cards */}
        <div className="grid grid-cols-12 gap-6">
          {BENTO_BOX_ITEMS.map((item, idx) => (
            <TiltBentoCard key={item.id} item={item} index={idx} onOpenQuiz={onOpenQuiz} />
          ))}
        </div>

        {/* Subscription Guarantee & Action Bar */}
        <div className="p-8 sm:p-10 rounded-sm bg-[#0D0D0D] border border-white/10 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="space-y-2 text-center lg:text-left">
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 text-xs font-mono text-[#BC9B6A]">
              <span className="flex items-center gap-1.5">
                <Check className="w-4 h-4 text-[#BC9B6A]" />
                <span className="text-[11px] uppercase tracking-wider text-white/70">Pause or Cancel Anytime</span>
              </span>
              <span className="text-white/20">·</span>
              <span className="flex items-center gap-1.5">
                <Check className="w-4 h-4 text-[#BC9B6A]" />
                <span className="text-[11px] uppercase tracking-wider text-white/70">Free Insured International Delivery</span>
              </span>
              <span className="text-white/20">·</span>
              <span className="flex items-center gap-1.5">
                <Check className="w-4 h-4 text-[#BC9B6A]" />
                <span className="text-[11px] uppercase tracking-wider text-white/70">Cellar Pricing Guaranteed</span>
              </span>
            </div>
            <h3 className="font-serif text-2xl sm:text-3xl text-[#F0F0F0]">
              $165 per quarter <span className="text-base text-white/40 font-sans">($340 retail value)</span>
            </h3>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4 w-full lg:w-auto">
            <button
              onClick={onOpenQuiz}
              id="subscribe-quiz-btn"
              type="button"
              className="w-full sm:w-auto px-9 py-4 rounded-none bg-[#F0F0F0] text-black hover:bg-[#BC9B6A] hover:text-white font-mono text-xs uppercase tracking-[0.2em] font-bold transition-all shadow-xl flex items-center justify-center gap-2.5 cursor-pointer active:scale-95 whitespace-nowrap"
            >
              <Sparkles className="w-4 h-4" />
              <span>Personalize Your Quarterly Box</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
