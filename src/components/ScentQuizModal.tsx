import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Sparkles, ArrowRight, ArrowLeft, Check, Compass, ShieldCheck, Droplet, Clock, RotateCcw } from 'lucide-react';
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
          colors: ['#c59a58', '#e5c388', '#faebd7', '#3f3f46'],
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
        className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/85 backdrop-blur-xl"
        id="scent-quiz-modal-backdrop"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-2xl rounded-sm bg-[#0D0D0D] border border-white/10 shadow-2xl overflow-hidden my-auto"
          id="scent-quiz-modal-card"
        >
          {/* Subtle Ambient Gold Glow inside modal */}
          <div className="absolute top-0 right-0 w-72 h-72 rounded-full bg-[#BC9B6A]/10 blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-72 h-72 rounded-full bg-[#BC9B6A]/5 blur-3xl pointer-events-none" />

          {/* Header Bar */}
          <div className="flex items-center justify-between px-6 py-5 border-b border-white/10 relative z-10">
            <div className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-[#BC9B6A] animate-ping" />
              <span className="font-mono text-xs tracking-widest text-[#BC9B6A] uppercase">
                {result ? 'Olfactory Diagnosis Complete' : `Diagnostic Step 0${currentStep + 1} / 0${totalQuestions}`}
              </span>
            </div>

            <button
              onClick={onClose}
              id="close-quiz-btn"
              type="button"
              className="p-2 rounded-none text-white/50 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              aria-label="Close scent diagnostic"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Progress Bar (Visible during questions) */}
          {!result && !isCalculating && (
            <div className="w-full bg-white/5 h-1">
              <motion.div
                className="h-full bg-[#BC9B6A]"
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
                  className="w-16 h-16 rounded-full border-2 border-[#BC9B6A]/30 border-t-[#BC9B6A] mb-6 flex items-center justify-center"
                >
                  <Sparkles className="w-6 h-6 text-[#BC9B6A]" />
                </motion.div>
                <h3 className="font-serif text-2xl text-[#F0F0F0] tracking-wide mb-2">
                  Distilling Olfactory Formula...
                </h3>
                <p className="text-white/40 font-mono text-xs tracking-widest uppercase max-w-sm">
                  Analyzing volatility coefficients, natural amber accords & skin resonance.
                </p>
              </div>
            ) : result ? (
              /* RESULT VIEW */
              <div className="space-y-6">
                <div className="text-center space-y-1">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-[#BC9B6A]/10 border border-[#BC9B6A]/30 text-[#BC9B6A] text-[10px] font-mono tracking-widest uppercase mb-2">
                    <Sparkles className="w-3 h-3" />
                    <span>{result.matchScore}% Chemical Affinity Match</span>
                  </div>
                  <h2 className="font-serif text-3xl sm:text-4xl text-[#F0F0F0] tracking-wide">
                    {result.fragrance.name}
                  </h2>
                  <p className="text-xs font-mono tracking-widest text-[#BC9B6A] uppercase">
                    {result.fragrance.editionNumber} · {result.fragrance.concentration}
                  </p>
                </div>

                {/* Fragrance Diagnosis Card */}
                <div className="p-5 rounded-sm bg-[#121212] border border-white/10 space-y-4">
                  <p className="text-sm sm:text-base text-white/80 italic font-serif leading-relaxed">
                    &ldquo;{result.fragrance.description}&rdquo;
                  </p>

                  <div className="grid grid-cols-2 gap-3 pt-3 border-t border-white/5 text-xs font-mono">
                    <div>
                      <span className="text-white/40 uppercase block mb-0.5 text-[10px]">Primary Accord</span>
                      <span className="text-[#F0F0F0] font-medium">{result.dominantAccord}</span>
                    </div>
                    <div>
                      <span className="text-white/40 uppercase block mb-0.5 text-[10px]">Skin Longevity</span>
                      <span className="text-[#BC9B6A] font-medium">{result.fragrance.longevityHours}+ Hours Extrait</span>
                    </div>
                  </div>

                  {/* Notes preview */}
                  <div className="pt-2">
                    <span className="text-white/40 font-mono text-[10px] uppercase block mb-1.5">
                      Harmonized Notes
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {[...result.fragrance.topNotes, ...result.fragrance.heartNotes, ...result.fragrance.baseNotes].map((note) => (
                        <span
                          key={note}
                          className="px-2.5 py-1 rounded-sm bg-white/5 border border-white/10 text-white/70 text-xs font-mono"
                        >
                          {note}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Discovery Set Bundle Promotion */}
                <div className="p-4 rounded-sm bg-[#BC9B6A]/5 border border-[#BC9B6A]/20 flex items-center justify-between gap-4">
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-1.5 text-xs font-mono text-[#BC9B6A]">
                      <Droplet className="w-3.5 h-3.5" />
                      <span>Complimentary Discovery Vials</span>
                    </div>
                    <p className="text-xs text-white/50">
                      Includes 2ml sample flacon to wear for 7 days before opening the 100ml master box.
                    </p>
                  </div>
                  <div className="text-right whitespace-nowrap">
                    <span className="text-sm font-serif font-bold text-[#F0F0F0] block">{result.fragrance.price}</span>
                    <span className="text-[10px] text-white/40 font-mono">Free Insured Global Shipping</span>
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
                    className="w-full sm:flex-1 py-3.5 px-6 rounded-none bg-[#F0F0F0] text-black hover:bg-[#BC9B6A] hover:text-white font-medium tracking-[0.15em] text-xs uppercase font-mono flex items-center justify-center gap-2 transition-all shadow-lg cursor-pointer"
                  >
                    {orderAdded ? (
                      <>
                        <Check className="w-4 h-4" />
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
                    className="w-full sm:w-auto py-3.5 px-5 rounded-none border border-white/10 hover:bg-white/5 text-white/50 hover:text-white font-mono text-xs tracking-wider uppercase flex items-center justify-center gap-2 transition-colors cursor-pointer"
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
                  <span className="text-xs font-mono tracking-widest text-[#BC9B6A] uppercase block mb-1">
                    {activeQuestion.category}
                  </span>
                  <h2 className="font-serif text-2xl sm:text-3xl text-[#F0F0F0] font-normal tracking-wide">
                    {activeQuestion.title}
                  </h2>
                  <p className="text-sm text-white/50 mt-1 font-sans">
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
                        className={`text-left p-4 rounded-sm border transition-all duration-300 flex flex-col justify-between group cursor-pointer ${
                          isSelected
                            ? 'bg-[#BC9B6A]/10 border-[#BC9B6A] text-white shadow-lg'
                            : 'bg-white/[0.02] border-white/10 hover:border-[#BC9B6A]/40 hover:bg-white/[0.04] text-white/70'
                        }`}
                      >
                        <div className="space-y-1.5 mb-3">
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] font-mono tracking-widest uppercase text-[#BC9B6A]/80 group-hover:text-[#BC9B6A]">
                              {option.moodTag}
                            </span>
                            <span
                              className={`w-4 h-4 rounded-sm border flex items-center justify-center text-[10px] transition-colors ${
                                isSelected
                                  ? 'border-[#BC9B6A] bg-[#BC9B6A] text-black font-bold'
                                  : 'border-white/20 group-hover:border-white/40'
                              }`}
                            >
                              {isSelected ? '✓' : ''}
                            </span>
                          </div>
                          <h4 className="font-serif text-lg text-[#F0F0F0] font-medium group-hover:text-white">
                            {option.label}
                          </h4>
                          <p className="text-xs text-white/45 font-sans leading-relaxed">
                            {option.description}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Back button if past step 1 */}
                <div className="flex items-center justify-between pt-4 border-t border-white/10">
                  {currentStep > 0 ? (
                    <button
                      onClick={() => setCurrentStep((prev) => prev - 1)}
                      id="quiz-back-btn"
                      type="button"
                      className="inline-flex items-center gap-2 text-xs font-mono text-white/40 hover:text-white uppercase tracking-wider transition-colors cursor-pointer"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>Previous Question</span>
                    </button>
                  ) : (
                    <div />
                  )}

                  <div className="flex items-center gap-1.5 text-[11px] font-mono text-white/40">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#BC9B6A]" />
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
