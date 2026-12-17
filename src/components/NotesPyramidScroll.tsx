import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { IconSun as Sun, IconSparkles as Sparkles, IconCompass as Compass, IconTrees as Trees, IconFlame as Flame, IconFlower as Flower2, IconShield as Shield, IconLayersIntersect as Layers, IconDroplets as Droplets, IconMapPin as MapPin, IconClock as Clock, IconArrowRight as ArrowRight } from '@tabler/icons-react';
import { SCENT_NOTES_PYRAMID } from '../data/fragranceData';
import { ScentNote } from '../types';

interface NotesPyramidScrollProps {
  onOpenQuiz: () => void;
}

export const NotesPyramidScroll: React.FC<NotesPyramidScrollProps> = ({ onOpenQuiz }) => {
  const [activeCategory, setActiveCategory] = useState<'Top' | 'Heart' | 'Base'>('Top');
  const [selectedNote, setSelectedNote] = useState<ScentNote>(SCENT_NOTES_PYRAMID[0]);

  const categories: Array<{ key: 'Top' | 'Heart' | 'Base'; label: string; timeline: string; subtitle: string }> = [
    {
      key: 'Top',
      label: 'TOP NOTES',
      timeline: '0 – 45 Minutes',
      subtitle: 'The Crystalline Awakening',
    },
    {
      key: 'Heart',
      label: 'HEART NOTES',
      timeline: '2 – 8 Hours',
      subtitle: 'The Soul & Emotional Silhouette',
    },
    {
      key: 'Base',
      label: 'BASE NOTES',
      timeline: '12 – 48+ Hours',
      subtitle: 'The Inescapable Memory on Skin',
    },
  ];

  const currentNotes = SCENT_NOTES_PYRAMID.filter((n) => n.category === activeCategory);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Sun':
        return <Sun className="w-5 h-5" />;
      case 'Sparkles':
        return <Sparkles className="w-5 h-5" />;
      case 'Compass':
        return <Compass className="w-5 h-5" />;
      case 'Trees':
        return <Trees className="w-5 h-5" />;
      case 'Flame':
        return <Flame className="w-5 h-5" />;
      case 'Flower2':
        return <Flower2 className="w-5 h-5" />;
      case 'Shield':
        return <Shield className="w-5 h-5" />;
      case 'Layers':
        return <Layers className="w-5 h-5" />;
      case 'Droplets':
      default:
        return <Droplets className="w-5 h-5" />;
    }
  };

  return (
    <section
      className="relative py-24 px-4 sm:px-6 lg:px-8 bg-[#FAF8F5] border-b border-[#E8E0D5] overflow-hidden"
      id="scent-pyramid-section"
    >
      {/* Subtle background radial ambient glow */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 rounded-full bg-[#C9A86A]/10 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10 space-y-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#E8E0D5] pb-8">
          <div className="space-y-3">
            <div className="flex items-center gap-3 text-[11px] font-semibold tracking-widest text-[#9F7E44] uppercase">
              <span className="h-[1px] w-8 bg-[#C9A86A]" />
              <span>THE OLFACTORY ARCHITECTURE</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-[#1C1917] font-bold tracking-tight">
              The Scent-Notes Pyramid
            </h2>
          </div>
          <p className="max-w-md text-sm font-sans text-[#6B6358] leading-relaxed">
            Every formulation is a calibrated kinetic symphony. As top citrus evaporates in morning warmth,
            rich rose absinthe and aged Mysore santal bloom across your unique skin warmth.
          </p>
        </div>

        {/* Interactive Category Selector Tabs */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {categories.map((cat, idx) => {
            const isActive = activeCategory === cat.key;
            return (
              <button
                key={cat.key}
                onClick={() => {
                  setActiveCategory(cat.key);
                  const firstOfCat = SCENT_NOTES_PYRAMID.find((n) => n.category === cat.key);
                  if (firstOfCat) setSelectedNote(firstOfCat);
                }}
                id={`pyramid-tab-${cat.key.toLowerCase()}`}
                type="button"
                className={`text-left p-6 sm:p-7 rounded-2xl border transition-all duration-300 relative overflow-hidden group cursor-pointer ${
                  isActive
                    ? 'bg-white border-[#C9A86A] shadow-md'
                    : 'bg-white/60 border-[#E8E0D5] hover:border-[#C9A86A]/60 hover:bg-white'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="active-pyramid-indicator"
                    className="absolute top-0 left-0 right-0 h-[3px] bg-[#C9A86A]"
                  />
                )}

                <div className="flex items-center justify-between mb-3 text-xs font-mono">
                  <span className={`tracking-wider text-[10px] font-bold uppercase ${isActive ? 'text-[#9F7E44]' : 'text-[#8C827A]'}`}>
                    PHASE 0{idx + 1}
                  </span>
                  <span className="flex items-center gap-1.5 text-[#6B6358] text-[11px] font-medium">
                    <Clock className="w-3.5 h-3.5 text-[#9F7E44]" />
                    <span>{cat.timeline}</span>
                  </span>
                </div>

                <h3 className="font-serif text-2xl text-[#1C1917] font-bold mb-1 group-hover:text-[#9F7E44] transition-colors">
                  {cat.label}
                </h3>
                <p className="text-xs text-[#7A7268] font-sans">
                  {cat.subtitle}
                </p>
              </button>
            );
          })}
        </div>

        {/* Active Category Notes Grid & Interactive Origin Pin Viewer */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Notes Selection Cards List (Left Column) */}
          <div className="lg:col-span-7 space-y-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.35 }}
                className="space-y-3"
              >
                {currentNotes.map((note) => {
                  const isCurrent = selectedNote.id === note.id;
                  return (
                    <div
                      key={note.id}
                      onClick={() => setSelectedNote(note)}
                      className={`p-6 rounded-2xl border transition-all duration-300 cursor-pointer ${
                        isCurrent
                          ? 'bg-white border-[#C9A86A] shadow-md scale-[1.01]'
                          : 'bg-white/70 border-[#E8E0D5] hover:border-[#C9A86A]/60 hover:bg-white'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-4 mb-3">
                        <div className="flex items-center gap-3">
                          <div
                            className={`p-3 rounded-xl border ${
                              isCurrent
                                ? 'bg-[#FAF4EC] border-[#C9A86A] text-[#9F7E44]'
                                : 'bg-[#FAF8F5] border-[#E8E0D5] text-[#8C827A]'
                            }`}
                          >
                            {getIcon(note.iconName)}
                          </div>
                          <div>
                            <span className="text-[10px] font-mono tracking-wider font-bold text-[#9F7E44] uppercase block">
                              {note.tag} · {note.concentration}
                            </span>
                            <h4 className="font-serif text-xl sm:text-2xl text-[#1C1917] font-bold">
                              {note.name}
                            </h4>
                          </div>
                        </div>

                        <div className="text-right">
                          <span className="text-xs font-mono text-[#6B6358] font-semibold block">{note.volatility}</span>
                          <span className="text-[10px] font-mono text-[#8C827A]">{note.olfactoryFamily}</span>
                        </div>
                      </div>

                      <p className="text-sm text-[#5A5248] font-sans leading-relaxed mb-4">
                        {note.description}
                      </p>

                      <div className="flex items-center justify-between text-xs font-mono text-[#7A7268] pt-3 border-t border-[#F0EAE1]">
                        <span className="italic text-[#6B6358] font-serif text-sm">{note.botanicalName}</span>
                        <span className="flex items-center gap-1.5 text-[#9F7E44] font-semibold">
                          <MapPin className="w-3.5 h-3.5" />
                          <span>{note.origin}</span>
                        </span>
                      </div>
                    </div>
                  );
                })}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Botanical Origin Map Pin Radar Card (Right Column) */}
          <div className="lg:col-span-5">
            <div className="p-7 rounded-2xl bg-white border border-[#E8E0D5] shadow-md relative overflow-hidden space-y-6 sticky top-28">
              <div className="flex items-center justify-between relative z-10 border-b border-[#F0EAE1] pb-4">
                <div className="flex items-center gap-2">
                  <Compass className="w-4 h-4 text-[#9F7E44]" />
                  <span className="font-mono text-xs tracking-wider text-[#1C1917] font-bold uppercase">
                    HARVEST TERROIR RADAR
                  </span>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-[#FAF4EC] text-[#9F7E44] border border-[#E8DCC8] font-mono text-[11px] font-bold">
                  {selectedNote.coordinates}
                </span>
              </div>

              {/* Graphical radar map preview */}
              <div className="relative h-44 w-full rounded-xl bg-[#FAF8F5] border border-[#E8E0D5] flex items-center justify-center overflow-hidden">
                {/* Radar Concentric Rings */}
                <div className="absolute w-36 h-36 rounded-full border border-[#C9A86A]/20 animate-ping" style={{ animationDuration: '3.5s' }} />
                <div className="absolute w-28 h-28 rounded-full border border-[#C9A86A]/30" />
                <div className="absolute w-16 h-16 rounded-full border border-[#C9A86A]/50" />
                
                {/* Crosshairs */}
                <div className="absolute inset-x-0 h-px bg-[#E8E0D5]" />
                <div className="absolute inset-y-0 w-px bg-[#E8E0D5]" />

                {/* Central Origin Pin */}
                <motion.div
                  key={selectedNote.id}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="relative z-10 flex flex-col items-center gap-1"
                >
                  <div className="p-3 rounded-full bg-[#C9A86A] text-white shadow-lg">
                    <MapPin className="w-5 h-5 fill-white" />
                  </div>
                  <span className="px-3 py-0.5 rounded-full bg-white border border-[#E8E0D5] text-[11px] font-mono text-[#1C1917] font-bold whitespace-nowrap shadow-xs">
                    {selectedNote.region}
                  </span>
                </motion.div>
              </div>

              {/* Detailed note dissection */}
              <div className="space-y-4 relative z-10">
                <div className="space-y-1">
                  <span className="text-[10px] font-mono tracking-wider text-[#8C827A] uppercase">
                    SELECTED BOTANICAL FRACTION
                  </span>
                  <h4 className="font-serif text-2xl text-[#1C1917] font-bold">
                    {selectedNote.name}
                  </h4>
                  <p className="text-xs font-mono text-[#9F7E44] italic">
                    {selectedNote.botanicalName}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3 p-4 rounded-xl bg-[#FAF8F5] border border-[#E8E0D5] text-xs font-mono">
                  <div>
                    <span className="text-[#8C827A] block mb-0.5 text-[10px] uppercase">Extraction Method</span>
                    <span className="text-[#1C1917] font-medium">Dawn Cold Distillation</span>
                  </div>
                  <div>
                    <span className="text-[#8C827A] block mb-0.5 text-[10px] uppercase">Pure Extrait Ratio</span>
                    <span className="text-[#9F7E44] font-bold">{selectedNote.concentration}</span>
                  </div>
                </div>

                <button
                  onClick={onOpenQuiz}
                  id="pyramid-find-match-btn"
                  type="button"
                  className="w-full py-3.5 px-5 rounded-full bg-[#1C1917] hover:bg-[#9F7E44] text-[#FAF8F5] font-mono text-xs uppercase font-bold tracking-wider transition-all flex items-center justify-center gap-2 shadow-md active:scale-98 cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#C9A86A]" />
                  <span>Find Notes That Match Your Skin</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

