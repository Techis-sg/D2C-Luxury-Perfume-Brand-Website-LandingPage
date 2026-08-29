import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sun, Sparkles, Compass, Trees, Flame, Flower2, Shield, Layers, Droplets, MapPin, Clock, ArrowRight } from 'lucide-react';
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
      className="relative py-28 px-4 sm:px-6 lg:px-8 bg-[#0A0A0A] border-b border-white/10 overflow-hidden"
      id="scent-pyramid-section"
    >
      {/* Subtle background radial ambient glow */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 rounded-full bg-[#BC9B6A]/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10 space-y-16">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/10 pb-8">
          <div className="space-y-3">
            <div className="flex items-center gap-3 text-[10px] font-mono tracking-[0.35em] text-[#BC9B6A] uppercase">
              <span className="h-[1px] w-8 bg-[#BC9B6A]" />
              <span>THE OLFACTORY ARCHITECTURE</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-[#F0F0F0] font-normal tracking-tight">
              The Scent-Notes Pyramid
            </h2>
          </div>
          <p className="max-w-md text-sm font-sans text-white/50 leading-relaxed">
            Every formulation is a calibrated kinetic sculpture. As volatile molecules evaporate,
            deep raw resins uncoil across your body’s unique natural thermal gradient.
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
                className={`text-left p-6 sm:p-7 rounded-sm border transition-all duration-300 relative overflow-hidden group cursor-pointer ${
                  isActive
                    ? 'bg-[#141414] border-[#BC9B6A] shadow-2xl shadow-black'
                    : 'bg-[#0D0D0D] border-white/10 hover:border-white/20 hover:bg-[#121212]'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="active-pyramid-indicator"
                    className="absolute top-0 left-0 right-0 h-[2px] bg-[#BC9B6A]"
                  />
                )}

                <div className="flex items-center justify-between mb-3 text-xs font-mono">
                  <span className={`tracking-[0.25em] text-[10px] ${isActive ? 'text-[#BC9B6A] font-bold' : 'text-white/40'}`}>
                    STAGE 0{idx + 1}
                  </span>
                  <span className="flex items-center gap-1.5 text-white/50 text-[11px]">
                    <Clock className="w-3.5 h-3.5 text-[#BC9B6A]" />
                    <span>{cat.timeline}</span>
                  </span>
                </div>

                <h3 className="font-serif text-2xl text-[#F0F0F0] font-medium mb-1 group-hover:text-white transition-colors">
                  {cat.label}
                </h3>
                <p className="text-xs text-white/40 font-sans">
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
                      className={`p-6 rounded-sm border transition-all duration-300 cursor-pointer ${
                        isCurrent
                          ? 'bg-[#141414] border-[#BC9B6A] shadow-xl'
                          : 'bg-[#0D0D0D] border-white/10 hover:border-white/20 hover:bg-[#121212]'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-4 mb-3">
                        <div className="flex items-center gap-3">
                          <div
                            className={`p-2.5 rounded-sm border ${
                              isCurrent
                                ? 'bg-[#BC9B6A]/15 border-[#BC9B6A] text-[#BC9B6A]'
                                : 'bg-white/[0.03] border-white/10 text-white/50'
                            }`}
                          >
                            {getIcon(note.iconName)}
                          </div>
                          <div>
                            <span className="text-[9px] font-mono tracking-[0.25em] text-[#BC9B6A] uppercase block">
                              {note.tag} · {note.concentration}
                            </span>
                            <h4 className="font-serif text-xl sm:text-2xl text-[#F0F0F0] font-medium">
                              {note.name}
                            </h4>
                          </div>
                        </div>

                        <div className="text-right">
                          <span className="text-xs font-mono text-white/50 block">{note.volatility}</span>
                          <span className="text-[10px] font-mono text-white/30">{note.olfactoryFamily}</span>
                        </div>
                      </div>

                      <p className="text-sm text-white/60 font-sans leading-relaxed mb-4">
                        {note.description}
                      </p>

                      <div className="flex items-center justify-between text-xs font-mono text-white/40 pt-3 border-t border-white/5">
                        <span className="italic text-white/50 font-serif text-sm">{note.botanicalName}</span>
                        <span className="flex items-center gap-1.5 text-[#BC9B6A]">
                          <MapPin className="w-3 h-3" />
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
            <div className="p-8 rounded-sm bg-[#0D0D0D] border border-white/10 relative overflow-hidden space-y-6 sticky top-28">
              {/* Subtle map coordinate grid background */}
              <div className="absolute inset-0 bg-[radial-gradient(#BC9B6A_1px,transparent_1px)] [background-size:20px_20px] opacity-10 pointer-events-none" />

              <div className="flex items-center justify-between relative z-10 border-b border-white/10 pb-4">
                <div className="flex items-center gap-2">
                  <Compass className="w-4 h-4 text-[#BC9B6A]" />
                  <span className="font-mono text-xs tracking-widest text-white/70 uppercase">
                    HARVEST ORIGIN RADAR
                  </span>
                </div>
                <span className="px-2.5 py-1 rounded-sm bg-[#BC9B6A]/10 text-[#BC9B6A] border border-[#BC9B6A]/20 font-mono text-[11px]">
                  {selectedNote.coordinates}
                </span>
              </div>

              {/* Graphical radar map preview */}
              <div className="relative h-48 w-full rounded-sm bg-[#070707] border border-white/10 flex items-center justify-center overflow-hidden">
                {/* Radar Concentric Rings */}
                <div className="absolute w-40 h-40 rounded-full border border-[#BC9B6A]/15 animate-ping" style={{ animationDuration: '4s' }} />
                <div className="absolute w-32 h-32 rounded-full border border-[#BC9B6A]/25" />
                <div className="absolute w-20 h-20 rounded-full border border-[#BC9B6A]/40" />
                
                {/* Crosshairs */}
                <div className="absolute inset-x-0 h-px bg-white/10" />
                <div className="absolute inset-y-0 w-px bg-white/10" />

                {/* Central Origin Pin */}
                <motion.div
                  key={selectedNote.id}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="relative z-10 flex flex-col items-center gap-1"
                >
                  <div className="p-3 rounded-full bg-[#BC9B6A] text-[#0A0A0A] shadow-xl shadow-[#BC9B6A]/30">
                    <MapPin className="w-5 h-5 fill-[#0A0A0A]" />
                  </div>
                  <span className="px-3 py-1 rounded-sm bg-[#121212] border border-white/10 text-[11px] font-mono text-white whitespace-nowrap shadow-lg">
                    {selectedNote.region}
                  </span>
                </motion.div>
              </div>

              {/* Detailed note dissection */}
              <div className="space-y-4 relative z-10">
                <div className="space-y-1">
                  <span className="text-[10px] font-mono tracking-[0.2em] text-white/40 uppercase">
                    SELECTED BOTANICAL FRACTION
                  </span>
                  <h4 className="font-serif text-2xl text-[#F0F0F0] font-medium">
                    {selectedNote.name}
                  </h4>
                  <p className="text-xs font-mono text-[#BC9B6A] italic">
                    {selectedNote.botanicalName}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3 p-4 rounded-sm bg-white/[0.02] border border-white/10 text-xs font-mono">
                  <div>
                    <span className="text-white/40 block mb-0.5 text-[10px] uppercase">Extraction Method</span>
                    <span className="text-white/80">Cold Maceration</span>
                  </div>
                  <div>
                    <span className="text-white/40 block mb-0.5 text-[10px] uppercase">Formula Ratio</span>
                    <span className="text-[#BC9B6A] font-bold">{selectedNote.concentration}</span>
                  </div>
                </div>

                <button
                  onClick={onOpenQuiz}
                  id="pyramid-find-match-btn"
                  type="button"
                  className="w-full py-4 px-5 rounded-none bg-[#F0F0F0] hover:bg-[#BC9B6A] text-black hover:text-white font-mono text-xs uppercase font-bold tracking-[0.2em] transition-all duration-300 flex items-center justify-center gap-2 group cursor-pointer shadow-lg active:scale-95"
                >
                  <span>Find Notes That Match Your Skin</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
