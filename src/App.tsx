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
import { CartDrawer } from './components/CartDrawer';
import { MASTER_FRAGRANCE, FRAGRANCE_PROFILES } from './data/fragranceData';
import { FragranceProfile, CartItem } from './types';

export default function App() {
  const [isQuizOpen, setIsQuizOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedFragrance, setSelectedFragrance] = useState<FragranceProfile>(MASTER_FRAGRANCE);
  const [cartItems, setCartItems] = useState<CartItem[]>([
    {
      id: 'cart-init-1',
      fragranceId: MASTER_FRAGRANCE.id,
      name: MASTER_FRAGRANCE.name,
      subtitle: MASTER_FRAGRANCE.subtitle,
      size: '100ml',
      priceNum: 265,
      quantity: 1,
      bottleColor: MASTER_FRAGRANCE.bottleColor,
      engraving: 'ORPHÉE · MMXXVI',
    },
  ]);

  const handleOpenQuiz = () => {
    setIsQuizOpen(true);
  };

  const handleCloseQuiz = () => {
    setIsQuizOpen(false);
  };

  const handleOpenCart = () => {
    setIsCartOpen(true);
  };

  const handleCloseCart = () => {
    setIsCartOpen(false);
  };

  const handleSelectFragrance = (fragrance: FragranceProfile) => {
    setSelectedFragrance(fragrance);
  };

  const handleAddToCart = (fragrance: FragranceProfile, size: string = '100ml', engraving?: string) => {
    const sizeObj = fragrance.sizes.find((s) => s.size === size) || fragrance.sizes[1];
    const priceNum = sizeObj ? sizeObj.priceNum : 265;

    const newItemId = `${fragrance.id}-${size}-${engraving || 'none'}`;

    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === newItemId);
      if (existing) {
        return prev.map((item) =>
          item.id === newItemId ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [
        ...prev,
        {
          id: newItemId,
          fragranceId: fragrance.id,
          name: fragrance.name,
          subtitle: fragrance.subtitle,
          size,
          priceNum,
          quantity: 1,
          bottleColor: fragrance.bottleColor,
          engraving,
        },
      ];
    });

    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (id: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) => {
          if (item.id === id) {
            const nextQty = item.quantity + delta;
            return nextQty > 0 ? { ...item, quantity: nextQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const handleRemoveItem = (id: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleAddSampleSet = () => {
    const sampleItemId = 'discovery-sample-trio';
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === sampleItemId);
      if (existing) {
        return prev.map((item) =>
          item.id === sampleItemId ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [
        ...prev,
        {
          id: sampleItemId,
          fragranceId: 'sample-trio',
          name: 'The 3-Flacon Discovery Trio',
          subtitle: '3 × 2ml Pure Extrait Vials + $45 Voucher',
          size: '3 × 2ml',
          priceNum: 38,
          quantity: 1,
          bottleColor: '#C9A86A',
        },
      ];
    });
  };

  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1C1917] font-sans antialiased selection:bg-[#C9A86A]/30 selection:text-[#1C1917] relative overflow-x-hidden">
      {/* Subtle Warm Luxury Linen & Stipple Dots */}
      <div
        className="fixed inset-0 opacity-25 pointer-events-none z-0"
        style={{
          backgroundImage: 'radial-gradient(#9F7E44 0.75px, transparent 0.75px)',
          backgroundSize: '32px 32px',
        }}
      />
      {/* Ambient Sunlit Warmth Gradient */}
      <div className="fixed inset-0 bg-gradient-to-b from-[#FAF8F5] via-transparent to-[#F5EFEB]/50 pointer-events-none z-0" />

      {/* Top Floating Navbar with Cart Trigger & Soundscape */}
      <Navbar
        cartCount={totalCartCount}
        onOpenCart={handleOpenCart}
        onOpenQuiz={handleOpenQuiz}
      />

      {/* 1. Cinematic Hero Section with Warm Scent Swatches & Instant Acquisition */}
      <HeroSection
        onOpenQuiz={handleOpenQuiz}
        onAddToCart={handleAddToCart}
        onSelectFragrance={handleSelectFragrance}
        currentFragrance={selectedFragrance}
      />

      {/* 2. Social Proof Bar (Press Accolades & Verifiable Metrics) */}
      <SocialProofBar />

      {/* 3. Scent-Notes Pyramid Interactive Section */}
      <NotesPyramidScroll
        onOpenQuiz={handleOpenQuiz}
      />

      {/* 4. 3D WebGL Flacon Showcase with Custom Engraving & Spray Simulator */}
      <ProductShowcaseSection
        onOpenQuiz={handleOpenQuiz}
        onAddToCart={handleAddToCart}
        currentFragrance={selectedFragrance}
        onSelectFragrance={handleSelectFragrance}
      />

      {/* 5. Founder Story Section with Split-Screen Grasse Floral Harvesting */}
      <FounderStorySection onOpenQuiz={handleOpenQuiz} />

      {/* 6. Subscription Bento Grid with Interactive 3D Card Hover Glare */}
      <SubscriptionBentoGrid onOpenQuiz={handleOpenQuiz} />

      {/* 7. Verified Marquee Reviews Ticker */}
      <MarqueeReviews />

      {/* 8. Full-Screen Grand Finale CTA with Continuous Spinning 3D Flacon */}
      <FinalCTASection onOpenQuiz={handleOpenQuiz} />

      {/* Sticky Floating Quiz Pill Trigger (Emerges on scroll) */}
      <StickyQuizBar onOpenQuiz={handleOpenQuiz} />

      {/* Interactive 4-Step Scent Diagnostic Modal */}
      <ScentQuizModal
        isOpen={isQuizOpen}
        onClose={handleCloseQuiz}
        onSelectFragrance={(frag) => {
          handleSelectFragrance(frag);
          handleAddToCart(frag, '100ml');
        }}
      />

      {/* Full-Featured Shopping Cart & Rapid Checkout Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={handleCloseCart}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onAddSampleSet={handleAddSampleSet}
        onCheckout={() => {}}
      />
    </div>
  );
}

