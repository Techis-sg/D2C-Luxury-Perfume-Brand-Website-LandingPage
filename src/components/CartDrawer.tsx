import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { IconX as X, IconShoppingBag as ShoppingBag, IconPlus as Plus, IconMinus as Minus, IconTrash as Trash2, IconShieldCheck as ShieldCheck, IconSparkles as Sparkles, IconGift as Gift, IconArrowRight as ArrowRight, IconCircleCheck as CheckCircle2 } from '@tabler/icons-react';
import { CartItem } from '../types';
import confetti from 'canvas-confetti';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onAddSampleSet: () => void;
  onCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onAddSampleSet,
  onCheckout,
}) => {
  const [promoCode, setPromoCode] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState<number | null>(null);
  const [promoError, setPromoError] = useState('');
  const [isGiftWrap, setIsGiftWrap] = useState(true);
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);

  const subtotal = items.reduce((acc, item) => acc + item.priceNum * item.quantity, 0);
  const discountAmount = appliedDiscount ? subtotal * appliedDiscount : 0;
  const freeShippingThreshold = 200;
  const amountToFreeShipping = Math.max(0, freeShippingThreshold - subtotal);
  const shippingPercent = Math.min(100, Math.round((subtotal / freeShippingThreshold) * 100));
  const finalTotal = Math.max(0, subtotal - discountAmount);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (promoCode.trim().toUpperCase() === 'GRASSE15' || promoCode.trim().toUpperCase() === 'WELCOME15') {
      setAppliedDiscount(0.15);
      setPromoError('');
    } else if (promoCode.trim().toUpperCase() === 'SOLAIRE10') {
      setAppliedDiscount(0.10);
      setPromoError('');
    } else {
      setPromoError('Invalid promo code. Try GRASSE15');
    }
  };

  const handleTriggerCheckout = () => {
    setIsCheckingOut(true);
    setTimeout(() => {
      setIsCheckingOut(false);
      setOrderComplete(true);
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#C9A86A', '#E29578', '#FAF8F5']
      });
    }, 1200);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#1A1815]/40 backdrop-blur-sm transition-opacity"
          />

          <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 280 }}
              className="w-screen max-w-md bg-[#FAF8F5] border-l border-[#E8E0D5] shadow-2xl flex flex-col justify-between"
            >
              {/* Top Header */}
              <div className="p-6 border-b border-[#E8E0D5] bg-white">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-[#FAF4EC] flex items-center justify-center text-[#9F7E44] border border-[#E8D9C0]">
                      <ShoppingBag className="w-4 h-4" />
                    </div>
                    <div>
                      <h2 className="font-serif text-2xl font-bold tracking-tight text-[#1C1917]">Your Fragrance Wardrobe</h2>
                      <p className="text-xs text-[#8C827A]">
                        {items.reduce((sum, i) => sum + i.quantity, 0)} {items.length === 1 ? 'item' : 'items'} in your Maison bag
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={onClose}
                    className="p-2 rounded-full text-[#8C827A] hover:text-[#1C1917] hover:bg-[#F3ECE2] transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Free Shipping Progress Meter */}
                <div className="mt-4 pt-3 border-t border-[#F0EAE1]">
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <span className="font-medium text-[#4A4238]">
                      {amountToFreeShipping > 0
                        ? `Add $${amountToFreeShipping.toFixed(0)} for Complimentary Global Express`
                        : '🎉 You have unlocked Free Insured Express Delivery!'}
                    </span>
                    <span className="font-mono text-[#9F7E44] font-semibold">{shippingPercent}%</span>
                  </div>
                  <div className="w-full bg-[#EAE1D4] h-1.5 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-[#C9A86A] to-[#B8873E] rounded-full transition-all duration-500"
                      style={{ width: `${shippingPercent}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Middle Cart Items List */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {orderComplete ? (
                  <div className="text-center py-12 px-4 space-y-4">
                    <div className="w-16 h-16 bg-[#EBF5ED] text-[#2D6A4F] rounded-full flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <h3 className="font-serif text-2xl font-bold text-[#1C1917]">Merci Beaucoup!</h3>
                    <p className="text-sm text-[#6B6358] leading-relaxed">
                      Your artisanal formulation order has been allocated to our Grasse Master Lab. A confirmation email with batch tracking is en route.
                    </p>
                    <button
                      onClick={() => {
                        setOrderComplete(false);
                        onClose();
                      }}
                      className="mt-4 px-6 py-2.5 bg-[#1C1917] text-[#FAF8F5] rounded-full text-xs font-semibold uppercase tracking-wider"
                    >
                      Return to Maison
                    </button>
                  </div>
                ) : items.length === 0 ? (
                  <div className="text-center py-16 px-4 space-y-4">
                    <div className="w-16 h-16 bg-[#F3ECE2] text-[#9F7E44] rounded-full flex items-center justify-center mx-auto">
                      <ShoppingBag className="w-7 h-7 stroke-1" />
                    </div>
                    <h3 className="font-serif text-xl font-semibold text-[#1C1917]">Your bag is currently empty</h3>
                    <p className="text-sm text-[#7A7268] max-w-xs mx-auto">
                      Discover our handcrafted Grasse Extraits or begin with the complimentary discovery sampler.
                    </p>
                    <button
                      onClick={onClose}
                      className="mt-2 inline-flex items-center gap-2 px-6 py-2.5 bg-[#C9A86A] text-[#1C1917] font-semibold text-xs uppercase tracking-widest rounded-full shadow-sm hover:bg-[#BE9B5B] transition-colors"
                    >
                      Explore Scents
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ) : (
                  <>
                    {items.map((item) => (
                      <div
                        key={item.id}
                        className="p-4 bg-white rounded-xl border border-[#E8E0D5] shadow-xs flex gap-4 relative group"
                      >
                        {/* Bottle Preview Color Swatch */}
                        <div
                          className="w-16 h-20 rounded-lg flex items-center justify-center flex-shrink-0 relative overflow-hidden border border-[#E8E0D5]"
                          style={{
                            background: `linear-gradient(135deg, #FAF8F5 0%, ${item.bottleColor}30 100%)`,
                          }}
                        >
                          <div
                            className="w-6 h-12 rounded-xs border border-white/60 shadow-xs"
                            style={{ backgroundColor: item.bottleColor }}
                          />
                          {item.engraving && (
                            <span className="absolute bottom-1 bg-[#C9A86A] text-white text-[8px] font-mono font-bold px-1 rounded-xs">
                              {item.engraving}
                            </span>
                          )}
                        </div>

                        {/* Details */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between">
                            <h4 className="font-serif font-bold text-base text-[#1C1917] truncate">{item.name}</h4>
                            <span className="font-mono text-sm font-semibold text-[#1C1917]">
                              ${(item.priceNum * item.quantity).toFixed(0)}
                            </span>
                          </div>
                          <p className="text-xs text-[#7A7268] truncate">{item.subtitle}</p>

                          <div className="flex items-center gap-2 mt-1.5 flex-wrap">
                            <span className="inline-block text-[10px] font-mono px-2 py-0.5 bg-[#FAF4EC] text-[#9F7E44] border border-[#E8DCC8] rounded-xs">
                              {item.size}
                            </span>
                            {item.engraving && (
                              <span className="inline-block text-[10px] font-mono px-2 py-0.5 bg-[#FDF0EB] text-[#C05638] border border-[#F5D5C8] rounded-xs">
                                Engraved: &ldquo;{item.engraving}&rdquo;
                              </span>
                            )}
                          </div>

                          {/* Quantity Controls */}
                          <div className="flex items-center justify-between mt-3 pt-2 border-t border-[#F5EFE6]">
                            <div className="flex items-center border border-[#E8E0D5] rounded-full bg-[#FAF8F5] p-0.5">
                              <button
                                onClick={() => onUpdateQuantity(item.id, -1)}
                                className="w-6 h-6 rounded-full flex items-center justify-center text-[#6B6358] hover:bg-white hover:text-[#1C1917] transition-colors"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="font-mono text-xs font-semibold px-3 text-[#1C1917]">{item.quantity}</span>
                              <button
                                onClick={() => onUpdateQuantity(item.id, 1)}
                                className="w-6 h-6 rounded-full flex items-center justify-center text-[#6B6358] hover:bg-white hover:text-[#1C1917] transition-colors"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>

                            <button
                              onClick={() => onRemoveItem(item.id)}
                              className="text-xs text-[#A89F95] hover:text-[#B91C1C] flex items-center gap-1 transition-colors"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              Remove
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}

                    {/* Free Discovery Trio Booster Upsell */}
                    <div className="p-3.5 bg-gradient-to-r from-[#FAF4EC] to-[#F7EFE4] rounded-xl border border-[#E8DCC8] flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-full bg-[#C9A86A]/20 flex items-center justify-center text-[#9F7E44]">
                          <Sparkles className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-[#1C1917]">Discovery Trio (4x2ml)</p>
                          <p className="text-[11px] text-[#7A7268]">Try all 4 scents at home · $38 voucher back</p>
                        </div>
                      </div>
                      <button
                        onClick={onAddSampleSet}
                        className="px-3 py-1.5 bg-white text-[#9F7E44] border border-[#C9A86A] text-xs font-semibold rounded-full hover:bg-[#C9A86A] hover:text-white transition-colors flex-shrink-0"
                      >
                        + Add $38
                      </button>
                    </div>

                    {/* Complimentary Gift Wrapping Checkbox */}
                    <div className="p-3 bg-white rounded-lg border border-[#E8E0D5] flex items-center justify-between">
                      <label className="flex items-center gap-2.5 cursor-pointer text-xs text-[#3E3830]">
                        <input
                          type="checkbox"
                          checked={isGiftWrap}
                          onChange={(e) => setIsGiftWrap(e.target.checked)}
                          className="accent-[#C9A86A] w-4 h-4 rounded-xs"
                        />
                        <div className="flex items-center gap-1.5">
                          <Gift className="w-3.5 h-3.5 text-[#9F7E44]" />
                          <span>Maison Wax Seal Gift Presentation</span>
                        </div>
                      </label>
                      <span className="text-[11px] font-mono text-[#2D6A4F] font-semibold">FREE</span>
                    </div>

                    {/* Promo Code Input */}
                    <form onSubmit={handleApplyPromo} className="space-y-1">
                      <div className="flex gap-2">
                        <input
                          type="text"
                          placeholder="Promo code (e.g. GRASSE15)"
                          value={promoCode}
                          onChange={(e) => setPromoCode(e.target.value)}
                          className="flex-1 px-3 py-2 text-xs bg-white border border-[#E8E0D5] rounded-lg focus:outline-none focus:border-[#C9A86A] uppercase font-mono"
                        />
                        <button
                          type="submit"
                          className="px-3.5 py-2 bg-[#F3ECE2] text-[#4A4238] text-xs font-semibold rounded-lg hover:bg-[#EAE1D4] transition-colors"
                        >
                          Apply
                        </button>
                      </div>
                      {appliedDiscount && (
                        <p className="text-[11px] text-[#2D6A4F] font-medium">✓ 15% VIP Maison discount applied</p>
                      )}
                      {promoError && (
                        <p className="text-[11px] text-[#B91C1C]">{promoError}</p>
                      )}
                    </form>
                  </>
                )}
              </div>

              {/* Bottom Checkout Action Area */}
              {items.length > 0 && !orderComplete && (
                <div className="p-6 border-t border-[#E8E0D5] bg-white space-y-4">
                  {/* Calculation Breakdown */}
                  <div className="space-y-1.5 text-xs text-[#6B6358]">
                    <div className="flex justify-between">
                      <span>Subtotal</span>
                      <span className="font-mono text-[#1C1917] font-medium">${subtotal.toFixed(0)}</span>
                    </div>
                    {appliedDiscount && (
                      <div className="flex justify-between text-[#2D6A4F]">
                        <span>VIP Discount ({(appliedDiscount * 100).toFixed(0)}%)</span>
                        <span className="font-mono">-${discountAmount.toFixed(0)}</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span>Insured Courier Shipping</span>
                      <span className="font-mono font-medium text-[#2D6A4F]">
                        {amountToFreeShipping === 0 ? 'FREE' : '$15'}
                      </span>
                    </div>
                    <div className="flex justify-between pt-2 border-t border-[#F0EAE1] text-base font-serif font-bold text-[#1C1917]">
                      <span>Estimated Total</span>
                      <span className="font-mono text-lg text-[#1C1917]">
                        ${(finalTotal + (amountToFreeShipping === 0 ? 0 : 15)).toFixed(0)} USD
                      </span>
                    </div>
                  </div>

                  {/* Primary Checkout Button */}
                  <button
                    onClick={handleTriggerCheckout}
                    disabled={isCheckingOut}
                    className="w-full py-4 bg-gradient-to-r from-[#C9A86A] via-[#E2C58F] to-[#C9A86A] text-[#1C1917] font-bold text-sm uppercase tracking-widest rounded-xl shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 hover:opacity-95 active:scale-[0.99] disabled:opacity-50"
                  >
                    {isCheckingOut ? (
                      <span className="inline-flex items-center gap-2 font-sans font-semibold">
                        <span className="w-4 h-4 border-2 border-[#1C1917] border-t-transparent rounded-full animate-spin" />
                        Securing Harvest Allocation...
                      </span>
                    ) : (
                      <>
                        <span>Proceed to Checkout</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>

                  {/* Trust Guarantees */}
                  <div className="flex items-center justify-center gap-4 text-[11px] text-[#8C827A] pt-1">
                    <span className="flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#9F7E44]" />
                      30-Day Scent Match
                    </span>
                    <span>·</span>
                    <span>Free 2ml Trial Included</span>
                    <span>·</span>
                    <span>Direct from Grasse</span>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
};
