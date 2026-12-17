import React, { useState, useEffect } from 'react';
import { IconSparkles as Sparkles, IconMenu2 as Menu, IconX as X, IconCompass as Compass, IconDroplets as Droplets, IconBook as BookOpen, IconLayersIntersect as Layers, IconStar as Star, IconShoppingBag as ShoppingBag } from '@tabler/icons-react';
import { AudioAtmosphere } from './AudioAtmosphere';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  onOpenQuiz: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ cartCount, onOpenCart, onOpenQuiz }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [grasseTime, setGrasseTime] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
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
          ? 'py-3.5 bg-[#FAF8F5]/90 backdrop-blur-xl border-b border-[#E8E0D5] shadow-xs'
          : 'py-5 bg-gradient-to-b from-[#FAF8F5] via-[#FAF8F5]/80 to-transparent'
      }`}
      id="main-navigation-header"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Lockup */}
        <a
          href="#"
          className="group flex flex-col items-start focus:outline-none"
          aria-label="MAISON D'ORPHÉE Home"
        >
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#C9A86A]" />
            <span className="font-serif text-2xl sm:text-3xl tracking-tight font-bold text-[#1C1917] group-hover:text-[#9F7E44] transition-colors">
              MAISON D’ORPHÉE
            </span>
          </div>
          <span className="text-[9px] font-mono tracking-[0.35em] text-[#8C827A] uppercase pl-4">
            HAUTE PARFUMERIE · GRASSE 1892
          </span>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-8 text-[11px] uppercase tracking-[0.25em] font-semibold text-[#4A4238]">
          <button
            onClick={() => scrollToSection('scent-pyramid-section')}
            className="hover:text-[#9F7E44] transition-all cursor-pointer py-1"
          >
            The Extraits
          </button>
          <button
            onClick={() => scrollToSection('product-showcase-section')}
            className="hover:text-[#9F7E44] transition-all cursor-pointer py-1"
          >
            3D Atelier
          </button>
          <button
            onClick={() => scrollToSection('founder-story-section')}
            className="hover:text-[#9F7E44] transition-all cursor-pointer py-1"
          >
            Grasse Terroir
          </button>
          <button
            onClick={() => scrollToSection('subscription-bento-section')}
            className="text-[#9F7E44] hover:text-[#7D5F2E] transition-colors cursor-pointer py-1 font-bold"
          >
            Discovery Box
          </button>
          <button
            onClick={() => scrollToSection('marquee-reviews-section')}
            className="hover:text-[#9F7E44] transition-all cursor-pointer py-1"
          >
            Critiques
          </button>
        </nav>

        {/* Right Action Cluster */}
        <div className="flex items-center gap-2.5 sm:gap-3.5">
          {/* Scent-Lab Live Telemetry Indicator */}
          <div className="hidden xl:flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#E8E0D5] text-[9px] uppercase tracking-wider text-[#6B6358] shadow-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-[#2D6A4F] animate-ping" />
            <span className="font-mono">GRASSE LAB · {grasseTime || '14:28'}</span>
          </div>

          {/* Soundscape Synthesizer Toggle */}
          <AudioAtmosphere />

          {/* Cart Bag Icon with Live Counter Badge */}
          <button
            onClick={onOpenCart}
            id="nav-cart-btn"
            className="relative p-2.5 rounded-full bg-white hover:bg-[#FAF4EC] border border-[#E8E0D5] text-[#1C1917] hover:text-[#9F7E44] transition-all shadow-xs active:scale-95 cursor-pointer flex items-center justify-center"
            aria-label="View Shopping Bag"
          >
            <ShoppingBag className="w-4 h-4" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#C9A86A] text-[#1C1917] text-[10px] font-mono font-bold rounded-full flex items-center justify-center border-2 border-white shadow-xs animate-scale">
                {cartCount}
              </span>
            )}
          </button>

          {/* Primary CTA button leading to Scent Quiz */}
          <button
            onClick={onOpenQuiz}
            id="nav-find-scent-btn"
            type="button"
            className="relative group overflow-hidden px-4.5 py-2.5 rounded-full bg-[#1C1917] text-[#FAF8F5] hover:bg-[#9F7E44] font-semibold text-[11px] tracking-wider uppercase transition-all duration-300 shadow-sm flex items-center gap-2 active:scale-95 cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#E5C78B] group-hover:rotate-12 transition-transform" />
            <span>Scent Consultation</span>
          </button>

          {/* Mobile Hamburger Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-md text-[#4A4238] hover:text-[#1C1917] hover:bg-black/5 transition-colors"
            aria-label="Toggle mobile menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden px-6 py-6 mt-3 bg-[#FAF8F5] border-b border-[#E8E0D5] space-y-4 shadow-xl">
          <nav className="flex flex-col gap-3 text-xs uppercase tracking-wider font-semibold text-[#4A4238]">
            <button
              onClick={() => scrollToSection('scent-pyramid-section')}
              className="text-left py-2 border-b border-[#E8E0D5] hover:text-[#9F7E44] flex items-center justify-between"
            >
              <span>The Extraits Collection</span>
              <Layers className="w-4 h-4 text-[#8C827A]" />
            </button>
            <button
              onClick={() => scrollToSection('product-showcase-section')}
              className="text-left py-2 border-b border-[#E8E0D5] hover:text-[#9F7E44] flex items-center justify-between"
            >
              <span>3D Atelier Flacon</span>
              <Compass className="w-4 h-4 text-[#8C827A]" />
            </button>
            <button
              onClick={() => scrollToSection('founder-story-section')}
              className="text-left py-2 border-b border-[#E8E0D5] hover:text-[#9F7E44] flex items-center justify-between"
            >
              <span>Grasse Terroir & Heritage</span>
              <BookOpen className="w-4 h-4 text-[#8C827A]" />
            </button>
            <button
              onClick={() => scrollToSection('subscription-bento-section')}
              className="text-left py-2 border-b border-[#E8E0D5] text-[#9F7E44] flex items-center justify-between"
            >
              <span>Discovery Box & Monogram</span>
              <Droplets className="w-4 h-4 text-[#9F7E44]" />
            </button>
            <button
              onClick={() => scrollToSection('marquee-reviews-section')}
              className="text-left py-2 border-b border-[#E8E0D5] hover:text-[#9F7E44] flex items-center justify-between"
            >
              <span>Press & Connoisseur Reviews</span>
              <Star className="w-4 h-4 text-[#8C827A]" />
            </button>
          </nav>

          <div className="pt-2 flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenCart();
              }}
              className="w-full py-3 rounded-full bg-white border border-[#E8E0D5] text-[#1C1917] text-xs uppercase tracking-wider font-bold flex items-center justify-center gap-2"
            >
              <ShoppingBag className="w-4 h-4 text-[#9F7E44]" />
              <span>View Fragrance Bag ({cartCount})</span>
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenQuiz();
              }}
              className="w-full py-3.5 rounded-full bg-[#C9A86A] text-[#1C1917] text-xs uppercase tracking-wider font-bold flex items-center justify-center gap-2 shadow-sm"
            >
              <Sparkles className="w-4 h-4" />
              <span>Take the Scent Consultation</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

