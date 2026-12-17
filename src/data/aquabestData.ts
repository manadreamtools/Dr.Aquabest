export type Lang = 'en' | 'te';

export interface PurifierModel {
  id: string;
  name: string;
  nameTe: string;
  series: string;
  seriesTe: string;
  price: number;
  mrp: number;
  emiFrom: number;
  capacity: string;
  stages: string;
  stagesTe: string;
  highlights: string[];
  highlightsTe: string[];
  image: string;
  featured?: boolean;
}

export const DEALER_INFO = {
  brand: 'Dr. Aquabest',
  certification: 'ISO 9001:2015 Certified',
  dealerName: 'B. Rambabu',
  dealerRole: 'Authorized Sales & Services',
  dealerRoleTe: 'అధీకృత సేల్స్ & సర్వీసెస్',
  addressEn: 'Gandhi Bomma, Near Swatantra Park, Nellore - 524001',
  addressTe: 'గాంధీ బొమ్మ, స్వతంత్ర పార్క్ దగ్గర, నెల్లూరు - 524001',
  phoneDisplay: '7995226282',
  whatsappNumber: '917995226282',
  hoursEn: 'Mon – Sun · 9:00 AM – 8:30 PM',
  hoursTe: 'సోమ – ఆది · ఉదయం 9:00 – రాత్రి 8:30',
};

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${DEALER_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const PURIFIER_MODELS: PurifierModel[] = [
  {
    id: 'optim',
    name: 'Dr. Aquabest Optim',
    nameTe: 'Dr. Aquabest ఆప్టిమ్ (Optim)',
    series: 'Flagship · RO + UV + UF + Auto TDS',
    seriesTe: 'ఫ్లాగ్‌షిప్ · RO + UV + UF + Auto TDS',
    price: 15500,
    mrp: 19990,
    emiFrom: 1290,
    capacity: '12 Litres',
    stages: '8-Stage Zinc + Copper + Alkaline 3-in-1',
    stagesTe: '8-దశల జింక్ + కాపర్ + ఆల్కలైన్ 3-in-1',
    highlights: [
      'India’s #1 Auto TDS Controller (works up to 2000 PPM borewell water)',
      'Active Zinc + Copper + Alkaline 3-in-1 mineral enrichment cartridge',
      'Detachable transparent 12L food-grade storage tank with UV sterilizer',
    ],
    highlightsTe: [
      'India’s #1 Auto TDS టెక్నాలజీ (2000 PPM బోర్ నీటికైనా పర్ఫెక్ట్)',
      'జింక్ + కాపర్ + ఆల్కలైన్ 3-in-1 పోషకాల కాట్రిడ్జ్',
      '12 లీటర్ల ఫుడ్-గ్రేడ్ స్టోరేజ్ ట్యాంక్ మరియు UV స్టెరిలైజర్',
    ],
    image: '/src/assets/images/model_optim_studio_1797505887577.jpg',
    featured: true,
  },
  {
    id: 'alkaline-max',
    name: 'Dr. Aquabest Alkaline Max',
    nameTe: 'Dr. Aquabest ఆల్కలైన్ మాక్స్',
    series: 'Digital Display · RO + UV + Alkaline pH 8.5+',
    seriesTe: 'డిజిటల్ డిస్‌ప్లే · RO + UV + ఆల్కలైన్ pH 8.5+',
    price: 17900,
    mrp: 22900,
    emiFrom: 1490,
    capacity: '10 Litres',
    stages: '9-Stage Smart Digital TDS + Alkaline',
    stagesTe: '9-దశల స్మార్ట్ డిజిటల్ TDS + ఆల్కలైన్',
    highlights: [
      'Live Input & Output TDS digital display with filter replacement alert',
      'Maintains balanced pH 8.2–8.8 alkaline mineral drinking water',
      'Brushed stainless chassis with rapid 18 LPH purification pump',
    ],
    highlightsTe: [
      'లైవ్ ఇన్‌పుట్ & అవుట్‌పుట్ TDS డిజిటల్ డిస్‌ప్లే మరియు ఫిల్టర్ అలర్ట్',
      'సమతుల్యమైన pH 8.2–8.8 ఆల్కలైన్ మినరల్ త్రాగునీరు',
      'బ్రష్డ్ స్టీల్ బాడీ మరియు వేగవంతమైన 18 LPH ప్యూరిఫికేషన్',
    ],
    image: '/src/assets/images/model_alkaline_studio_1797505889023.jpg',
  },
  {
    id: 'mineral-copper',
    name: 'Dr. Aquabest Copper Active',
    nameTe: 'Dr. Aquabest కాపర్ యాక్టివ్',
    series: 'Family Essential · RO + UF + Copper + TDS',
    seriesTe: 'ఫ్యామిలీ ఎసెన్షియల్ · RO + UF + కాపర్ + TDS',
    price: 13500,
    mrp: 17500,
    emiFrom: 1125,
    capacity: '12 Litres',
    stages: '7-Stage Active Copper + Auto TDS',
    stagesTe: '7-దశల యాక్టివ్ కాపర్ + Auto TDS',
    highlights: [
      'Infuses bio-available copper ions for daily immunity & digestion',
      'Auto TDS adjuster preserves essential natural calcium & magnesium',
      'Wall-mount or countertop compact installation in 45 minutes',
    ],
    highlightsTe: [
      'రోగనిరోధక శక్తిని పెంచే స్వచ్ఛమైన కాపర్ పోషకాలు',
      'సహజ కాల్షియం & మెగ్నీషియం కాపాడే Auto TDS టెక్నాలజీ',
      '45 నిమిషాల్లో గోడకు లేదా కౌంటర్‌పై సులభమైన ఇన్‌స్టాలేషన్',
    ],
    image: '/src/assets/images/hero_purifier_kitchen_1797505884288.jpg',
  },
  {
    id: 'commercial-25',
    name: 'Dr. Aquabest Commercial 25 LPH',
    nameTe: 'Dr. Aquabest కమర్షియల్ 25 LPH',
    series: 'Heavy Duty · Stainless Steel 25–50 LPH',
    seriesTe: 'హెవీ డ్యూటీ · స్టెయిన్‌లెస్ స్టీల్ 25–50 LPH',
    price: 24500,
    mrp: 31000,
    emiFrom: 2040,
    capacity: '25 LPH Continuous',
    stages: '5-Stage Twin Membrane High-Flow RO',
    stagesTe: '5-దశల హై-ఫ్లో కమర్షియల్ RO సిస్టమ్',
    highlights: [
      'Built for Nellore clinics, schools, offices, and apartment blocks',
      'Dual analog pressure gauges with food-grade 304 stainless skid',
      'High-recovery membrane engineered for continuous daily operation',
    ],
    highlightsTe: [
      'నెల్లూరులోని క్లినిక్‌లు, స్కూల్స్, ఆఫీసులు మరియు అపార్ట్‌మెంట్ల కోసం',
      'డ్యూయల్ ప్రెజర్ గేజ్‌లు మరియు 304 స్టెయిన్‌లెస్ స్టీల్ ఫ్రేమ్',
      'నిరంతరాయంగా పనిచేసే హై-రికవరీ RO మెంబ్రేన్',
    ],
    image: '/src/assets/images/model_commercial_studio_1797505889263.jpg',
  },
];

export const NELLORE_WATER_PRESETS = [
  {
    id: 'borewell',
    labelEn: 'Nellore Borewell Water',
    labelTe: 'నెల్లూరు బోర్ నీరు',
    rawTds: 950,
    rawPh: 6.7,
    sourceNoteEn: 'Typical groundwater across Dargamitta, Podalakur Rd & Stonehousepet',
    sourceNoteTe: 'దర్గామిట్ట, పొదలకూరు రోడ్ & స్టోన్‌హౌస్‌పేట బోర్ నీటి సగటు TDS',
  },
  {
    id: 'tanker',
    labelEn: 'Tanker / Mixed Supply',
    labelTe: 'ట్యాంకర్ / మిక్స్‌డ్ నీరు',
    rawTds: 640,
    rawPh: 6.9,
    sourceNoteEn: 'Common in new layouts & apartments around Magunta & Vedayapalem',
    sourceNoteTe: 'మాగుంట లేఅవుట్ & వేదాయపాలెం ప్రాంతాల్లోని ట్యాంకర్ నీరు',
  },
  {
    id: 'municipal',
    labelEn: 'Pennar Municipal Tap',
    labelTe: 'పెన్నా మున్సిపల్ ట్యాప్ నీరు',
    rawTds: 360,
    rawPh: 7.1,
    sourceNoteEn: 'Treated river supply with residual chlorine and pipe sediment',
    sourceNoteTe: 'క్లోరిన్ మరియు పైప్ మలినాలతో కూడిన మున్సిపల్ సరఫరా నీరు',
  },
];

export const COPY = {
  en: {
    nav: {
      tech: '3D Water Tech',
      models: 'Models',
      calculator: 'TDS & Finance',
      showroom: 'Nellore Store',
      cta: 'Book on WhatsApp',
    },
    hero: {
      kicker: 'ISO 9001:2015 Certified · India’s #1 Auto TDS Technology · Nellore',
      headline: 'Do You Know How Pure Your Home’s Drinking Water Really Is?',
      subheadline:
        'Pure water is your family’s strongest shield. Dr. Aquabest combines Auto TDS balancing with Zinc, Copper, and Alkaline 3-in-1 minerals—installed the same day in Nellore with easy monthly finance.',
      primaryCta: 'Book Free Demo on WhatsApp',
      secondaryCta: 'Explore 3D Water Tech',
      trustStrip: [
        {
          title: 'Auto TDS Control',
          desc: 'Balances borewell water from 1500 PPM down to an ideal 80–95 PPM.',
        },
        {
          title: 'Zinc + Copper + Alkaline',
          desc: '3-in-1 active mineral infusion restores natural taste and pH 8.5+.',
        },
        {
          title: 'Easy Monthly Finance',
          desc: 'Zero-hassle installments starting from ₹1,125/month in Nellore.',
        },
        {
          title: '45-Min Installation',
          desc: 'Authorized sales & service by B. Rambabu at Gandhi Bomma.',
        },
      ],
    },
    stage3d: {
      eyebrow: 'Interactive 3D Water & Filtration Cutaway',
      title: 'Inspect the 3-in-1 Mineral Core & Live Water Ripple Physics',
      subtitle:
        'Drag to rotate, move your pointer across the water basin to create real-time ripples, or separate the Zinc, Copper, and Alkaline cartridges below.',
      sourceLabel: 'Water Source',
      explodeLabel: 'Filter Cutaway',
      cameraLabel: 'View',
      hideControls: 'Hide 3D Controls',
      showControls: 'Show 3D Controls',
    },
    catalog: {
      eyebrow: 'Authorized Nellore Lineup',
      title: 'Choose the Right Dr. Aquabest Purifier for Your Kitchen',
      subtitle:
        'Every purifier includes free home TDS testing, wall-mount installation across Nellore, and 1-year comprehensive warranty.',
      featuredLabel: 'Most Popular in Nellore',
      emiPrefix: 'Finance from',
      bookModel: 'Book on WhatsApp',
      calcEmi: 'Check EMI',
    },
    calc: {
      eyebrow: 'Auto TDS & Easy Finance Estimator',
      title: 'Test Your Area’s Water TDS & Plan Your Monthly Installment',
      subtitle:
        'Adjust your raw water TDS or select a Nellore locality to see how Auto TDS preserves essential minerals, then preview flexible monthly finance.',
      tdsHeading: 'Nellore Water TDS Simulator',
      rawTdsLabel: 'Incoming Raw Water TDS',
      purifiedTdsLabel: 'Auto TDS Output',
      phLabel: 'Alkaline Balance',
      mineralsLabel: 'Active 3-in-1 Minerals',
      recommendedLabel: 'Recommended System',
      financeHeading: 'Easy Finance (EMI) Calculator',
      selectModelLabel: 'Select Purifier Model',
      downPaymentLabel: 'Down Payment',
      tenureLabel: 'Tenure (Months)',
      monthlyInstallmentLabel: 'Estimated Monthly EMI',
      applyFinanceCta: 'Apply for Finance on WhatsApp',
    },
    showroom: {
      eyebrow: 'Authorized Sales & Services · Nellore',
      title: 'Visit B. Rambabu at Gandhi Bomma or Book a Doorstep TDS Check',
      subtitle:
        'Direct genuine spares, annual membrane maintenance, and new installations within 20 km of Nellore.',
      promises: [
        'Same-day doorstep delivery & installation in Nellore city',
        'Free digital TDS & pH water quality test before purchase',
        'Genuine ISO-certified cartridges and rapid service support',
      ],
      formTitle: 'Quick WhatsApp Order & Service Request',
      nameLabel: 'Full Name',
      phoneLabel: 'Mobile Number (10 digits)',
      areaLabel: 'Nellore Area / Landmark',
      serviceLabel: 'Request Type',
      submitCta: 'Send Booking via WhatsApp',
      promoTab: 'Shareable Promo & QR Kit',
    },
    footer: {
      rights: '© 2026 Dr. Aquabest · B. Rambabu (Sales & Services), Nellore. All rights reserved.',
    },
  },
  te: {
    nav: {
      tech: '3D వాటర్ టెక్',
      models: 'మోడల్స్',
      calculator: 'TDS & ఫైనాన్స్',
      showroom: 'నెల్లూరు షోరూమ్',
      cta: 'WhatsApp బుకింగ్',
    },
    hero: {
      kicker: 'ISO 9001:2015 సర్టిఫైడ్ · India’s #1 Auto TDS టెక్నాలజీ · నెల్లూరు',
      headline: 'మీ ఇంటి నీరు ఎంత స్వచ్ఛమైనదో మీకు తెలుసా?',
      subheadline:
        'స్వచ్ఛమైన నీరు — మీ ఇంటి ఆరోగ్యానికి శ్రీరామరక్ష! Auto TDS టెక్నాలజీ మరియు Zinc + Copper + Alkaline 3-in-1 పోషకాలతో Dr. Aquabest వాటర్ ప్యూరిఫైయర్స్ ఇప్పుడు మీ నెల్లూరులోనే సులభమైన ఫైనాన్స్ సదుపాయంతో.',
      primaryCta: 'WhatsApp లో ఫ్రీ డెమో బుక్ చేయండి',
      secondaryCta: '3D వాటర్ ఎఫెక్ట్ చూడండి',
      trustStrip: [
        {
          title: 'Auto TDS టెక్నాలజీ',
          desc: '1500 PPM బోర్ నీటిని కూడా ఆరోగ్యకరమైన 80–95 PPM కు సమతుల్యం చేస్తుంది.',
        },
        {
          title: 'Zinc + Copper + Alkaline',
          desc: '3-in-1 మినరల్ పోషకాలు సహజ రుచిని మరియు pH 8.5+ ఆల్కలైన్ శక్తిని అందిస్తాయి.',
        },
        {
          title: 'సులభమైన వాయిదాలు (EMI)',
          desc: 'నెలకు ₹1,125 నుండి సులభమైన ఫైనాన్స్ సదుపాయం నెల్లూరు కస్టమర్లకు అందుబాటులో ఉంది.',
        },
        {
          title: '45 నిమిషాల్లో ఇన్‌స్టాలేషన్',
          desc: 'B. Rambabu (Sales & Services) — గాంధీ బొమ్మ, నెల్లూరు ద్వారా తక్షణ సర్వీస్.',
        },
      ],
    },
    stage3d: {
      eyebrow: 'ఇంటరాక్టివ్ 3D వాటర్ & ఫిల్ట్రేషన్ విజువలైజర్',
      title: '3-in-1 మినరల్ కోర్ మరియు లైవ్ 3D వాటర్ అలలను పరిశీలించండి',
      subtitle:
        'ప్యూరిఫైయర్‌ను తిప్పి చూడండి, నీటిపై మౌస్ కదిలించి అలలను చూడండి లేదా క్రింది స్లైడర్‌తో Zinc, Copper, Alkaline ఫిల్టర్లను విడదీసి చూడండి.',
      sourceLabel: 'నీటి రకం',
      explodeLabel: 'ఫిల్టర్ కట్-అవే',
      cameraLabel: 'కెమెరా',
      hideControls: 'కంట్రోల్స్ దాచు',
      showControls: 'కంట్రోల్స్ చూపు',
    },
    catalog: {
      eyebrow: 'నెల్లూరులో అందుబాటులో ఉన్న మోడల్స్',
      title: 'మీ ఇంటికి సరైన Dr. Aquabest ప్యూరిఫైయర్ ఎంచుకోండి',
      subtitle:
        'ప్రతి మోడల్‌తో ఉచిత హోమ్ TDS టెస్టింగ్, నెల్లూరులో ఫ్రీ ఇన్‌స్టాలేషన్ మరియు 1 సంవత్సరం వారంటీ లభిస్తుంది.',
      featuredLabel: 'నెల్లూరు బెస్ట్ సెల్లర్',
      emiPrefix: 'నెలవారీ వాయిదా',
      bookModel: 'WhatsApp లో ఆర్డర్ చేయండి',
      calcEmi: 'EMI లెక్కించండి',
    },
    calc: {
      eyebrow: 'Auto TDS & సులభమైన ఫైనాన్స్ కాలిక్యులేటర్',
      title: 'మీ ప్రాంతపు నీటి TDS మరియు నెలవారీ వాయిదాను లెక్కించండి',
      subtitle:
        'మీ ఇంటి బోర్ లేదా ట్యాప్ నీటి TDS స్థాయిని ఎంచుకుని Auto TDS ఫలితాన్ని చూడండి మరియు మీ బడ్జెట్‌కు తగ్గ EMI ప్లాన్ ఎంచుకోండి.',
      tdsHeading: 'నెల్లూరు వాటర్ TDS సిమ్యులేటర్',
      rawTdsLabel: 'ఇంటి ముడి నీటి TDS',
      purifiedTdsLabel: 'Auto TDS స్వచ్ఛమైన నీరు',
      phLabel: 'ఆల్కలైన్ pH స్థాయి',
      mineralsLabel: '3-in-1 మినరల్స్',
      recommendedLabel: 'సిఫార్సు చేసిన మోడల్',
      financeHeading: 'సులభమైన ఫైనాన్స్ (EMI) కాలిక్యులేటర్',
      selectModelLabel: 'మోడల్ ఎంచుకోండి',
      downPaymentLabel: 'డౌన్ పేమెంట్',
      tenureLabel: 'కాలపరిమితి (నెలలు)',
      monthlyInstallmentLabel: 'నెలవారీ వాయిదా (EMI)',
      applyFinanceCta: 'WhatsApp లో ఫైనాన్స్ వివరాలు పొందండి',
    },
    showroom: {
      eyebrow: 'అధీకృత సేల్స్ & సర్వీసెస్ · నెల్లూరు',
      title: 'గాంధీ బొమ్మ వద్ద B. Rambabu షోరూమ్‌ను సందర్శించండి లేదా డోర్‌స్టెప్ TDS టెస్ట్ బుక్ చేయండి',
      subtitle:
        'నెల్లూరు చుట్టుపక్కల 20 కి.మీ పరిధిలో వేగవంతమైన ఇన్‌స్టాలేషన్, ఒరిజినల్ స్పేర్ పార్ట్స్ మరియు నమ్మకమైన సర్వీస్.',
      promises: [
        'నెల్లూరు నగరంలో అదే రోజు డెలివరీ మరియు ఇన్‌స్టాలేషన్',
        'కొనుగోలుకు ముందే ఉచిత డిజిటల్ TDS & pH నీటి పరీక్ష',
        'ISO-సర్టిఫైడ్ ఒరిజినల్ ఫిల్టర్లు మరియు తక్షణ సర్వీస్ సపోర్ట్',
      ],
      formTitle: 'డైరెక్ట్ WhatsApp బుకింగ్ & సర్వీస్ రిక్వెస్ట్',
      nameLabel: 'మీ పేరు',
      phoneLabel: 'ఫోన్ నంబర్ (10 అంకెలు)',
      areaLabel: 'నెల్లూరు ఏరియా / ల్యాండ్‌మార్క్',
      serviceLabel: 'అవసరం రకం',
      submitCta: 'WhatsApp లో బుకింగ్ పంపండి',
      promoTab: 'షేర్ చేసే ప్రోమో & QR కిట్',
    },
    footer: {
      rights: '© 2026 Dr. Aquabest · B. Rambabu (Sales & Services), నెల్లూరు. సర్వ హక్కులు ప్రత్యేకించబడినవి.',
    },
  },
} as const;
