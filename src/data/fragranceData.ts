import { ScentNote, FragranceProfile, BottleCallout, BentoBoxItem, ReviewItem, QuizQuestion } from '../types';

export const MASTER_FRAGRANCE: FragranceProfile = {
  id: 'noir-01-fumee-de-cypres',
  editionNumber: 'ÉDITION N° 01',
  name: 'FUMÉE DE CYPRÈS',
  subtitle: 'Smoked Cedar, Calabrian Bergamot & Ambergris Extrait',
  archetype: 'The Twilight Solitary',
  concentration: 'Extrait de Parfum (32% Oil Concentration)',
  volume: '100 ml / 3.4 FL. OZ.',
  price: '$265 USD',
  sillage: 'Profound Extrait',
  longevityHours: 18,
  description: 'An atmospheric study in contrast. Opens with a razor-sharp flash of cold Calabrian bergamot and cracked pink pepper, before sinking into a brooding core of charred cypress needles, sacred frankincense resin, and ancient Mysore sandalwood.',
  topNotes: ['Calabrian Bergamot', 'Pink Pepper Co2', 'Bitter Cardamom'],
  heartNotes: ['Smoked French Cypress', 'Incense Tears', 'Grasse Iris Concrete'],
  baseNotes: ['Mysore Sandalwood', 'White Ambergris', 'Haitian Vetiver Roots'],
  primaryAccord: 'Smoky Mineral Woods & Luminous Citrus',
  distillationYear: '2026 Batch — Macerated 180 Days',
  bottleColor: '#c59a58',
  ambientVibe: 'Rain-soaked asphalt, library dust, and cold marble temples at dusk.'
};

export const ALL_FRAGRANCES: FragranceProfile[] = [
  MASTER_FRAGRANCE,
  {
    id: 'santal-eclipse',
    editionNumber: 'ÉDITION N° 02',
    name: 'SANTAL ECLIPSE',
    subtitle: 'Creamy Australian Sandalwood, Fig Leaf & Black Violet',
    archetype: 'The Velvet Enigma',
    concentration: 'Extrait de Parfum (30% Oil Concentration)',
    volume: '100 ml / 3.4 FL. OZ.',
    price: '$255 USD',
    sillage: 'Magnetic Halo',
    longevityHours: 16,
    description: 'A hypnotic blend of lactonic Australian sandalwood paired with crushed green fig leaves, powdery orris root, and bruised black violet petals on warm suede.',
    topNotes: ['Crushed Fig Leaf', 'Italian Clementine', 'Juniper Berry'],
    heartNotes: ['Black Violet Petals', 'Florentine Orris', 'Cashmeran'],
    baseNotes: ['Sustainable Sandalwood', 'Smoked Birch', 'White Cedar'],
    primaryAccord: 'Lactonic Green Wood & Powdered Violet',
    distillationYear: '2026 Batch',
    bottleColor: '#9381ff',
    ambientVibe: 'Dimly lit cocktail bars, cashmere coats, and private gallery vernissages.'
  },
  {
    id: 'neroli-obscur',
    editionNumber: 'ÉDITION N° 03',
    name: 'NÉROLI OBSCUR',
    subtitle: 'Bitter Orange Blossom, Salt Air, Charcoal & Vetiver',
    archetype: 'The Coastal Noir',
    concentration: 'Extrait de Parfum (28% Oil Concentration)',
    volume: '100 ml / 3.4 FL. OZ.',
    price: '$245 USD',
    sillage: 'Magnetic Halo',
    longevityHours: 14,
    description: 'An unconventional citrus-floral torn apart by dark mineral salinity. Luminous Tunisian orange blossom dragged through petrichor, damp slate, and charred vetiver roots.',
    topNotes: ['Tunisian Neroli', 'Petitgrain Citronnier', 'Sea Salt Spray'],
    heartNotes: ['Orange Blossom Water', 'Charred Vetiver', 'Olibanum Resin'],
    baseNotes: ['Bourbon Oakmoss', 'Black Amber', 'Musk Monomer'],
    primaryAccord: 'Solar Floral steeped in Oceanic Minerals',
    distillationYear: '2026 Batch',
    bottleColor: '#e0a96d',
    ambientVibe: 'Midnight Mediterranean storm breaking over limestone cliffs.'
  },
  {
    id: 'ambre-solitaire',
    editionNumber: 'ÉDITION N° 04',
    name: 'AMBRE SOLITAIRE',
    subtitle: 'Madagascan Vanilla Bean, Labdanum Resin & Aged Tobacco',
    archetype: 'The Sensualist',
    concentration: 'Extrait de Parfum (35% Oil Concentration)',
    volume: '100 ml / 3.4 FL. OZ.',
    price: '$285 USD',
    sillage: 'Profound Extrait',
    longevityHours: 20,
    description: 'Pure molten resins. Raw Spanish labdanum blended with unrefined smoked vanilla pods, aged Cuban tobacco leaves, and sweet golden benzoin tears.',
    topNotes: ['Sweet Davana', 'Spiced Nutmeg', 'Mandarin Zest'],
    heartNotes: ['Smoked Tobacco Leaf', 'Bourbon Vanilla Bean', 'Benzoin Siam'],
    baseNotes: ['Cistus Labdanum', 'Dark Patchouli', 'Golden Frankincense'],
    primaryAccord: 'Balsamic Gourmand Amber & Antique Woods',
    distillationYear: '2026 Batch',
    bottleColor: '#c59a58',
    ambientVibe: 'Wood-paneled private study, warm hearth, and rare leather-bound books.'
  }
];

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
    description: 'Cold-pressed from heirloom groves. Offers a crystalline, mineral sparkle without the sharp confectionery sweetness of commercial citrus.',
    olfactoryFamily: 'Solar Hesperidic',
    concentration: '14.2% of total concentrate',
    iconName: 'Sun',
    tag: 'FIRST IMPRESSION',
    accentHue: '#e5c388'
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
    description: 'Supercritical carbon dioxide extraction preserving the raw berry sparkle, pine-resin sharpness, and subtle rosy warmth.',
    olfactoryFamily: 'Vibrant Spice',
    concentration: '6.5% of total concentrate',
    iconName: 'Sparkles',
    tag: 'SPICE FLURRY',
    accentHue: '#e07a5f'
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
    description: 'Green pods harvested by hand at dawn. Releases a cool, aromatic mentholated spice that cuts through the smoky heart.',
    olfactoryFamily: 'Aromatic Spice',
    concentration: '4.8% of total concentrate',
    iconName: 'Compass',
    tag: 'AROMATIC LIFT',
    accentHue: '#81b29a'
  },

  // HEART NOTES
  {
    id: 'heart-1',
    name: 'Smoked French Cypress',
    botanicalName: 'Cupressus sempervirens',
    category: 'Heart',
    origin: 'Provence, France',
    coordinates: '43°56′N 5°04′E',
    region: 'Luberon Valley',
    volatility: '2 – 8 Hours',
    description: 'Harvested from century-old windbreak trees. Slowly steam-distilled and lightly smoked over beechwood coals to evoke misty evergreen forests.',
    olfactoryFamily: 'Coniferous Smoked Wood',
    concentration: '22.4% of total concentrate',
    iconName: 'Trees',
    tag: 'SIGNATURE CHORD',
    accentHue: '#588157'
  },
  {
    id: 'heart-2',
    name: 'Somali Frankincense Tears',
    botanicalName: 'Boswellia carterii',
    category: 'Heart',
    origin: 'Sanaag Mountains, Somalia',
    coordinates: '10°30′N 47°30′E',
    region: 'Limestone Crags',
    volatility: '4 – 10 Hours',
    description: 'Wild-harvested golden resin tears. Provides a sacred, lemony balsamic incense trail that elevates the soul of the formulation.',
    olfactoryFamily: 'Sacred Balsam',
    concentration: '12.0% of total concentrate',
    iconName: 'Flame',
    tag: 'MEDITATIVE CORE',
    accentHue: '#f4a261'
  },
  {
    id: 'heart-3',
    name: 'Grasse Iris Concrete',
    botanicalName: 'Iris pallida Lam.',
    category: 'Heart',
    origin: 'Grasse, Côte d’Azur, France',
    coordinates: '43°40′N 6°55′E',
    region: 'Domaine de la Rose',
    volatility: '4 – 12 Hours',
    description: 'Aged rhizomes cured for three years before extraction. Imparts an aristocratic, powdery suede coolness with metallic undertones.',
    olfactoryFamily: 'Noble Powdered Orris',
    concentration: '3.5% (High Value Fraction)',
    iconName: 'Flower2',
    tag: 'HAUTE VELVET',
    accentHue: '#c77dff'
  },

  // BASE NOTES
  {
    id: 'base-1',
    name: 'Mysore Sandalwood',
    botanicalName: 'Santalum album',
    category: 'Base',
    origin: 'Karnataka, Southern India',
    coordinates: '12°18′N 76°38′E',
    region: 'Sandalwood Reserves',
    volatility: '12 – 24+ Hours',
    description: 'Ethically cultivated heartwood aged for 40 years. Delivers buttery warmth, creaminess, and an unforgettable sillage that clings to wool and silk.',
    olfactoryFamily: 'Sacred Lactonic Wood',
    concentration: '18.5% of total concentrate',
    iconName: 'Shield',
    tag: 'TIMELESS ANCHOR',
    accentHue: '#c59a58'
  },
  {
    id: 'base-2',
    name: 'Haitian Vetiver Roots',
    botanicalName: 'Chrysopogon zizanioides',
    category: 'Base',
    origin: 'Les Cayes, Haiti',
    coordinates: '18°11′N 73°45′W',
    region: 'Volcanic Soil Slopes',
    volatility: '16 – 36 Hours',
    description: 'Deep subterranean roots washed and distilled. Imparts damp earth, dark bitter cacao nuances, and smoky mineral graphite.',
    olfactoryFamily: 'Earthy Mineral Root',
    concentration: '10.8% of total concentrate',
    iconName: 'Layers',
    tag: 'EARTHEN GRAVITY',
    accentHue: '#3a5a40'
  },
  {
    id: 'base-3',
    name: 'White Ambergris Accord',
    botanicalName: 'Ambreine Tincture',
    category: 'Base',
    origin: 'New Zealand Coastline',
    coordinates: '41°17′S 174°46′E',
    region: 'Oceanic Drift',
    volatility: '24 – 48+ Hours',
    description: 'Floating amber matured by decades of sea salt and sunlight. Binds the entire composition to human skin with a warm, intimate, magnetic resonance.',
    olfactoryFamily: 'Marine Animalic Fixative',
    concentration: '7.3% of total concentrate',
    iconName: 'Droplets',
    tag: 'SKIN ALCHEMY',
    accentHue: '#adb5bd'
  }
];

export const BOTTLE_CALLOUTS: BottleCallout[] = [
  {
    angle: 0,
    title: 'COLD BERGAMOT GLOW',
    subtitle: 'Calabria, Italy — 34% Top Flash',
    percentage: '34%',
    origin: 'Reggio Calabria',
    description: 'Zesty, mineral hesperidic opening that sparkles in cold evening air.',
    position: 'right'
  },
  {
    angle: 90,
    title: 'SMOKED CYPRESS & RESIN',
    subtitle: 'Luberon, France — Heart Distillate',
    percentage: '28%',
    origin: 'French Riviera Valleys',
    description: 'Charred pine needles and sacred frankincense forming a mysterious silhouette.',
    position: 'left'
  },
  {
    angle: 180,
    title: 'HEAVYWEIGHT LEADED GLASS',
    subtitle: '480g Flacon with Magnetic Cap',
    percentage: '100%',
    origin: 'Normandy Glass Atelier',
    description: 'Architectural geometry inspired by brutalist monuments and vintage apothecary decanters.',
    position: 'right'
  },
  {
    angle: 270,
    title: 'MYSORE SANDALWOOD ANCHOR',
    subtitle: 'Karnataka — 18+ Hour Skin Sillage',
    percentage: '38%',
    origin: 'Aged Sandalwood Reserves',
    description: 'Rich lactonic warmth and ambergris fixatives that outlast the night.',
    position: 'left'
  }
];

export const BENTO_BOX_ITEMS: BentoBoxItem[] = [
  {
    id: 'item-1',
    title: 'THE QUARTERLY 50ML EXTRAIT',
    subtitle: 'Maison numbered archive edition',
    tag: 'CENTRAL PIECE',
    description: 'Hand-filled at 32% pure perfume concentration. Macerated for 180 days in temperature-controlled oak casks.',
    dimensions: '50ml / 1.7 FL. OZ.',
    gridSpan: 'col-span-12 lg:col-span-8',
    detailKey: 'Macerated 6 Months',
    badge: 'Core Flacon'
  },
  {
    id: 'item-2',
    title: '3X 5ML BLIND LABORATORY VIALS',
    subtitle: 'Unreleased formulations in development',
    tag: 'EXCLUSIVE ACCESS',
    description: 'Test next season’s experimental accords before public formulation. Vote on notes directly with the Master Nose.',
    dimensions: '3 × 5ml Lab Samples',
    gridSpan: 'col-span-12 sm:col-span-6 lg:col-span-4',
    detailKey: 'Secret Vault Batches',
    badge: 'Laboratory Exclusives'
  },
  {
    id: 'item-3',
    title: 'POROUS CERAMIC SCENT STONE',
    subtitle: 'Hand-pressed in Limoges, France',
    tag: 'ATMOSPHERIC OBJECT',
    description: 'Diffuses three drops for up to two weeks across your work desk, bedside table, or leather luggage without heat or electricity.',
    dimensions: '85mm Hand-Pressed Bisque',
    gridSpan: 'col-span-12 sm:col-span-6 lg:col-span-4',
    detailKey: 'Zero-Heat Diffusion',
    badge: 'Artisan Object'
  },
  {
    id: 'item-4',
    title: 'LETTERPRESSED BOTANICAL MONOGRAPH',
    subtitle: 'Cotton rag paper with origin coordinates',
    tag: 'ARCHIVE PRINT',
    description: 'An editorial art journal revealing the harvest stories, gas-chromatography charts, and poetry behind every active harvest.',
    dimensions: '32-page Monograph (FSC Certified)',
    gridSpan: 'col-span-12 lg:col-span-8',
    detailKey: 'Collector Documentation',
    badge: 'Signed & Numbered'
  }
];

export const REVIEWS_COLLECTION: ReviewItem[] = [
  {
    id: 'rev-1',
    author: 'Elena Rostova',
    roleOrLocation: 'Perfume Curator, Paris',
    publication: 'Le Monde Olfactif',
    quote: 'A rare masterpiece of restraint. Fumée de Cyprès does not scream for attention; it creates an inescapable gravitational pull.',
    fragrancePicked: 'Fumée de Cyprès (Extrait)',
    rating: 5,
    longevityVerdict: '18 hours on skin / 4 days on cashmere',
    date: 'February 2026'
  },
  {
    id: 'rev-2',
    author: 'Julian Vance',
    roleOrLocation: 'Creative Director, London',
    publication: 'Wallpaper* Magazine',
    quote: 'The bottle alone is an architectural monument. The juice inside is cold smoke, church stone, and rain-soaked woods. Unbelievable.',
    fragrancePicked: 'Noir Édition 01',
    rating: 5,
    longevityVerdict: 'Lasts from dusk till morning coffee',
    date: 'January 2026'
  },
  {
    id: 'rev-3',
    author: 'Siddharth M.',
    roleOrLocation: 'Collector, Tokyo / Singapore',
    quote: 'I own over 140 niche fragrances. Santal Eclipse instantly claimed a permanent top three spot. The creamy violet-sandalwood drydown is transcendent.',
    fragrancePicked: 'Santal Eclipse',
    rating: 5,
    longevityVerdict: '16+ hours guaranteed',
    date: 'March 2026'
  },
  {
    id: 'rev-4',
    author: 'Camille Dubois',
    roleOrLocation: 'Editorial Stylist, New York',
    publication: 'Dazed Beauty',
    quote: 'Not a perfume for people who want to blend in. It smells like a 35mm film still shot in midnight mist. Everyone asks what I am wearing.',
    fragrancePicked: 'Néroli Obscur',
    rating: 5,
    longevityVerdict: '14 hours with magnetic sillage',
    date: 'February 2026'
  },
  {
    id: 'rev-5',
    author: 'Marcus Lindqvist',
    roleOrLocation: 'Architect, Stockholm',
    quote: 'The subscription box experience feels like receiving a classified laboratory archive. The ceramic stone on my oak desk is sublime.',
    fragrancePicked: 'L’Abonnement Olfactif',
    rating: 5,
    longevityVerdict: 'Exceptional extraction quality',
    date: 'January 2026'
  },
  {
    id: 'rev-6',
    author: 'Amara Chen',
    roleOrLocation: 'Design Critic, Berlin',
    publication: 'Aesthetica',
    quote: 'Aura Noir proves that modern luxury is about slowness, high concentration, and refusing to compromise on raw resin harvesting.',
    fragrancePicked: 'Ambre Solitaire',
    rating: 5,
    longevityVerdict: '20 hours on pulse points',
    date: 'March 2026'
  }
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    title: 'YOUR ATMOSPHERIC SANCTUARY',
    subtitle: 'Where does your mind naturally seek shelter when the city falls silent?',
    category: 'ATMOSPHERE',
    options: [
      {
        id: 'opt-1a',
        label: 'Misty Alpine Pine Grove at Dusk',
        description: 'Cold needles, fog rising from damp loam, woodsmoke drifting from a distant stone hearth.',
        moodTag: 'BROODING & WOODSY',
        visualTone: 'slate',
        matchedFragranceId: 'noir-01-fumee-de-cypres'
      },
      {
        id: 'opt-1b',
        label: 'A Private Library with Cashmere Blankets',
        description: 'Aged parchment, polished walnut desks, soft candle wax, and gentle evening jazz.',
        moodTag: 'LACTONIC & COMFORTING',
        visualTone: 'purple',
        matchedFragranceId: 'santal-eclipse'
      },
      {
        id: 'opt-1c',
        label: 'Limestone Cliffs Over Dark Waves',
        description: 'Salty ocean spray, wild coastal orange blossoms crushed against wet basalt stones.',
        moodTag: 'MINERAL & SALINE',
        visualTone: 'emerald',
        matchedFragranceId: 'neroli-obscur'
      },
      {
        id: 'opt-1d',
        label: 'A Velvet Salon of Molten Resins',
        description: 'Bourbon vanilla pods, glowing ember coals, antique leather armchairs, and rich tobacco.',
        moodTag: 'SENSUAL & WARM',
        visualTone: 'amber',
        matchedFragranceId: 'ambre-solitaire'
      }
    ]
  },
  {
    id: 2,
    title: 'DESIRED PROJECTION & SILLAGE',
    subtitle: 'How do you want your olfactory signature to interact with space and others?',
    category: 'PRESENCE',
    options: [
      {
        id: 'opt-2a',
        label: 'Intimate Skin Scent (Private Secret)',
        description: 'Discovered only upon leaning close — an intimate whisper meant for lovers and confidants.',
        moodTag: 'SKIN CONTACT ONLY',
        visualTone: 'neutral',
        matchedFragranceId: 'santal-eclipse'
      },
      {
        id: 'opt-2b',
        label: 'Magnetic Halo (Arm’s Length)',
        description: 'Creates a hypnotic 3-foot aura that trails behind you like silk in the breeze.',
        moodTag: 'ELEGANT TRAIL',
        visualTone: 'gold',
        matchedFragranceId: 'neroli-obscur'
      },
      {
        id: 'opt-2c',
        label: 'Profound Extrait (Room Gravitation)',
        description: 'Commanding, cinematic presence that lingers in the elevator minutes after you depart.',
        moodTag: 'UNMISTAKABLE STATURE',
        visualTone: 'noir',
        matchedFragranceId: 'noir-01-fumee-de-cypres'
      }
    ]
  },
  {
    id: 3,
    title: 'DOMINANT ACCORD PREFERENCE',
    subtitle: 'Which raw element stirs your sensory memory most intensely?',
    category: 'NOTE FAMILIES',
    options: [
      {
        id: 'opt-3a',
        label: 'Charred Conifers & Sacred Incense Resins',
        description: 'French cypress, frankincense tears, cold bergamot, and aged Mysore sandalwood.',
        moodTag: 'SMOKE & WOODS',
        visualTone: 'gold',
        matchedFragranceId: 'noir-01-fumee-de-cypres'
      },
      {
        id: 'opt-3b',
        label: 'Crushed Green Leaves, Fig & Powdery Violet',
        description: 'Lactonic Australian sandalwood, black violet, orris concrete, and fresh morning cedar.',
        moodTag: 'GREEN & VELVET',
        visualTone: 'purple',
        matchedFragranceId: 'santal-eclipse'
      },
      {
        id: 'opt-3c',
        label: 'Bitter Orange Blossom, Slate & Sea Salt',
        description: 'Solar Tunisian neroli, oceanic mineral salinity, olibanum, and charred vetiver.',
        moodTag: 'SOLAR FLORAL & PETRICHOR',
        visualTone: 'emerald',
        matchedFragranceId: 'neroli-obscur'
      },
      {
        id: 'opt-3d',
        label: 'Golden Cistus Labdanum, Vanilla & Dark Tobacco',
        description: 'Madagascan vanilla beans, Spanish labdanum resin, sweet davana, and smoky patchouli.',
        moodTag: 'BALSAMIC RESIN',
        visualTone: 'amber',
        matchedFragranceId: 'ambre-solitaire'
      }
    ]
  },
  {
    id: 4,
    title: 'THE WEARING RITUAL',
    subtitle: 'When will this formulation accompany you most frequently?',
    category: 'RITUAL',
    options: [
      {
        id: 'opt-4a',
        label: 'Midnight Solitude & Nocturnal Gatherings',
        description: 'Late night gallery openings, dimly lit jazz rooms, and solitary contemplative walks.',
        moodTag: 'NIGHTFALL EXCLUSIVE',
        visualTone: 'noir',
        matchedFragranceId: 'noir-01-fumee-de-cypres'
      },
      {
        id: 'opt-4b',
        label: 'Daily Signature for Creative Expression',
        description: 'From studio mornings to evening client dinners with seamless transmutation.',
        moodTag: 'TIMELESS ALL-DAY',
        visualTone: 'gold',
        matchedFragranceId: 'santal-eclipse'
      },
      {
        id: 'opt-4c',
        label: 'Dramatic Coastal & Seasonal Escapes',
        description: 'Travels across oceans, spring breezes, sun-baked stone, and high-altitude sanctuaries.',
        moodTag: 'EXPEDITIONS',
        visualTone: 'emerald',
        matchedFragranceId: 'neroli-obscur'
      }
    ]
  }
];
