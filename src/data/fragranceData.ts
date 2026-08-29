import { ScentNote, FragranceProfile, BottleCallout, BentoBoxItem, ReviewItem, QuizQuestion } from '../types';

export const MASTER_FRAGRANCE: FragranceProfile = {
  id: 'rose-solaire',
  editionNumber: 'ÉDITION N° 01',
  name: 'ROSE SOLAIRE',
  subtitle: 'Centifolia Rose, Golden Amber & Calabrian Bergamot',
  archetype: 'The Radiant Aristocrat',
  concentration: 'Extrait de Parfum (32% Pure Essence)',
  volume: '100 ml / 3.4 FL. OZ.',
  price: '$265 USD',
  priceNum: 265,
  sizes: [
    { size: '50ml', label: '50 ml Flacon', priceNum: 175, priceFormatted: '$175', stockStatus: 'In Stock' },
    { size: '100ml', label: '100 ml Master Flacon', priceNum: 265, priceFormatted: '$265', stockStatus: 'Limited Batch' },
    { size: '10ml Travel', label: '10 ml Silk Travel Spray', priceNum: 65, priceFormatted: '$65', stockStatus: 'In Stock' },
    { size: 'Sample Set', label: '4x2ml Discovery Trio', priceNum: 38, priceFormatted: '$38', stockStatus: 'Complimentary w/ bottle' },
  ],
  sillage: 'Magnetic Halo',
  longevityHours: 18,
  description: 'A sunlit triumph of May Rose harvested at dawn in Grasse, infused with luminous Calabrian citrus and warm crystallised solar amber.',
  storySnippet: 'Hand-picked during the 3-week Grasse May bloom. Over 300,000 rose petals are gently distilled for a single litre of this golden nectar.',
  topNotes: ['Calabrian Bergamot', 'Pink Pepper CO₂', 'Morning Dew Accord'],
  heartNotes: ['Grasse Centifolia Rose', 'Solar Jasmine Sambac', 'Orris Butter'],
  baseNotes: ['White Sandalwood', 'Crystallised Amber', 'Silk Musk'],
  primaryAccord: 'Solar Floral & Luminous Amber Woods',
  distillationYear: '2026 Spring Harvest · Macerated 180 Days',
  bottleColor: '#E29578', // Warm glowing rose amber
  gradientTheme: 'from-[#FDF4EC] via-[#FCEAE6] to-[#FAF8F5]',
  lightThemeBadgeBg: 'bg-[#FDF0EB] text-[#C05638] border-[#F5D5C8]',
  ambientVibe: 'Sun-drenched French Riviera terrace overlooking blooming terracotta rose gardens.',
  badge: 'Crowning Best Seller',
  rating: 4.97,
  reviewCount: 3840,
  heroImage: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=900&q=80'
};

export const ALL_FRAGRANCES: FragranceProfile[] = [
  MASTER_FRAGRANCE,
  {
    id: 'santal-nebuleuse',
    editionNumber: 'ÉDITION N° 02',
    name: 'SANTAL NÉBULEUSE',
    subtitle: 'Creamy Mysore Sandalwood, Crushed Fig & Florentine Orris',
    archetype: 'The Velvet Enigma',
    concentration: 'Extrait de Parfum (30% Pure Essence)',
    volume: '100 ml / 3.4 FL. OZ.',
    price: '$255 USD',
    priceNum: 255,
    sizes: [
      { size: '50ml', label: '50 ml Flacon', priceNum: 165, priceFormatted: '$165', stockStatus: 'In Stock' },
      { size: '100ml', label: '100 ml Master Flacon', priceNum: 255, priceFormatted: '$255', stockStatus: 'In Stock' },
      { size: '10ml Travel', label: '10 ml Silk Travel Spray', priceNum: 60, priceFormatted: '$60', stockStatus: 'In Stock' },
      { size: 'Sample Set', label: '4x2ml Discovery Trio', priceNum: 38, priceFormatted: '$38', stockStatus: 'Available' },
    ],
    sillage: 'Magnetic Halo',
    longevityHours: 16,
    description: 'An intoxicating fusion of milky Australian sandalwood, fresh green fig leaves, powdery orris root, and soft cashmere suede.',
    storySnippet: 'A tribute to private Parisian libraries and twilight conversations, balancing fresh lactonic greenery with profound woods.',
    topNotes: ['Crushed Fig Leaf', 'Italian Clementine', 'Cardamom Pods'],
    heartNotes: ['Black Violet', 'Florentine Orris Concrete', 'Cashmeran'],
    baseNotes: ['Sustainable Sandalwood', 'White Cedar', 'Bourbon Oakmoss'],
    primaryAccord: 'Lactonic Green Woods & Powdery Violet',
    distillationYear: '2026 Reserve Batch',
    bottleColor: '#B89B72', // Warm golden sand
    gradientTheme: 'from-[#F7F3EE] via-[#EFE8DC] to-[#FAF8F5]',
    lightThemeBadgeBg: 'bg-[#F4EEE4] text-[#8C6D38] border-[#E8DCCB]',
    ambientVibe: 'Warm cashmere throws, polished oak desks, and golden hour light through linen curtains.',
    badge: 'Editors’ Choice 2026',
    rating: 4.95,
    reviewCount: 2910,
    heroImage: 'https://images.unsplash.com/photo-1547887537-6158d64c35b3?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 'fleur-de-grasse',
    editionNumber: 'ÉDITION N° 03',
    name: 'FLEUR DE GRASSE',
    subtitle: 'Orange Blossom Water, Wild Petitgrain & Sea Salt Petrichor',
    archetype: 'The Coastal Luminary',
    concentration: 'Extrait de Parfum (28% Pure Essence)',
    volume: '100 ml / 3.4 FL. OZ.',
    price: '$245 USD',
    priceNum: 245,
    sizes: [
      { size: '50ml', label: '50 ml Flacon', priceNum: 155, priceFormatted: '$155', stockStatus: 'In Stock' },
      { size: '100ml', label: '100 ml Master Flacon', priceNum: 245, priceFormatted: '$245', stockStatus: 'Almost Gone — 14 left' },
      { size: '10ml Travel', label: '10 ml Silk Travel Spray', priceNum: 55, priceFormatted: '$55', stockStatus: 'In Stock' },
      { size: 'Sample Set', label: '4x2ml Discovery Trio', priceNum: 38, priceFormatted: '$38', stockStatus: 'Available' },
    ],
    sillage: 'Moderate',
    longevityHours: 14,
    description: 'A breath of pure Mediterranean vitality. Crisp solar neroli tossed with ocean sea spray, damp white limestone, and green cypress needles.',
    storySnippet: 'Distilled at sunrise on the Cap d’Antibes coastline using heritage copper alembic stills.',
    topNotes: ['Tunisian Neroli', 'Petitgrain Bigarade', 'Sea Salt Spray'],
    heartNotes: ['Orange Blossom Absolute', 'White Tea', 'Grasse Lavender'],
    baseNotes: ['Charred Vetiver', 'Driftwood Amber', 'Clean Musk'],
    primaryAccord: 'Solar Citrus Blossom & Saline Petrichor',
    distillationYear: '2026 Summer Harvest',
    bottleColor: '#709775', // Luminous sage emerald
    gradientTheme: 'from-[#EFF6F0] via-[#E2EEE5] to-[#FAF8F5]',
    lightThemeBadgeBg: 'bg-[#EBF5ED] text-[#346E43] border-[#CCE5D3]',
    ambientVibe: 'Sailing along turquoise Mediterranean coves as warm citrus breezes sweep the coast.',
    badge: 'Vogue Summer Scent Award',
    rating: 4.98,
    reviewCount: 1820,
    heroImage: 'https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 'ambre-imperiale',
    editionNumber: 'ÉDITION N° 04',
    name: 'AMBRE IMPÉRIALE',
    subtitle: 'Smoked Bourbon Vanilla, Spanish Labdanum & Spiced Tobacco',
    archetype: 'The Molten Alchemist',
    concentration: 'Extrait de Parfum (35% Pure Essence)',
    volume: '100 ml / 3.4 FL. OZ.',
    price: '$285 USD',
    priceNum: 285,
    sizes: [
      { size: '50ml', label: '50 ml Flacon', priceNum: 185, priceFormatted: '$185', stockStatus: 'In Stock' },
      { size: '100ml', label: '100 ml Master Flacon', priceNum: 285, priceFormatted: '$285', stockStatus: 'Reserve Allocation' },
      { size: '10ml Travel', label: '10 ml Silk Travel Spray', priceNum: 70, priceFormatted: '$70', stockStatus: 'In Stock' },
      { size: 'Sample Set', label: '4x2ml Discovery Trio', priceNum: 38, priceFormatted: '$38', stockStatus: 'Available' },
    ],
    sillage: 'Profound Extrait',
    longevityHours: 22,
    description: 'A decadent symphony of golden amber resin, unctuous vanilla pods, honeyed dried fruits, and rich tobacco leaves.',
    storySnippet: 'Matured for 240 days in charred Cognac oak barrels to achieve its profound sillage and honeyed warmth.',
    topNotes: ['Sweet Davana', 'Spiced Nutmeg', 'Mandarin Peel'],
    heartNotes: ['Aged Cuban Tobacco', 'Bourbon Vanilla Bean', 'Benzoin Tears'],
    baseNotes: ['Spanish Cistus Labdanum', 'Dark Patchouli', 'Ambergris Accord'],
    primaryAccord: 'Molten Amber Resins & Smoked Bourbon Vanilla',
    distillationYear: '2026 Barrel Reserve N° 04',
    bottleColor: '#C47B2B', // Radiant cognac honey
    gradientTheme: 'from-[#FDF3E7] via-[#F8E5CE] to-[#FAF8F5]',
    lightThemeBadgeBg: 'bg-[#FDF1E2] text-[#A65B15] border-[#F2D7B8]',
    ambientVibe: 'Warm hearth fire, antique mahogany salon, and crystal glasses of aged Cognac.',
    badge: 'Limited Harvest Reserve',
    rating: 4.99,
    reviewCount: 4120,
    heroImage: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=900&q=80'
  }
];

export const FRAGRANCE_PROFILES = ALL_FRAGRANCES;

export const SCENT_NOTES_PYRAMID: ScentNote[] = [
  // TOP NOTES
  {
    id: 'top-1',
    name: 'Calabrian Bergamot',
    botanicalName: 'Citrus bergamia Risso',
    category: 'Top',
    origin: 'Reggio Calabria, Italy',
    coordinates: '38°06′N 15°39′E',
    region: 'Calabrian Coastline',
    volatility: '15 – 45 Minutes',
    description: 'Cold-pressed from heirloom seaside groves. Delivers a crystalline golden sparkle without sharp acidity.',
    olfactoryFamily: 'Solar Hesperidic',
    concentration: '14.2% of concentrate',
    iconName: 'Sun',
    tag: 'SOLAR SPARK',
    accentHue: '#D4A344',
    bgGradient: 'from-amber-50 to-orange-50/40',
    sensoryImage: 'https://images.unsplash.com/photo-1582979512210-99b6a53386f9?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 'top-2',
    name: 'Cracked Pink Pepper CO₂',
    botanicalName: 'Schinus terebinthifolius',
    category: 'Top',
    origin: 'Reunion Island, Indian Ocean',
    coordinates: '21°07′S 55°32′E',
    region: 'Volcanic Highlands',
    volatility: '20 – 60 Minutes',
    description: 'Supercritical CO₂ extraction preserving fresh berry zest, rosin sparkle, and gentle rosy warmth.',
    olfactoryFamily: 'Vibrant Spice',
    concentration: '6.5% of concentrate',
    iconName: 'Sparkles',
    tag: 'SPICE FLURRY',
    accentHue: '#E07A5F',
    bgGradient: 'from-rose-50 to-orange-50/40',
    sensoryImage: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 'top-3',
    name: 'Bitter Cardamom Pods',
    botanicalName: 'Elettaria cardamomum',
    category: 'Top',
    origin: 'Guatemala Highlands',
    coordinates: '15°18′N 90°18′W',
    region: 'Cloud Forests',
    volatility: '30 – 75 Minutes',
    description: 'Hand-harvested green pods at dawn. Releases an aromatic mentholated breeze that opens the olfactory heart.',
    olfactoryFamily: 'Aromatic Spice',
    concentration: '4.8% of concentrate',
    iconName: 'Compass',
    tag: 'AROMATIC LIFT',
    accentHue: '#5B8E7D',
    bgGradient: 'from-emerald-50 to-teal-50/40',
    sensoryImage: 'https://images.unsplash.com/photo-1608686207856-001b95cf60ca?auto=format&fit=crop&w=500&q=80'
  },

  // HEART NOTES
  {
    id: 'heart-1',
    name: 'Grasse Rose Centifolia',
    botanicalName: 'Rosa centifolia L.',
    category: 'Heart',
    origin: 'Grasse, Côte d’Azur, France',
    coordinates: '43°40′N 6°55′E',
    region: 'Domaine de la Rose',
    volatility: '3 – 8 Hours',
    description: 'The legendary "Rose of a Hundred Petals". Picked exclusively by hand in May for its voluptuous honeyed nectar.',
    olfactoryFamily: 'Noble Floral Absolute',
    concentration: '24.0% of concentrate',
    iconName: 'Flower2',
    tag: 'ROYAL FLORAL',
    accentHue: '#D97768',
    bgGradient: 'from-rose-50 to-pink-50/40',
    sensoryImage: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 'heart-2',
    name: 'Solar Jasmine Sambac',
    botanicalName: 'Jasminum sambac',
    category: 'Heart',
    origin: 'Madurai, Tamil Nadu',
    coordinates: '9°55′N 78°07′E',
    region: 'Temple Flower Valleys',
    volatility: '4 – 10 Hours',
    description: 'Night-blooming star jasmine providing radiant white floral luminescence, peach nuances, and green indolence.',
    olfactoryFamily: 'Luminous White Floral',
    concentration: '12.5% of concentrate',
    iconName: 'Flame',
    tag: 'RADIANT HEARTH',
    accentHue: '#E6A15C',
    bgGradient: 'from-amber-50 to-yellow-50/40',
    sensoryImage: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 'heart-3',
    name: 'Florentine Orris Butter',
    botanicalName: 'Iris pallida Lam.',
    category: 'Heart',
    origin: 'Tuscany, Italy',
    coordinates: '43°46′N 11°15′E',
    region: 'Chianti Hillsides',
    volatility: '4 – 12 Hours',
    description: 'Rhizomes cured underground for three years. Delivers the world’s most precious velvety suede texture and powder elegance.',
    olfactoryFamily: 'Noble Velvet Orris',
    concentration: '3.8% (Haute Fraction)',
    iconName: 'Sparkles',
    tag: 'SILK VELVET',
    accentHue: '#9D79BC',
    bgGradient: 'from-purple-50 to-indigo-50/40',
    sensoryImage: 'https://images.unsplash.com/photo-1550989460-0adf9ea622e2?auto=format&fit=crop&w=500&q=80'
  },

  // BASE NOTES
  {
    id: 'base-1',
    name: 'Mysore Sandalwood',
    botanicalName: 'Santalum album',
    category: 'Base',
    origin: 'Karnataka, Southern India',
    coordinates: '12°18′N 76°38′E',
    region: 'Aged Reserves',
    volatility: '14 – 24+ Hours',
    description: 'Aged heartwood delivering buttery warmth, lactonic creaminess, and an unforgettable magnetic halo on skin.',
    olfactoryFamily: 'Sacred Lactonic Wood',
    concentration: '18.5% of concentrate',
    iconName: 'Shield',
    tag: 'TIMELESS ANCHOR',
    accentHue: '#C9A86A',
    bgGradient: 'from-amber-50 to-stone-50/40',
    sensoryImage: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 'base-2',
    name: 'Crystallised Solar Amber',
    botanicalName: 'Ambre Résinoïde',
    category: 'Base',
    origin: 'Valencia, Spain',
    coordinates: '39°28′N 0°22′W',
    region: 'Mediterranean Cistus Grove',
    volatility: '18 – 36 Hours',
    description: 'Golden labdanum tears melted with bourbon vanilla pods. Clings to wool, cashmere, and pulse points for days.',
    olfactoryFamily: 'Balsamic Golden Amber',
    concentration: '11.0% of concentrate',
    iconName: 'Flame',
    tag: 'MOLTEN GOLD',
    accentHue: '#B46530',
    bgGradient: 'from-orange-50 to-amber-50/40',
    sensoryImage: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 'base-3',
    name: 'Silk Musk & White Ambergris',
    botanicalName: 'Tincture Ambreine',
    category: 'Base',
    origin: 'Atlantic Ocean Shorelines',
    coordinates: '28°17′N 16°37′W',
    region: 'Oceanic Drift',
    volatility: '24 – 48+ Hours',
    description: 'Sun-matured oceanic ambergris fixative. Melts seamlessly with human skin temperature for intimate magnetism.',
    olfactoryFamily: 'Intimate Skin Fixative',
    concentration: '7.5% of concentrate',
    iconName: 'Droplets',
    tag: 'SKIN ALCHEMY',
    accentHue: '#8B949E',
    bgGradient: 'from-stone-50 to-slate-50/40',
    sensoryImage: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=500&q=80'
  }
];

export const BOTTLE_CALLOUTS: BottleCallout[] = [
  {
    angle: 0,
    title: 'CRYSTALLINE FRENCH FLACON',
    subtitle: 'Normandy Artisan Glassworks',
    percentage: '480g',
    origin: 'Bespoke Heavyweight Crystal',
    description: 'Architectural flacon with diamond-polished beveled shoulders and light-refracting clarity.',
    position: 'right',
    badge: 'Artisan Glass'
  },
  {
    angle: 90,
    title: '24K GOLD LEAF ENGRAVING',
    subtitle: 'Complimentary Monogramming',
    percentage: '100%',
    origin: 'Grasse Atelier Monogram',
    description: 'Personalize your bottle with your initials or name stamped in hot gold foil on the brushed brass crest.',
    position: 'left',
    badge: 'Custom Engraved'
  },
  {
    angle: 180,
    title: 'MAGNETIC DAMASCUS CAP',
    subtitle: 'Precision Engineered Closure',
    percentage: '120g',
    origin: 'Weighted Zamak Alloy',
    description: 'Satisfying acoustic magnetic snap protecting the atomizer from air and UV degradation.',
    position: 'right',
    badge: 'Magnetic Seal'
  },
  {
    angle: 270,
    title: 'MICRO-MIST ATOMIZER',
    subtitle: '30-Micron Spray Dispersion',
    percentage: '30µm',
    origin: 'Swiss Precision Spray Pump',
    description: 'Produces a gossamer cloud that envelops you in a delicate, even veil of pure perfume extract.',
    position: 'left',
    badge: 'Micro-Diffusion'
  }
];

export const BENTO_BOX_ITEMS: BentoBoxItem[] = [
  {
    id: 'item-1',
    title: 'THE QUARTERLY 50ML EXTRAIT',
    subtitle: 'Cellar reserve edition shipped each solstice',
    tag: 'SEASONAL ARCHIVE',
    description: 'Full-size 50ml flacon formulated at 32% pure perfume concentration. Macerated for 180 days in French oak casks.',
    dimensions: '50ml / 1.7 FL. OZ.',
    gridSpan: 'col-span-12 lg:col-span-8',
    detailKey: 'Macerated 6 Months',
    badge: 'Core Flacon',
    highlightValue: '$175 Value'
  },
  {
    id: 'item-2',
    title: '3X 5ML VAULT LABORATORY VIALS',
    subtitle: 'Unreleased formulations in development',
    tag: 'EXCLUSIVE ACCESS',
    description: 'Test next season’s experimental accords before public release. Vote directly on notes with the Master Perfumer.',
    dimensions: '3 × 5ml Glass Atomizers',
    gridSpan: 'col-span-12 sm:col-span-6 lg:col-span-4',
    detailKey: 'Secret Vault Batches',
    badge: 'Laboratory Exclusives',
    highlightValue: '$65 Value'
  },
  {
    id: 'item-3',
    title: 'LIMOGES PORCELAIN DIFFUSION STONE',
    subtitle: 'Hand-pressed in Limoges, France',
    tag: 'ATMOSPHERIC OBJECT',
    description: 'Diffuses three drops for up to two weeks across your desk, dressing room, or leather travel tote without heat.',
    dimensions: '85mm Hand-Pressed Bisque',
    gridSpan: 'col-span-12 sm:col-span-6 lg:col-span-4',
    detailKey: 'Zero-Heat Scent Diffusion',
    badge: 'Handcrafted',
    highlightValue: '$45 Value'
  },
  {
    id: 'item-4',
    title: 'LETTERPRESS BOTANICAL JOURNAL',
    subtitle: 'Heavyweight cotton rag paper with harvest notes',
    tag: 'COLLECTOR PRINT',
    description: 'An editorial art journal revealing the harvest stories, gas chromatography spectra, and poetic formulation notes.',
    dimensions: '40-Page Monograph (FSC Certified)',
    gridSpan: 'col-span-12 lg:col-span-8',
    detailKey: 'Collector Documentation',
    badge: 'Signed & Numbered',
    highlightValue: '$55 Value'
  }
];

export const REVIEWS_COLLECTION: ReviewItem[] = [
  {
    id: 'rev-1',
    author: 'Clara de Montmirail',
    roleOrLocation: 'Perfume Curator · Paris',
    publication: 'Vogue France',
    quote: 'Rose Solaire is a sunlit revelation. It captures the intoxicating warmth of Grasse rose fields at 7am like no other perfume in my collection.',
    fragrancePicked: 'Rose Solaire (100ml Extrait)',
    rating: 5,
    longevityVerdict: '18 hours on skin · 4 days on cashmere scarf',
    date: 'August 2026',
    avatarBg: 'bg-[#F9ECE7] text-[#C05638]'
  },
  {
    id: 'rev-2',
    author: 'Julian Vance',
    roleOrLocation: 'Design Director · London',
    publication: 'Harper’s Bazaar UK',
    quote: 'The bottle is an architectural sculpture and the scent is utterly captivating. Creamy sandalwood with crisp fig and violet. I am stopped constantly in Mayfair.',
    fragrancePicked: 'Santal Nébuleuse (100ml)',
    rating: 5,
    longevityVerdict: 'Lasts from morning meeting through dinner',
    date: 'July 2026',
    avatarBg: 'bg-[#F3EFE7] text-[#8C6D38]'
  },
  {
    id: 'rev-3',
    author: 'Genevieve Chen',
    roleOrLocation: 'Verified Collector · New York',
    quote: 'The complimentary bottle engraving is exquisite! My initials look like 24k gold inlay. The complimentary 2ml test vial gave me complete peace of mind.',
    fragrancePicked: 'Ambre Impériale (Custom Engraved)',
    rating: 5,
    longevityVerdict: 'Profound 22+ hours projection',
    date: 'August 2026',
    avatarBg: 'bg-[#FDF0E2] text-[#A65B15]'
  },
  {
    id: 'rev-4',
    author: 'Marc-Antoine S.',
    roleOrLocation: 'Sommelier & Writer · Geneva',
    publication: 'GQ France',
    quote: 'Fleur de Grasse delivers a tidal wave of fresh neroli and oceanic sea salt. Sophisticated, crystalline, and distinctly aristocratic.',
    fragrancePicked: 'Fleur de Grasse (100ml)',
    rating: 5,
    longevityVerdict: '14+ hours with brilliant sillage',
    date: 'August 2026',
    avatarBg: 'bg-[#EBF5ED] text-[#346E43]'
  },
  {
    id: 'rev-5',
    author: 'Sophia Al-Mansoor',
    roleOrLocation: 'Art Collector · Dubai',
    quote: 'I ordered the Quarterly Subscription Box after taking the 2-minute diagnostic. The unboxing experience felt like a private atelier presentation in Grasse.',
    fragrancePicked: 'L’Abonnement Olfactif Pass',
    rating: 5,
    longevityVerdict: 'Unmatched 32% pure concentration',
    date: 'July 2026',
    avatarBg: 'bg-[#F6EBF7] text-[#884B91]'
  }
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    title: 'YOUR SENSORY SANCTUARY',
    subtitle: 'Where does your soul feel most luminous and inspired?',
    category: 'ATMOSPHERE & MOOD',
    options: [
      {
        id: 'opt-1a',
        label: 'Sun-Drenched French Riviera Rose Garden',
        description: 'Warm terracotta tiles, blooming May roses, crisp morning dew, and gentle Mediterranean breeze.',
        moodTag: 'RADIANT & SOLAR',
        visualTone: 'rose',
        matchedFragranceId: 'rose-solaire'
      },
      {
        id: 'opt-1b',
        label: 'A Private Library of Leather & Cashmere',
        description: 'Creamy sandalwood, aged parchment, crushed fig leaves, and soft violet light at dusk.',
        moodTag: 'VELVET & WOODSY',
        visualTone: 'sand',
        matchedFragranceId: 'santal-nebuleuse'
      },
      {
        id: 'opt-1c',
        label: 'Limestone Sea Cliffs with Citrus Orchards',
        description: 'Salty ocean waves crashing against rocks, wild orange blossom, and fresh cypress needles.',
        moodTag: 'MINERAL & FRESH',
        visualTone: 'emerald',
        matchedFragranceId: 'fleur-de-grasse'
      },
      {
        id: 'opt-1d',
        label: 'A Golden Salon with Warm Fireplace & Cognac',
        description: 'Bourbon vanilla pods, glowing labdanum amber, rich tobacco leaves, and rare spices.',
        moodTag: 'OPULENT & SENSUAL',
        visualTone: 'amber',
        matchedFragranceId: 'ambre-imperiale'
      }
    ]
  },
  {
    id: 2,
    title: 'DESIRED PROJECTION & PRESENCE',
    subtitle: 'How do you wish your olfactory aura to be experienced by others?',
    category: 'SILLAGE & IMPACT',
    options: [
      {
        id: 'opt-2a',
        label: 'Intimate Skin Magnetism (Whisper)',
        description: 'Discovered only when leaning in close — an intimate secret for those in your immediate sphere.',
        moodTag: 'INTIMATE KISS',
        visualTone: 'sand',
        matchedFragranceId: 'santal-nebuleuse'
      },
      {
        id: 'opt-2b',
        label: 'Magnetic Sillage Halo (Arm’s Length)',
        description: 'Leaves an elegant 3-foot trail that captivates a room without ever overwhelming.',
        moodTag: 'SIGNATURE HALO',
        visualTone: 'rose',
        matchedFragranceId: 'rose-solaire'
      },
      {
        id: 'opt-2c',
        label: 'Profound Extrait de Parfum (Cinematic)',
        description: 'A rich, commanding presence that lingers in the room long after you have moved on.',
        moodTag: 'UNFORGETTABLE STATURE',
        visualTone: 'amber',
        matchedFragranceId: 'ambre-imperiale'
      }
    ]
  },
  {
    id: 3,
    title: 'DOMINANT ACCORD PASSION',
    subtitle: 'Which elemental note sparks your deepest emotional connection?',
    category: 'NOTE FAMILIES',
    options: [
      {
        id: 'opt-3a',
        label: 'Sunlit Centifolia Rose & Honeyed Amber',
        description: 'Fresh blooming florals, sparkling bergamot, and golden balsamic woods.',
        moodTag: 'SOLAR FLORAL',
        visualTone: 'rose',
        matchedFragranceId: 'rose-solaire'
      },
      {
        id: 'opt-3b',
        label: 'Milky Sandalwood, Crushed Fig & Powdery Orris',
        description: 'Green foliage, buttery Mysore sandalwood, and aristocratic suede.',
        moodTag: 'LACTONIC WOOD',
        visualTone: 'sand',
        matchedFragranceId: 'santal-nebuleuse'
      },
      {
        id: 'opt-3c',
        label: 'Bitter Neroli Blossom & Sea Salt Spray',
        description: 'Crisp citrus zest, ocean minerals, and aromatic wild vetiver.',
        moodTag: 'AQUATIC CITRUS',
        visualTone: 'emerald',
        matchedFragranceId: 'fleur-de-grasse'
      },
      {
        id: 'opt-3d',
        label: 'Smoked Vanilla, Spanish Labdanum & Aged Tobacco',
        description: 'Gourmand resin warmth, sweet davana spice, and molten amber tears.',
        moodTag: 'MOLTEN AMBER',
        visualTone: 'amber',
        matchedFragranceId: 'ambre-imperiale'
      }
    ]
  },
  {
    id: 4,
    title: 'YOUR PRIMARY OCCASION',
    subtitle: 'When will this formulation accompany you most frequently?',
    category: 'RITUAL',
    options: [
      {
        id: 'opt-4a',
        label: 'Everyday Signature of Elegance & Joy',
        description: 'Morning coffee to executive boardrooms and golden hour dinners.',
        moodTag: 'SIGNATURE DAILY',
        visualTone: 'rose',
        matchedFragranceId: 'rose-solaire'
      },
      {
        id: 'opt-4b',
        label: 'Creative Work & Intimate Twilight Evenings',
        description: 'Studio work, art gallery openings, dinner parties, and quiet focus.',
        moodTag: 'INTELLECTUAL & ARTISTIC',
        visualTone: 'sand',
        matchedFragranceId: 'santal-nebuleuse'
      },
      {
        id: 'opt-4c',
        label: 'Grand Soirées, Gala Dinners & Romance',
        description: 'High-profile celebrations, formal evening wear, and late-night romance.',
        moodTag: 'GRAND EVENING',
        visualTone: 'amber',
        matchedFragranceId: 'ambre-imperiale'
      }
    ]
  }
];
