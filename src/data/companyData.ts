export interface ContactNumber {
  id: string;
  label: string;
  display: string;
  tel: string;
  whatsapp: string;
  desk: string;
}

export type ServiceCategory =
  | 'All Trades'
  | 'Structure & Shell'
  | 'MEP & Protection'
  | 'Exterior & Grounds';

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  category: Exclude<ServiceCategory, 'All Trades'>;
  shortSummary: string;
  image?: string;
  imageAlt?: string;
  blueprintVariant?: 'plumbing' | 'fencing';
  featuredSpan?: boolean;
  deliverables: string[];
  materialSpec: string;
  typicalTimeline: string;
}

export interface ProjectCaseStudy {
  id: string;
  index: string;
  title: string;
  location: string;
  tradesIncluded: string[];
  areaMetric: string;
  durationMetric: string;
  outcomeSummary: string;
}

export const COMPANY_NAME = 'Rusty-Raju-Brixon';
export const COMPANY_EMAIL = 'rustyraju44@gmail.com';

export const CONTACT_NUMBERS: ContactNumber[] = [
  {
    id: 'primary',
    label: 'Raju',
    display: '+91 89730 32916',
    tel: '+918973032916',
    whatsapp: '918973032916',
    desk: 'Owner & Engineer',
  },
  {
    id: 'structural',
    label: 'Dharun',
    display: '+91 77087 72027',
    tel: '+917708772027',
    whatsapp: '917708772027',
    desk: 'Enquiry',
  },
  {
    id: 'finishing',
    label: 'Giridharan',
    display: '+91 75986 34980',
    tel: '+917598634980',
    whatsapp: '917598634980',
    desk: 'Mechanical & Supervisor',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'building-construction',
    index: '01',
    title: 'Building Construction',
    category: 'Structure & Shell',
    shortSummary:
      'End-to-end RCC structural framing, precision brickwork, lintels, roofing slabs, and turnkey residential or commercial builds.',
    image: '/src/assets/images/hero_building_construction_1797277339045.jpg',
    imageAlt:
      'Multi-storey bespoke concrete and brick building construction with structural scaffolding at golden hour',
    featuredSpan: true,
    deliverables: [
      'Excavation, PCC bed, isolated & combined footing foundations',
      'Fe-550D TMT reinforcement & M25 grade concrete column-beam framing',
      'Laser-plumbed chamber brick & AAC block masonry with curing schedule',
      'Weather-course screed, parapet walls, and architectural elevations',
    ],
    materialSpec: 'IS-456 Concrete Mix · Fe-550D TMT Steel · OPC 53 Grade Cement',
    typicalTimeline: '4–11 months (turnkey scope)',
  },
  {
    id: 'water-proofing',
    index: '02',
    title: 'Water Proofing',
    category: 'MEP & Protection',
    shortSummary:
      'Multi-coat elastomeric terrace membranes, sunken bathroom sealing, basement crystalline barriers, and structural crack injection.',
    image: '/src/assets/images/service_waterproofing_1797277338819.jpg',
    imageAlt:
      'Flat architectural concrete terrace sealed with dark elastomeric waterproofing membrane and stainless drainage',
    deliverables: [
      'Open terrace PU & fiber-reinforced elastomeric waterproofing coatings',
      'Sunken slab, wet-area, and overhead tank food-grade epoxy sealing',
      'Non-shrink polyurethane pressure grouting for hairline & active leaks',
      '72-hour flood-test verification prior to tile or screed handover',
    ],
    materialSpec: 'Two-Component Polymeric & PU Membrane · Fiber Mesh Reinforcement',
    typicalTimeline: '3–10 days per structure',
  },
  {
    id: 'grill-work',
    index: '03',
    title: 'Grill Work',
    category: 'Structure & Shell',
    shortSummary:
      'Custom mild-steel & wrought-iron safety window grills, architectural balcony railings, staircases, and heavy driveway gates.',
    image: '/src/assets/images/service_grill_fencing_1797277338793.jpg',
    imageAlt:
      'Matte charcoal geometric wrought-iron security gate and steel fencing mounted between stone pillars',
    deliverables: [
      'Flush-fit & box-section MS window security grills with clean TIG welds',
      'Modern horizontal bar, laser-cut panel & heritage balcony railings',
      'Sliding and swing automated-ready main entrance compound gates',
      'Zinc-chromate red oxide priming with polyurethane matte topcoat',
    ],
    materialSpec: 'Jindal / Tata MS Bright Bars & Hollow Sections · Epoxy Primer',
    typicalTimeline: '5–14 days fabrication & fitment',
  },
  {
    id: 'painting',
    index: '04',
    title: 'Painting',
    category: 'Exterior & Grounds',
    shortSummary:
      'Flawless two-coat acrylic putty leveling, royal matte interior emulsions, weather-shield exteriors, and enamel trim finishes.',
    image: '/src/assets/images/service_painting_interior_1797277339379.jpg',
    imageAlt:
      'Minimalist luxury living room with freshly painted warm alabaster matte walls and crisp ceiling trim',
    deliverables: [
      'Surface scraping, damp-check, and double-coat white cement wall putty',
      'Zero-VOC washable matte & velvet interior architectural emulsions',
      'UV-resistant elastomeric exterior weatherproof facade coatings',
      'Satin wood polish and anti-rust enamel finishing on doors & frames',
    ],
    materialSpec: 'Low-VOC Washable Emulsions · Elastomeric Exterior Shield',
    typicalTimeline: '6–18 days depending on sq.ft',
  },
  {
    id: 'plumbing',
    index: '05',
    title: 'Plumbing',
    category: 'MEP & Protection',
    shortSummary:
      'Concealed hot-and-cold CPVC/PEX pressurized piping, concealed cisterns, rainwater harvesting, and precision drainage grading.',
    blueprintVariant: 'plumbing',
    deliverables: [
      'Zone-isolated CPVC hot/cold supply lines and SWR acoustic soil stacks',
      'Concealed wall-hung WC frames, diverters, and pressure-balanced valves',
      'Hydro-pneumatic pressure testing at 10 bar prior to wall concealment',
      'Roof rainwater filtration pits, inspection chambers, and sump piping',
    ],
    materialSpec: 'SDR-11 CPVC & Type-B UPVC · Brass Ball Manifold Isolation',
    typicalTimeline: '5–15 days rough-in & fit-out',
  },
  {
    id: 'electrical',
    index: '06',
    title: 'Electrical',
    category: 'MEP & Protection',
    shortSummary:
      'Concealed FRLS copper wiring, three-phase balanced distribution panels, surge protection, earthing pits, and architectural lighting.',
    image: '/src/assets/images/service_plumbing_electrical_1797277339554.jpg',
    imageAlt:
      'Precision-aligned copper plumbing manifolds and matte black electrical conduit distribution panel on concrete wall',
    deliverables: [
      'Load-calculated three-phase & single-phase concealed PVC conduit layout',
      'FRLS pure copper wiring with circuit-level MCB, RCCB & SPD protection',
      'Dedicated inverter, EV charger, and HVAC isolator sub-circuits',
      'Chemical copper earthing pits tested for sub-2-ohm ground resistance',
    ],
    materialSpec: '100% FRLS Electrolytic Copper · Type-C MCB & 30mA RCCB',
    typicalTimeline: '5–16 days wiring & panel commissioning',
  },
  {
    id: 'house-fencing',
    index: '07',
    title: 'House Fencing',
    category: 'Exterior & Grounds',
    shortSummary:
      'Perimeter compound fencing, powder-coated steel pickets, galvanized weld-mesh enclosures, masonry plinths, and boundary gates.',
    blueprintVariant: 'fencing',
    deliverables: [
      'Concrete plinth curbing with deep-anchored vertical steel posts',
      'Powder-coated architectural slat fencing & heavy-gauge GI chain-link',
      'Anti-climb security topping, privacy louvers, and pedestrian wicket gates',
      'Weather-sealed post caps and drainage weep slots along boundary lines',
    ],
    materialSpec: 'Hot-Dip Galvanized Steel & Powder-Coated Hollow Sections',
    typicalTimeline: '4–12 days per perimeter',
  },
  {
    id: 'turf-making',
    index: '08',
    title: 'Sports Turf Making & House Fencing',
    category: 'Exterior & Grounds',
    shortSummary:
      'Lush natural carpet grass lawns and UV-stabilized artificial turf courts with laser-leveled sub-base drainage and stone walkways.',
    image: '/src/assets/images/service_turf_landscape_1797277339361.jpg',
    imageAlt:
      'Lush emerald green residential turf lawn courtyard with grey basalt stepping stones and modern planters',
    featuredSpan: true,
    deliverables: [
      'Site grading, compacted crushed-stone sub-base, and geotextile fabric',
      'High-density UV-stabilized artificial turf or Mexican/Bermuda natural sod',
      'Perforated perimeter French drains preventing monsoon waterlogging',
      'Basalt stepping stones, cobble edging, and pop-up irrigation lines',
    ],
    materialSpec: '40mm Dual-Tone UV Turf / Root-Grown Sod · Geotextile Drainage',
    typicalTimeline: '3–8 days installation',
  },
];

export const PROJECT_CASE_STUDIES: ProjectCaseStudy[] = [
  {
    id: 'villa-turnkey',
    index: '01',
    title: 'Kovilpatti Cornerstone Residence',
    location: 'Residential Turnkey Build',
    tradesIncluded: ['Building Construction', 'Water Proofing', 'Plumbing', 'Electrical', 'Painting'],
    areaMetric: '3,850 sq.ft',
    durationMetric: '8.5 Months',
    outcomeSummary:
      'Complete ground-plus-one RCC structure delivered with concealed three-phase distribution, 10-bar tested CPVC manifolds, and elastomeric roof membrane.',
  },
  {
    id: 'estate-perimeter',
    index: '02',
    title: 'Velachery Garden Villa Grounds',
    location: 'Perimeter & Exterior Upgrade',
    tradesIncluded: ['House Fencing', 'Grill Work', 'Turf Making'],
    areaMetric: '6,200 sq.ft',
    durationMetric: '19 Days',
    outcomeSummary:
      'Replaced aging boundary walls with anchored powder-coated steel fencing, custom matte charcoal window grills, and a sub-drained emerald turf courtyard.',
  },
  {
    id: 'terrace-restoration',
    index: '03',
    title: 'Anna Nagar Heritage Block Restoration',
    location: 'Protection & Facade Renewal',
    tradesIncluded: ['Water Proofing', 'Painting', 'Plumbing'],
    areaMetric: '14,400 sq.ft',
    durationMetric: '26 Days',
    outcomeSummary:
      'Eliminated multi-year roof seepage via PU crack grouting and three-coat elastomeric sealing, followed by full exterior weather-shield repainting.',
  },
];

export const EXECUTION_PILLARS = [
  {
    step: '01',
    title: 'Site Inspection & Line-Item BOQ',
    detail:
      'We inspect levels, damp readings, electrical load, and boundary lines on site before issuing a transparent, itemized material and labor estimate.',
  },
  {
    step: '02',
    title: 'Synchronized Multi-Trade Sequencing',
    detail:
      'Civil masonry, concealed plumbing, electrical conduits, grill frames, waterproofing, painting, fencing, and turf work run on one coordinated schedule.',
  },
  {
    step: '03',
    title: 'Tested Handover & Single Accountability',
    detail:
      'Every slab flood-test, 10-bar pipe pressure check, earth resistance reading, and coat thickness is verified with you before final handover.',
  },
];
