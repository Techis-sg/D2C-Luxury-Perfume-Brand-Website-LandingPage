import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { IconX as X, IconSparkles as Sparkles, IconArrowRight as ArrowRight, IconArrowLeft as ArrowLeft, IconCheck as Check, IconCompass as Compass, IconShieldCheck as ShieldCheck, IconDroplet as Droplet, IconClock as Clock, IconRotate as RotateCcw, IconShoppingBag as ShoppingBag } from '@tabler/icons-react';
import confetti from 'canvas-confetti';
import { QUIZ_QUESTIONS, ALL_FRAGRANCES } from '../data/fragranceData';
import { FragranceProfile, QuizResult } from '../types';

interface ScentQuizModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectFragrance?: (fragrance: FragranceProfile) => void;
}

export const ScentQuizModal: React.FC<ScentQuizModalProps> = ({
  isOpen,
  onClose,
  onSelectFragrance,
}) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [isCalculating, setIsCalculating] = useState(false);
  const [result, setResult] = useState<QuizResult | null>(null);
  const [orderAdded, setOrderAdded] = useState(false);

  const totalQuestions = QUIZ_QUESTIONS.length;
  const activeQuestion = QUIZ_QUESTIONS[currentStep];

  const handleSelectOption = (optionId: string, matchedFragranceId: string) => {
    const updatedAnswers = { ...answers, [activeQuestion.id]: matchedFragranceId };
    setAnswers(updatedAnswers);

    if (currentStep < totalQuestions - 1) {
      setTimeout(() => {
        setCurrentStep((prev) => prev + 1);
      }, 250);
    } else {
      // Final question reached - calculate result
      calculateDiagnosis(updatedAnswers);
    }
  };

  const calculateDiagnosis = (finalAnswers: Record<number, string>) => {
    setIsCalculating(true);

    // Tally votes for each fragrance
    const votes: Record<string, number> = {};
    Object.values(finalAnswers).forEach((fragId) => {
      votes[fragId] = (votes[fragId] || 0) + 1;
    });

    let topFragId = ALL_FRAGRANCES[0].id;
    let maxVotes = 0;
    Object.entries(votes).forEach(([id, count]) => {
      if (count > maxVotes) {
        maxVotes = count;
        topFragId = id;
      }
    });

    const matchedProfile = ALL_FRAGRANCES.find((f) => f.id === topFragId) || ALL_FRAGRANCES[0];

    setTimeout(() => {
      setIsCalculating(false);
      const computedResult: QuizResult = {
        fragrance: matchedProfile,
        matchScore: Math.floor(94 + Math.random() * 5),
        scentPersona: matchedProfile.archetype,
        dominantAccord: matchedProfile.primaryAccord,
        recommendedRitual: matchedProfile.ambientVibe,
        suggestedNotes: [...matchedProfile.topNotes, ...matchedProfile.heartNotes.slice(0, 1)],
      };
      setResult(computedResult);

      try {
        confetti({
          particleCount: 70,
          spread: 60,
          origin: { y: 0.6 },
          colors: ['#C9A86A', '#9F7E44', '#E8DCC8', '#2D6A4F'],
        });
      } catch {
        // Safe fallback
      }
    }, 1400);
  };

  const handleReset = () => {
    setAnswers({});
    setCurrentStep(0);
    setResult(null);
    setOrderAdded(false);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/60 backdrop-blur-md"
        id="scent-quiz-modal-backdrop"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-2xl rounded-2xl bg-white border border-[#E8E0D5] shadow-2xl overflow-hidden my-auto"
          id="scent-quiz-modal-card"
        >
          {/* Subtle Ambient Gold Glow inside modal */}
          <div className="absolute top-0 right-0 w-72 h-72 rounded-full bg-[#C9A86A]/10 blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-72 h-72 rounded-full bg-[#C9A86A]/5 blur-3xl pointer-events-none" />

          {/* Header Bar */}
          <div className="flex items-center justify-between px-6 py-5 border-b border-[#E8E0D5] relative z-10 bg-[#FAF8F5]">
            <div className="flex items-center gap-3">
              <span className="w-2.5 h-2.5 rounded-full bg-[#9F7E44] animate-ping" />
              <span className="font-mono text-xs tracking-widest text-[#9F7E44] uppercase font-bold">
                {result ? 'Olfactory Diagnosis Complete' : `Diagnostic Step 0${currentStep + 1} / 0${totalQuestions}`}
              </span>
            </div>

            <button
              onClick={onClose}
              id="close-quiz-btn"
              type="button"
              className="p-2 rounded-full text-[#8C827A] hover:text-[#1C1917] hover:bg-[#FAF4EC] transition-colors cursor-pointer"
              aria-label="Close scent diagnostic"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Progress Bar (Visible during questions) */}
          {!result && !isCalculating && (
            <div className="w-full bg-[#F0EAE1] h-1">
              <motion.div
                className="h-full bg-[#9F7E44]"
                initial={{ width: 0 }}
                animate={{ width: `${((currentStep + 1) / totalQuestions) * 100}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
          )}

          {/* Modal Body */}
          <div className="p-6 sm:p-8 relative z-10 min-h-[460px] flex flex-col justify-between">
            {isCalculating ? (
              <div className="flex flex-col items-center justify-center my-auto py-16 text-center">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 3, ease: 'linear' }}
                  className="w-16 h-16 rounded-full border-2 border-[#E8DCC8] border-t-[#9F7E44] mb-6 flex items-center justify-center"
                >
                  <Sparkles className="w-6 h-6 text-[#9F7E44]" />
                </motion.div>
                <h3 className="font-serif text-2xl text-[#1C1917] font-bold tracking-wide mb-2">
                  Distilling Olfactory Formula...
                </h3>
                <p className="text-[#6B6358] font-mono text-xs tracking-widest uppercase max-w-sm">
                  Analyzing volatility coefficients, natural amber accords & skin resonance.
                </p>
              </div>
            ) : result ? (
              /* RESULT VIEW */
              <div className="space-y-6">
                <div className="text-center space-y-1">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FAF4EC] border border-[#E8DCC8] text-[#9F7E44] text-[10px] font-mono tracking-widest uppercase mb-2 font-bold">
                    <Sparkles className="w-3 h-3 text-[#C9A86A]" />
                    <span>{result.matchScore}% Chemical Affinity Match</span>
                  </div>
                  <h2 className="font-serif text-3xl sm:text-4xl text-[#1C1917] font-bold tracking-wide">
                    {result.fragrance.name}
                  </h2>
                  <p className="text-xs font-mono tracking-widest text-[#9F7E44] uppercase font-bold">
                    {result.fragrance.editionNumber} · {result.fragrance.concentration}
                  </p>
                </div>

                {/* Fragrance Diagnosis Card */}
                <div className="p-5 rounded-xl bg-[#FAF8F5] border border-[#E8E0D5] space-y-4 shadow-xs">
                  <p className="text-sm sm:text-base text-[#4A4238] italic font-serif leading-relaxed">
                    &ldquo;{result.fragrance.description}&rdquo;
                  </p>

                  <div className="grid grid-cols-2 gap-3 pt-3 border-t border-[#F0EAE1] text-xs font-mono">
                    <div>
                      <span className="text-[#8C827A] uppercase block mb-0.5 text-[10px]">Primary Accord</span>
                      <span className="text-[#1C1917] font-bold">{result.dominantAccord}</span>
                    </div>
                    <div>
                      <span className="text-[#8C827A] uppercase block mb-0.5 text-[10px]">Skin Longevity</span>
                      <span className="text-[#9F7E44] font-bold">{result.fragrance.longevityHours}+ Hours Extrait</span>
                    </div>
                  </div>

                  {/* Notes preview */}
                  <div className="pt-2">
                    <span className="text-[#8C827A] font-mono text-[10px] uppercase block mb-1.5 font-bold">
                      Harmonized Notes
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {[...result.fragrance.topNotes, ...result.fragrance.heartNotes, ...result.fragrance.baseNotes].map((note) => (
                        <span
                          key={note}
                          className="px-2.5 py-1 rounded-full bg-white border border-[#E8E0D5] text-[#4A4238] text-xs font-mono font-medium"
                        >
                          {note}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Discovery Set Bundle Promotion */}
                <div className="p-4 rounded-xl bg-[#FAF4EC] border border-[#E8DCC8] flex items-center justify-between gap-4">
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-1.5 text-xs font-mono text-[#9F7E44] font-bold">
                      <Droplet className="w-3.5 h-3.5" />
                      <span>Complimentary Discovery Vials</span>
                    </div>
                    <p className="text-xs text-[#6B6358]">
                      Includes 2ml sample flacon to wear for 7 days before opening the 100ml master box.
                    </p>
                  </div>
                  <div className="text-right whitespace-nowrap">
                    <span className="text-base font-serif font-bold text-[#1C1917] block">{result.fragrance.price}</span>
                    <span className="text-[10px] text-[#8C827A] font-mono">Free Insured Global Shipping</span>
                  </div>
                </div>

                {/* CTAs */}
                <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
                  <button
                    onClick={() => {
                      setOrderAdded(true);
                      if (onSelectFragrance) onSelectFragrance(result.fragrance);
                      try {
                        confetti({ particleCount: 50, spread: 45 });
                      } catch {}
                    }}
                    id="add-matched-scent-btn"
                    type="button"
                    className="w-full sm:flex-1 py-3.5 px-6 rounded-full bg-[#1C1917] hover:bg-[#9F7E44] text-[#FAF8F5] font-bold tracking-widest text-xs uppercase font-mono flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer active:scale-98"
                  >
                    {orderAdded ? (
                      <>
                        <Check className="w-4 h-4 text-[#C9A86A]" />
                        <span>Reserved in Private Vault</span>
                      </>
                    ) : (
                      <>
                        <span>Acquire Matched Flacon ({result.fragrance.price})</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>

                  <button
                    onClick={handleReset}
                    id="retake-quiz-btn"
                    type="button"
                    className="w-full sm:w-auto py-3.5 px-5 rounded-full border border-[#E8E0D5] hover:bg-[#FAF4EC] text-[#6B6358] hover:text-[#1C1917] font-mono text-xs tracking-wider uppercase flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Retake</span>
                  </button>
                </div>
              </div>
            ) : (
              /* QUESTION STEP VIEW */
              <div className="space-y-6">
                <div>
                  <span className="text-xs font-mono tracking-widest text-[#9F7E44] uppercase block mb-1 font-bold">
                    {activeQuestion.category}
                  </span>
                  <h2 className="font-serif text-2xl sm:text-3xl text-[#1C1917] font-bold tracking-wide">
                    {activeQuestion.title}
                  </h2>
                  <p className="text-sm text-[#6B6358] mt-1 font-sans">
                    {activeQuestion.subtitle}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  {activeQuestion.options.map((option) => {
                    const isSelected = answers[activeQuestion.id] === option.matchedFragranceId;
                    return (
                      <button
                        key={option.id}
                        onClick={() => handleSelectOption(option.id, option.matchedFragranceId)}
                        id={`quiz-option-${option.id}`}
                        type="button"
                        className={`text-left p-4 rounded-xl border transition-all duration-300 flex flex-col justify-between group cursor-pointer ${
                          isSelected
                            ? 'bg-[#FAF4EC] border-[#9F7E44] text-[#1C1917] shadow-sm'
                            : 'bg-white border-[#E8E0D5] hover:border-[#C9A86A] hover:bg-[#FAF8F5] text-[#4A4238]'
                        }`}
                      >
                        <div className="space-y-1.5 mb-3">
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] font-mono tracking-wider uppercase text-[#9F7E44] font-bold">
                              {option.moodTag}
                            </span>
                            <span
                              className={`w-4 h-4 rounded-full border flex items-center justify-center text-[10px] transition-colors ${
                                isSelected
                                  ? 'border-[#9F7E44] bg-[#9F7E44] text-white font-bold'
                                  : 'border-[#D4C8B8] group-hover:border-[#9F7E44]'
                              }`}
                            >
                              {isSelected ? '✓' : ''}
                            </span>
                          </div>
                          <h4 className="font-serif text-lg text-[#1C1917] font-bold group-hover:text-[#9F7E44]">
                            {option.label}
                          </h4>
                          <p className="text-xs text-[#6B6358] font-sans leading-relaxed">
                            {option.description}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Back button if past step 1 */}
                <div className="flex items-center justify-between pt-4 border-t border-[#E8E0D5]">
                  {currentStep > 0 ? (
                    <button
                      onClick={() => setCurrentStep((prev) => prev - 1)}
                      id="quiz-back-btn"
                      type="button"
                      className="inline-flex items-center gap-2 text-xs font-mono text-[#8C827A] hover:text-[#1C1917] uppercase tracking-wider transition-colors cursor-pointer"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>Previous Question</span>
                    </button>
                  ) : (
                    <div />
                  )}

                  <div className="flex items-center gap-1.5 text-[11px] font-mono text-[#8C827A]">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#2D6A4F]" />
                    <span>2-Minute Bespoke Diagnostic · No Account Required</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

