import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { SocialProofBar } from './components/SocialProofBar';
import { NotesPyramidScroll } from './components/NotesPyramidScroll';
import { ProductShowcaseSection } from './components/ProductShowcaseSection';
import { FounderStorySection } from './components/FounderStorySection';
import { SubscriptionBentoGrid } from './components/SubscriptionBentoGrid';
import { MarqueeReviews } from './components/MarqueeReviews';
import { FinalCTASection } from './components/FinalCTASection';
import { StickyQuizBar } from './components/StickyQuizBar';
import { ScentQuizModal } from './components/ScentQuizModal';
import { MASTER_FRAGRANCE } from './data/fragranceData';
import { FragranceProfile } from './types';

export default function App() {
  const [isQuizOpen, setIsQuizOpen] = useState(false);
  const [selectedFragrance, setSelectedFragrance] = useState<FragranceProfile>(MASTER_FRAGRANCE);

  const handleOpenQuiz = () => {
    setIsQuizOpen(true);
  };

  const handleCloseQuiz = () => {
    setIsQuizOpen(false);
  };

  const handleSelectFragrance = (fragrance: FragranceProfile) => {
    setSelectedFragrance(fragrance);
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#F0F0F0] font-sans antialiased selection:bg-[#BC9B6A]/30 selection:text-[#F0F0F0] relative overflow-x-hidden">
      {/* Elegant Dark Subtle Radial Dot Matrix Grid */}
      <div
        className="fixed inset-0 opacity-15 pointer-events-none z-0"
        style={{
          backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />
      {/* Atmospheric Diagonal Vignette */}
      <div className="fixed inset-0 bg-gradient-to-tr from-[#0A0A0A] via-transparent to-[#161616] pointer-events-none z-0" />

      {/* Top Floating Navbar with Soundscape Synthesizer */}
      <Navbar onOpenQuiz={handleOpenQuiz} />

      {/* 1. Cinematic Hero Section */}
      <HeroSection onOpenQuiz={handleOpenQuiz} />

      {/* 2. Social Proof Strip (Press Quotes & Numbers) */}
      <SocialProofBar />

      {/* 3. Scent-Notes Pyramid Section */}
      <NotesPyramidScroll onOpenQuiz={handleOpenQuiz} />

      {/* 4. 3D WebGL Flacon Showcase with Scroll-Driven Angle Callouts */}
      <ProductShowcaseSection onOpenQuiz={handleOpenQuiz} />

      {/* 5. Founder Story Section with Split-Screen Parallax B&W to Color Reveal */}
      <FounderStorySection onOpenQuiz={handleOpenQuiz} />

      {/* 6. Subscription Box Teaser (Aceternity-style 3D Tilt Bento Grid) */}
      <SubscriptionBentoGrid onOpenQuiz={handleOpenQuiz} />

      {/* 7. Reviews Marquee Ticker */}
      <MarqueeReviews />

      {/* 8. Full-Screen Dark Finale CTA with Continuous Spinning 3D Bottle */}
      <FinalCTASection onOpenQuiz={handleOpenQuiz} />

      {/* Sticky Floating Quiz Pill Trigger (Emerges on scroll) */}
      <StickyQuizBar onOpenQuiz={handleOpenQuiz} />

      {/* Interactive 4-Step Scent Diagnostic Modal */}
      <ScentQuizModal
        isOpen={isQuizOpen}
        onClose={handleCloseQuiz}
        onSelectFragrance={handleSelectFragrance}
      />
    </div>
  );
}
