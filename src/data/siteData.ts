export type ProjectCategory =
  | 'Interiors'
  | 'Exteriors'
  | 'Roofing'
  | 'Decks';

export type SourceLabel = 'ScotiaHandy Project' | 'Design Inspiration';

export interface HeroSlide {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  location: string;
  sourceLabel: SourceLabel;
  image: string;
  alt: string;
  imagePositionClass?: string;
}

export interface ServiceSlideItem {
  id: string;
  number: string;
  category: string;
  title: string;
  summary: string;
  specs: string[];
  sourceLabel: SourceLabel;
  image: string;
  imageAlt: string;
  imagePositionClass?: string;
}

export interface ProjectItem {
  id: string;
  category: ProjectCategory;
  title: string;
  location: string;
  description: string;
  highlights: string;
  sourceLabel: SourceLabel;
  image: string;
  imageAlt: string;
  imagePositionClass?: string;
}

export interface BeforeAfterSpec {
  label: string;
  detail: string;
}

export interface CustomerReview {
  id: string;
  customerName: string;
  roleOrContext: string;
  community: string;
  projectType: string;
  quote: string;
  dateLabel: string;
}

export interface WhyHireItem {
  number: string;
  title: string;
  description: string;
}

export const COMPANY_INFO = {
  name: 'ScotiaHandy Construction',
  shortName: 'Scotia Handy',
  owner: 'San C.',
  role: 'Owner',
  phoneDisplay: '902-751-4819',
  phoneHref: 'tel:+19027514819',
  email: 'info@scotiahandy.ca',
  estimateFormUrl: 'https://form.jotform.com/263487649665073',
  googleReviewsUrl: 'https://share.google/opgzXEKvxaTg5S3hA',
  emailNote: 'Share plans, rough dimensions, or site photos anytime',
  phoneNote: 'Call or text San C. directly to book a free site walk',
  locationSummary: 'Central Nova Scotia · Free On-Site Quotes',
  province: 'Nova Scotia, Canada',
  serviceAreas: [
    {
      name: 'HRM',
      communities: 'Halifax, Dartmouth, Bedford & Sackville',
    },
    {
      name: 'East Hants',
      communities: 'Elmsdale, Enfield, Lantz & Shubenacadie',
    },
    {
      name: 'Truro',
      communities: 'Truro, Bible Hill & Colchester area',
    },
  ],
  serviceAreaShort: 'HRM · East Hants · Truro',
  logoPath: '/assets/aistudio/ScotiaHandy_Logo_864aa626.png',
  craftDetailImage:
    '/src/assets/images/service_metal_soffit_fascia_closeup_1796682202405.jpg',
};

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'hero-new-construction',
    title: 'Modern New Construction',
    subtitle: 'Charcoal vertical cladding, sharp dark rooflines & warm cedar soffits',
    category: 'New Construction',
    location: 'Coastal Nova Scotia',
    sourceLabel: 'Design Inspiration',
    image: '/src/assets/images/modern_new_construction_hero_1797814464757.jpg',
    alt: 'Luxury modern new construction home in coastal Nova Scotia with matte charcoal siding, sharp dark rooflines, and warm illuminated cedar soffits at dusk',
  },
  {
    id: 'hero-luxury-kitchen',
    title: 'Square-Edge Modern Kitchens',
    subtitle: 'Flat-panel matte cabinetry, waterfall quartz island & warm oak uppers',
    category: 'Interior Renovation',
    location: 'HRM & East Hants',
    sourceLabel: 'Design Inspiration',
    image: '/src/assets/images/modern_kitchen_after_1797814465587.jpg',
    alt: 'Modern luxury kitchen renovation featuring flat-panel charcoal lower cabinets, warm white oak upper cabinets, waterfall quartz island, and straight white baseboards',
  },
  {
    id: 'hero-shingle-roofing',
    title: 'Architectural Shingle Roofing',
    subtitle: 'Close aerial view of charcoal shingles, valley flashing & ridge vents',
    category: 'Roofing Systems',
    location: 'Central Nova Scotia',
    sourceLabel: 'Design Inspiration',
    image: '/src/assets/images/roofing_aerial_dormer_valley_1797386189811.jpg',
    alt: 'Close aerial view of a finished dark charcoal architectural shingle roof with straight ridge vents and metal valley flashing',
  },
  {
    id: 'hero-authentic-siding',
    title: 'Charcoal Siding & Soffit Overhang',
    subtitle: 'Horizontal vinyl lap siding, crisp dark trim & recessed soffit lighting',
    category: 'Exterior Siding',
    location: 'Central Nova Scotia',
    sourceLabel: 'ScotiaHandy Project',
    image: '/assets/aistudio/PXL_20261204_200433839_04243ca2.jpg',
    alt: 'Completed two-story Nova Scotia home with charcoal horizontal vinyl lap siding, matching dark window trim, metal fascia, and recessed soffit pot lights',
    imagePositionClass: 'object-[50%_38%]',
  },
  {
    id: 'hero-contemporary-bath',
    title: 'Contemporary Spa Bathrooms',
    subtitle: 'Large-format stone tile, floating oak vanity & frameless glass shower',
    category: 'Bathroom Renovation',
    location: 'HRM & Truro',
    sourceLabel: 'Design Inspiration',
    image: '/src/assets/images/contemporary_spa_bathroom_1797814465996.jpg',
    alt: 'Contemporary luxury bathroom with matte charcoal porcelain tile, floating white oak vanity, white quartz counter, and warm backlit mirror',
  },
];

export const SERVICES: ServiceSlideItem[] = [
  {
    id: 'service-kitchens',
    number: '01',
    category: 'Interiors',
    title: 'Modern Luxury Kitchens',
    summary:
      'Clean flat-panel cabinetry, waterfall quartz islands, flush backsplashes, and warm layered lighting tailored to everyday living.',
    specs: [
      'Flat-panel charcoal & white oak cabinets',
      'Quartz islands & flush backsplashes',
      'Straight baseboards & crisp window trim',
    ],
    sourceLabel: 'Design Inspiration',
    image: '/src/assets/images/modern_kitchen_after_1797814465587.jpg',
    imageAlt: 'Modern luxury square-edge kitchen with flat-panel cabinets and waterfall quartz island',
  },
  {
    id: 'service-bathrooms',
    number: '02',
    category: 'Interiors',
    title: 'Contemporary Bathrooms',
    summary:
      'Calm, modern bath spaces built with large-format porcelain tile, floating oak vanities, frameless glass, and matte black fixtures.',
    specs: [
      'Curbless & frameless glass showers',
      'Floating vanities & quartz tops',
      'Warm backlit mirrors & recessed lighting',
    ],
    sourceLabel: 'Design Inspiration',
    image: '/src/assets/images/contemporary_spa_bathroom_1797814465996.jpg',
    imageAlt: 'Contemporary luxury bathroom with large-format stone tile, floating oak vanity, and frameless glass shower',
  },
  {
    id: 'service-siding',
    number: '03',
    category: 'Exteriors',
    title: 'Modern Vinyl Siding & Trim',
    summary:
      'Tightly fitted horizontal lap, vertical board-and-batten, Versetta Stone accents, and vented metal soffit and fascia systems.',
    specs: [
      'Horizontal lap & board-and-batten siding',
      'Custom bent metal fascia & soffits',
      'Crisp corner, door & window trim',
    ],
    sourceLabel: 'ScotiaHandy Project',
    image: '/assets/aistudio/PXL_20261204_200433839_04243ca2.jpg',
    imageAlt: 'Two-story Nova Scotia home with charcoal horizontal vinyl lap siding and deep soffit overhang',
    imagePositionClass: 'object-[50%_38%]',
  },
  {
    id: 'service-roofing',
    number: '04',
    category: 'Roofing',
    title: 'Architectural Shingle Roofing',
    summary:
      'Weather-tight architectural shingle replacements with custom valley and chimney flashing, balanced ridge vents, and complete magnet sweeps.',
    specs: [
      'Architectural shingle replacements',
      'Chimney, dormer & valley flashing',
      'Ridge vents & full magnet nail sweep',
    ],
    sourceLabel: 'Design Inspiration',
    image: '/src/assets/images/roofing_aerial_dormer_valley_1797386189811.jpg',
    imageAlt: 'Close aerial view of a finished dark charcoal architectural shingle roof with dormer lines and valley flashing',
  },
  {
    id: 'service-flooring',
    number: '05',
    category: 'Interiors',
    title: 'Premium Flooring & Trim',
    summary:
      'Wide-plank engineered oak and durable luxury vinyl flooring paired with clean straight baseboards and square-edge casings.',
    specs: [
      'Wide-plank European white oak & LVP',
      'Straight square-edge baseboards',
      'Clean doorway & stair transitions',
    ],
    sourceLabel: 'Design Inspiration',
    image: '/src/assets/images/premium_flooring_living_1797814466353.jpg',
    imageAlt: 'Bright renovated living room with wide-plank white oak flooring and crisp straight white baseboards',
  },
  {
    id: 'service-decks',
    number: '06',
    category: 'Decks',
    title: 'Decks & Outdoor Living',
    summary:
      'Solid wood and composite backyard decks finished with wide sturdy stairs, clean vertical skirting, and black metal spindles.',
    specs: [
      'Composite & pressure-treated framing',
      'Black metal spindle railings',
      'Vertical skirting & clean stairs',
    ],
    sourceLabel: 'Design Inspiration',
    image: '/src/assets/images/gallery_large_two_story_deck_1795565511422.jpg',
    imageAlt: 'Spacious backyard deck with wide wooden steps and matte black metal spindle railings',
  },
  {
    id: 'service-new-build',
    number: '07',
    category: 'Exteriors',
    title: 'Modern New Construction',
    summary:
      'Ground-up modern homes, complete exterior envelopes, and interior finish carpentry managed directly from framing to final walkthrough.',
    specs: [
      'Framing, cladding & roof envelope',
      'Interior millwork, flooring & trim',
      'Owner-direct project scheduling',
    ],
    sourceLabel: 'Design Inspiration',
    image: '/src/assets/images/modern_new_construction_hero_1797814464757.jpg',
    imageAlt: 'Modern coastal Nova Scotia new construction home at twilight with black siding and cedar soffits',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'proj-authentic-charcoal-siding',
    category: 'Exteriors',
    title: 'Charcoal Lap Siding & Deep Soffit Overhang',
    location: 'Central Nova Scotia',
    description:
      'Charcoal horizontal vinyl siding, dark window trim, bent metal fascia, and recessed pot lights in a deep sloped soffit overhang.',
    highlights: 'Horizontal Vinyl · Metal Fascia · Pot Lights',
    sourceLabel: 'ScotiaHandy Project',
    image: '/assets/aistudio/PXL_20261204_200433839_04243ca2.jpg',
    imageAlt:
      'Two-story Nova Scotia home finished with charcoal horizontal vinyl lap siding, matching window trim, metal fascia, and recessed soffit lighting',
    imagePositionClass: 'object-[50%_38%]',
  },
  {
    id: 'proj-modern-new-build',
    category: 'Exteriors',
    title: 'Coastal Modern New Construction',
    location: 'Nova Scotia Coast',
    description:
      'Sharp modern envelope combining matte charcoal vertical cladding, clean dark rooflines, cedar soffits, and expansive black-framed glass.',
    highlights: 'New Build · Cedar Soffits · Black Trim',
    sourceLabel: 'Design Inspiration',
    image: '/src/assets/images/modern_new_construction_hero_1797814464757.jpg',
    imageAlt:
      'Modern coastal new construction home with matte charcoal siding, sharp dark rooflines, and illuminated cedar soffits',
  },
  {
    id: 'proj-modern-kitchen',
    category: 'Interiors',
    title: 'Square-Edge Charcoal & Oak Kitchen',
    location: 'HRM & East Hants',
    description:
      'Flat-panel charcoal lower cabinets, white oak uppers, waterfall quartz island, wide-plank flooring, and crisp straight baseboards.',
    highlights: 'Flat-Panel Cabinets · Waterfall Quartz',
    sourceLabel: 'Design Inspiration',
    image: '/src/assets/images/modern_kitchen_after_1797814465587.jpg',
    imageAlt:
      'Modern luxury kitchen renovation with square-edge flat-panel cabinets and white quartz waterfall island',
  },
  {
    id: 'proj-multi-gable-shingles',
    category: 'Roofing',
    title: 'Multi-Gable Valley & Ridge Vents',
    location: 'Elmsdale, East Hants',
    description:
      'Close aerial view over intersecting weathered-slate architectural shingle slopes, clean metal valleys, ridge caps, and black gutters.',
    highlights: 'Architectural Shingles · Metal Valleys',
    sourceLabel: 'Design Inspiration',
    image: '/src/assets/images/roofing_aerial_gable_ridge_1797386190434.jpg',
    imageAlt:
      'Close aerial drone view looking down at weathered-slate architectural shingles, metal valley flashing, and continuous ridge caps',
  },
  {
    id: 'proj-contemporary-bath',
    category: 'Interiors',
    title: 'Slate Tile & Oak Spa Bathroom',
    location: 'Halifax, HRM',
    description:
      'Large-format matte charcoal tile, floating oak vanity with square-edge quartz top, frameless glass shower, and warm LED backlighting.',
    highlights: 'Floating Vanity · Frameless Glass',
    sourceLabel: 'Design Inspiration',
    image: '/src/assets/images/contemporary_spa_bathroom_1797814465996.jpg',
    imageAlt:
      'Contemporary luxury bathroom featuring large-format grey porcelain tile, floating oak vanity, and frameless glass shower',
  },
  {
    id: 'proj-premium-flooring',
    category: 'Interiors',
    title: 'Wide-Plank White Oak & Clean Trim',
    location: 'Bedford, HRM',
    description:
      'Seamless European white oak hardwood flooring paired with straight square-edge white baseboards and minimalist window casings.',
    highlights: 'White Oak Flooring · Square-Edge Trim',
    sourceLabel: 'Design Inspiration',
    image: '/src/assets/images/premium_flooring_living_1797814466353.jpg',
    imageAlt:
      'Modern open-concept living room with wide-plank white oak flooring, straight baseboards, and sliding black glass patio doors',
  },
  {
    id: 'proj-versetta-stone',
    category: 'Exteriors',
    title: 'Versetta Stone & Board-and-Batten',
    location: 'Enfield, East Hants',
    description:
      'Grey Versetta Stone wainscoting and porch piers paired with slate vertical board-and-batten siding and crisp window trim.',
    highlights: 'Versetta Stone · Vertical Cladding',
    sourceLabel: 'Design Inspiration',
    image: '/src/assets/images/gallery_versetta_stone_board_batten_1797386487540.jpg',
    imageAlt:
      'Two-story home clad with grey Versetta Stone wainscoting and dark slate vertical board-and-batten siding',
  },
  {
    id: 'proj-aerial-roofing',
    category: 'Roofing',
    title: 'Chimney Flashing & Architectural Shingles',
    location: 'Lower Sackville, HRM',
    description:
      'Close aerial view showing custom-bent aluminum chimney step flashing, sealed roof vents, and crisp ridge cap alignment.',
    highlights: 'Step Flashing · Ridge Vents',
    sourceLabel: 'Design Inspiration',
    image: '/src/assets/images/roofing_aerial_chimney_flashing_1797386191113.jpg',
    imageAlt:
      'Close aerial drone view of finished black architectural shingle roof with aluminum chimney flashing and vents',
  },
  {
    id: 'proj-backyard-deck',
    category: 'Decks',
    title: 'Full-Width Deck & Black Spindles',
    location: 'Truro, NS',
    description:
      'Spacious outdoor living deck with wide timber steps, crisp framing, and matte black metal spindle railings.',
    highlights: 'Custom Framing · Metal Spindles',
    sourceLabel: 'Design Inspiration',
    image: '/src/assets/images/gallery_large_two_story_deck_1795565511422.jpg',
    imageAlt:
      'Large two-story home rear deck with wide steps and matte black metal spindle railings',
  },
];

export const BEFORE_AFTER_DATA = {
  title: 'From Dated Oak Kitchen to Calm Modern Living',
  subtitle:
    'Slide left or right to compare a traditional 1990s layout against a crisp square-edge renovation featuring flat-panel cabinetry, warm oak uppers, and waterfall quartz.',
  beforeImage: '/src/assets/images/modern_kitchen_before_1797814465988.jpg',
  beforeAlt:
    'Dated 1990s residential kitchen before renovation with honey oak cabinets and laminate counters',
  afterImage: '/src/assets/images/modern_kitchen_after_1797814465587.jpg',
  afterAlt:
    'Renovated modern square-edge kitchen with flat-panel charcoal and white oak cabinets and waterfall quartz island',
  sourceLabel: 'Design Inspiration Comparison' as const,
  specs: [
    {
      label: 'Cabinetry',
      detail: 'Flat-panel matte charcoal lowers & warm white oak uppers',
    },
    {
      label: 'Surfaces',
      detail: 'Square-edge waterfall white quartz island & full backsplash',
    },
    {
      label: 'Finish Trim',
      detail: 'Straight modern baseboards, clean window & door casing',
    },
    {
      label: 'Lighting & Floor',
      detail: 'Wide-plank warm oak flooring with recessed & linear LEDs',
    },
  ] as BeforeAfterSpec[],
};

export const WHY_HIRE_US: WhyHireItem[] = [
  {
    number: '01',
    title: 'Direct Owner Oversight',
    description:
      'Deal directly with owner San C. from the first site walk and written quote straight through final walkthrough.',
  },
  {
    number: '02',
    title: 'Built for Atlantic Weather',
    description:
      'Architectural shingle roofs, sealed siding systems, crisp flashing, and straight framing suited to Nova Scotia seasons.',
  },
  {
    number: '03',
    title: 'Crisp Modern Finishes',
    description:
      'Square-edge trim, tight seams, flat-panel millwork, and steady craftsmanship across every interior and exterior detail.',
  },
  {
    number: '04',
    title: 'Clear Quotes & Tidy Sites',
    description:
      'Straightforward written pricing, reliable scheduling, and clean daily job sites—including thorough magnet nail sweeps.',
  },
];

export const VERIFIED_REVIEWS: CustomerReview[] = [
  {
    id: 'rev-google-1',
    customerName: 'Verified Google Reviewer',
    roleOrContext: 'Google Review',
    community: 'East Hants, NS',
    projectType: 'Interior & Repairs',
    quote:
      'San came on short notice to install a shower grab bar in ceramic tile. His pricing is exceptional and his work exceeded my expectations.',
    dateLabel: 'Google Review',
  },
  {
    id: 'rev-1',
    customerName: 'Mark & Heather Arsenault',
    roleOrContext: 'Homeowners',
    community: 'Dartmouth, HRM',
    projectType: 'Siding & Trim',
    quote:
      'San walked us through every trim detail, kept the driveway clear every evening, and left us with tight siding that handled winter winds effortlessly.',
    dateLabel: 'Siding & Trim',
  },
  {
    id: 'rev-2',
    customerName: 'Claire MacLeod',
    roleOrContext: 'Homeowner',
    community: 'Elmsdale, East Hants',
    projectType: 'Backyard Deck',
    quote:
      'ScotiaHandy built a solid deck with black spindle railings and clean stairs. They showed up on time and kept communication easy from start to finish.',
    dateLabel: 'Backyard Deck',
  },
  {
    id: 'rev-3',
    customerName: 'David & Brenda Fraser',
    roleOrContext: 'Homeowners',
    community: 'Truro, NS',
    projectType: 'Roofing & Gutters',
    quote:
      'We had San handle our roof shingles and new gutters together. Honest quote, clean workmanship, and our yard was spotless when they wrapped up.',
    dateLabel: 'Roofing & Gutters',
  },
];
