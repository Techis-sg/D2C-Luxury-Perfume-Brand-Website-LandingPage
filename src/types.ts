export interface ScentNote {
  id: string;
  name: string;
  botanicalName: string;
  category: 'Top' | 'Heart' | 'Base';
  origin: string;
  coordinates: string;
  region: string;
  volatility: string; // e.g. "15-45 minutes", "2-6 hours", "12+ hours"
  description: string;
  olfactoryFamily: string;
  concentration: string;
  iconName: string;
  tag: string;
  accentHue: string;
}

export interface FragranceProfile {
  id: string;
  editionNumber: string;
  name: string;
  subtitle: string;
  archetype: string;
  concentration: string;
  volume: string;
  price: string;
  sillage: 'Intimate' | 'Moderate' | 'Magnetic Halo' | 'Profound Extrait';
  longevityHours: number;
  description: string;
  topNotes: string[];
  heartNotes: string[];
  baseNotes: string[];
  primaryAccord: string;
  distillationYear: string;
  bottleColor: string;
  ambientVibe: string;
}

export interface BottleCallout {
  angle: number; // in degrees rotation
  title: string;
  subtitle: string;
  percentage: string;
  origin: string;
  description: string;
  position: 'left' | 'right';
}

export interface BentoBoxItem {
  id: string;
  title: string;
  subtitle: string;
  tag: string;
  description: string;
  dimensions: string;
  gridSpan: string; // Tailwind class
  detailKey: string;
  badge?: string;
}

export interface ReviewItem {
  id: string;
  author: string;
  roleOrLocation: string;
  publication?: string;
  quote: string;
  fragrancePicked: string;
  rating: number;
  longevityVerdict: string;
  date: string;
}

export interface QuizQuestion {
  id: number;
  title: string;
  subtitle: string;
  category: string;
  options: {
    id: string;
    label: string;
    description: string;
    moodTag: string;
    visualTone: string;
    matchedFragranceId: string;
  }[];
}

export interface QuizResult {
  fragrance: FragranceProfile;
  matchScore: number;
  scentPersona: string;
  dominantAccord: string;
  recommendedRitual: string;
  suggestedNotes: string[];
}
