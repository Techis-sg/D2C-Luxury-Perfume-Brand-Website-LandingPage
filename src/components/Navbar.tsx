import React, { useState, useEffect } from 'react';
import { Sparkles, Menu, X, Compass, Droplets, BookOpen, Layers, Star } from 'lucide-react';
import { AudioAtmosphere } from './AudioAtmosphere';

interface NavbarProps {
  onOpenQuiz: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenQuiz }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [grasseTime, setGrasseTime] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });

    // Update Grasse local time (UTC+1/UTC+2 Paris time)
    const updateTime = () => {
      const now = new Date();
      const options: Intl.DateTimeFormatOptions = {
        timeZone: 'Europe/Paris',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      };
      setGrasseTime(new Intl.DateTimeFormat('en-GB', options).format(now));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearInterval(interval);
    };
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        scrolled
          ? 'py-3.5 bg-[#0A0A0A]/90 backdrop-blur-xl border-b border-white/10 shadow-2xl'
          : 'py-6 bg-gradient-to-b from-[#0A0A0A]/95 via-[#0A0A0A]/50 to-transparent'
      }`}
      id="main-navigation-header"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Lockup */}
        <a
          href="#"
          className="group flex flex-col items-start focus:outline-none"
          aria-label="AURA NOIR Home"
        >
          <div className="flex items-center gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#BC9B6A]" />
            <span className="font-serif text-2xl sm:text-3xl tracking-tight italic font-normal text-[#F0F0F0] group-hover:text-[#BC9B6A] transition-colors">
              AURA NOIR
            </span>
          </div>
          <span className="text-[9px] font-mono tracking-[0.35em] text-white/40 uppercase pl-4">
            HAUTE PARFUMERIE · GRASSE
          </span>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-9 text-[10px] uppercase tracking-[0.3em] font-medium text-white/60">
          <button
            onClick={() => scrollToSection('scent-pyramid-section')}
            className="hover:text-white hover:opacity-100 transition-all cursor-pointer py-1"
          >
            The Collection
          </button>
          <button
            onClick={() => scrollToSection('product-showcase-section')}
            className="hover:text-white hover:opacity-100 transition-all cursor-pointer py-1"
          >
            3D Flacon
          </button>
          <button
            onClick={() => scrollToSection('founder-story-section')}
            className="hover:text-white hover:opacity-100 transition-all cursor-pointer py-1"
          >
            Manifesto
          </button>
          <button
            onClick={() => scrollToSection('subscription-bento-section')}
            className="text-[#BC9B6A] hover:text-[#D4B88E] transition-colors cursor-pointer py-1"
          >
            Bespoke Edition
          </button>
          <button
            onClick={() => scrollToSection('marquee-reviews-section')}
            className="hover:text-white hover:opacity-100 transition-all cursor-pointer py-1"
          >
            Reviews
          </button>
        </nav>

        {/* Right Action Cluster */}
        <div className="flex items-center gap-3 sm:gap-4">
          {/* Scent-Lab Live Telemetry Indicator */}
          <div className="hidden xl:flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/[0.03] border border-white/10 text-[9px] uppercase tracking-widest text-white/50">
            <span className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_#22c55e]" />
            <span>SCENT-LAB LIVE · GRASSE {grasseTime || '03:14'}</span>
          </div>

          {/* Soundscape Synthesizer Toggle */}
          <AudioAtmosphere />

          {/* Primary CTA button leading to Scent Quiz */}
          <button
            onClick={onOpenQuiz}
            id="nav-find-scent-btn"
            type="button"
            className="relative group overflow-hidden px-5 py-2.5 rounded-sm bg-[#F0F0F0] text-black hover:bg-[#BC9B6A] hover:text-white font-mono text-[10px] font-bold tracking-[0.2em] uppercase transition-all duration-300 shadow-lg flex items-center gap-2 active:scale-95 cursor-pointer"
          >
            <Sparkles className="w-3 h-3 group-hover:rotate-12 transition-transform" />
            <span>Find Your Scent</span>
          </button>

          {/* Mobile Hamburger Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-md text-white/60 hover:text-white hover:bg-white/5 transition-colors"
            aria-label="Toggle mobile menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden px-6 py-6 mt-3 bg-[#0D0D0D]/98 backdrop-blur-2xl border-b border-white/10 space-y-4 animate-in slide-in-from-top-4 duration-300">
          <nav className="flex flex-col gap-4 text-xs font-mono uppercase tracking-[0.25em] text-white/70">
            <button
              onClick={() => scrollToSection('scent-pyramid-section')}
              className="text-left py-2 border-b border-white/5 hover:text-[#BC9B6A] flex items-center justify-between"
            >
              <span>The Collection</span>
              <Layers className="w-4 h-4 text-white/40" />
            </button>
            <button
              onClick={() => scrollToSection('product-showcase-section')}
              className="text-left py-2 border-b border-white/5 hover:text-[#BC9B6A] flex items-center justify-between"
            >
              <span>3D Flacon</span>
              <Compass className="w-4 h-4 text-white/40" />
            </button>
            <button
              onClick={() => scrollToSection('founder-story-section')}
              className="text-left py-2 border-b border-white/5 hover:text-[#BC9B6A] flex items-center justify-between"
            >
              <span>Manifesto</span>
              <BookOpen className="w-4 h-4 text-white/40" />
            </button>
            <button
              onClick={() => scrollToSection('subscription-bento-section')}
              className="text-left py-2 border-b border-white/5 text-[#BC9B6A] flex items-center justify-between"
            >
              <span>Bespoke Edition</span>
              <Droplets className="w-4 h-4 text-[#BC9B6A]" />
            </button>
            <button
              onClick={() => scrollToSection('marquee-reviews-section')}
              className="text-left py-2 border-b border-white/5 hover:text-[#BC9B6A] flex items-center justify-between"
            >
              <span>Reviews</span>
              <Star className="w-4 h-4 text-white/40" />
            </button>
          </nav>

          <button
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenQuiz();
            }}
            className="w-full py-3.5 rounded-sm bg-[#BC9B6A] text-black font-mono text-[11px] uppercase tracking-[0.2em] font-bold flex items-center justify-center gap-2 hover:bg-[#F0F0F0] transition-colors"
          >
            <Sparkles className="w-4 h-4" />
            <span>Take the Scent Quiz</span>
          </button>
        </div>
      )}
    </header>
  );
};
