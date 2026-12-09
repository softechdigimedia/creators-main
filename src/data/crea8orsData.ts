export interface ServiceVertical {
  id: string;
  number: string;
  title: string;
  shortDesc: string;
  fullSummary: string;
  image?: string;
  services: string[];
}
export interface CareerRole {
  id: string;
  title: string;
  department: 'Experiential & Events' | 'Rural Outreach' | 'Brand Solutions' | 'Digital & Growth';
  location: string;
  experience: string;
  employmentType: string;
  summary: string;
  responsibilities: string[];
}

export interface CampaignItem {
  id: string;
  title: string;
  client: string;
  vertical: string;
  shortDesc: string;
  image?: string;
  customArt?: 'keya-seth';
  badgeText?: string;
  challenge: string;
  execution: string;
  impact: string[];
}

export interface IntellectualProperty {
  id: string;
  title: string;
  subtitle: string;
  status: string;
  description: string;
  highlights: string[];
  variant: 'platform' | 'tollywood' | 'pratishruti' | 'podcast';
}

export interface InsightArticle {
  id: string;
  category: string;
  date: string;
  readTime: string;
  title: string;
  excerpt: string;
}

export interface Founder {
  id: string;
  name: string;
  role: string;
  image: string;
  description: string;
}

export const IMAGES = {
  heroStage: '/hero.webp',
  trussEight: '/logo1.jpeg',
  mobileTheatre: '/src/assets/images/experiential_mobile_theatre_1796187606922.jpg',
  ruralJatra: '/src/assets/images/rural_jatra_outreach_1796187606845.jpg',
  corporateStage: '/src/assets/images/brand_solutions_corporate_1796187608438.jpg',
  digitalAnalytics: '/src/assets/images/digital_growth_analytics_1796187609274.jpg',
  founderOne: '/banerjee.png',
  founderTwo: '/sarkar.png',
};

export const NAV_LINKS = [
  { label: 'ABOUT US', href: '#about', modalTrigger: null },
  { label: 'WHAT WE DO', href: '#what-we-do', modalTrigger: null },
  { label: 'OUR WORK', href: '#our-work', modalTrigger: null },
  { label: 'INSIGHTS', href: '#insights', modalTrigger: 'insights' as const },
   { label: 'CAREERS', href: '#careers', modalTrigger: null, page: 'careers' as const },
  { label: 'CONTACT', href: '#contact', modalTrigger: null },
];

export const HERO_CAPABILITIES = [
  'Events',
  'Activation',
  'Content',
  'Retail Engagement',
  'IP',
];

export const SERVICE_VERTICALS: ServiceVertical[] = [
  {
    id: 'experiential',
    number: '01.',
    title: 'EXPERIENTIAL MARKETING',
    shortDesc: 'Creating connections through experiences.',
    fullSummary:
      'Creating meaningful brand experiences that bring consumers closer to brands through high-touch, memorable on-ground engagement.',
    image: IMAGES.mobileTheatre,
    services: [
      'BTL & Consumer Activations',
      'Consumer Engagement & Sampling',
      'Mall & Retail Activations',
      'Outdoor & On-ground Experiences',
      'Fabricator & Channel Partner Meets',
      'Brand Engagement Campaigns',
    ],
  },
  {
    id: 'rural',
    number: '02.',
    title: 'RURAL & REGIONAL OUTREACH',
    shortDesc: 'Taking brands closer to people.',
    fullSummary:
      'Taking brands beyond conventional media and connecting them with consumers at the grassroots through culturally resonant formats.',
    image: IMAGES.ruralJatra,
    services: [
      'Jatra-Based Brand Integration',
      'Mobile Theatre Activations',
      'Fairs & Melas Branding',
      'Rural Consumer Engagement',
      'Village-Level Brand Activation',
      'Regional & Hyperlocal Campaigns',
    ],
  },
  {
    id: 'brand-solutions',
    number: '03.',
    title: 'BRAND SOLUTIONS',
    shortDesc: 'Integrated solutions for stronger brands.',
    fullSummary:
      'Integrated brand communication solutions that amplify visibility, build relevance and create lasting impact across touchpoints.',
    image: IMAGES.corporateStage,
    services: [
      'Corporate Events & Conferences',
      'Product Launches & Brand Experiences',
      'Event Planning & Production',
      'In-film Brand Integration',
      'Branded Content & Entertainment',
      'Sponsorships & Brand Partnerships',
      'Outdoor Branding & Media Solutions',
    ],
  },
  {
    id: 'digital-growth',
    number: '04.',
    title: 'DIGITAL & GROWTH MARKETING',
    shortDesc: 'Driving measurable digital growth.',
    fullSummary:
      'Driving measurable business growth through digital strategy, creativity and performance-led marketing built for scale.',
    image: IMAGES.digitalAnalytics,
    services: [
      'Search Engine Optimisation (SEO)',
      'Search Engine Marketing (SEM)',
      'App Store Optimisation (ASO)',
      'Influencer & Creator Marketing',
      'Website Design & Development',
      'Performance Marketing & Lead Generation',
      'Content & Social Media Marketing',
    ],
  },
];

export const FEATURED_CAMPAIGNS: CampaignItem[] = [
  {
    id: 'ultratech-mobile-theatre',
    title: 'Ultratech Cement – Mobile Theatre',
    client: 'UltraTech Cement',
    vertical: 'Experiential & Rural Outreach',
    shortDesc: 'Rural brand engagement through entertainment.',
    image: IMAGES.mobileTheatre,
    badgeText: 'UltraTech',
    challenge:
      'Building deep brand affinity and product trust among rural homeowners, masons, and dealers across East India.',
    execution:
      'Engineered a custom-fabricated Mobile Theatre fleet delivering interactive live theatre, technical construction demonstrations, and village-level community engagement.',
    impact: [
      'Winner — MAA Awards Gold for Best Regional Marketing Collaboration',
      'Direct grassroots reach across tier-3 towns and rural clusters',
      'High-recall community entertainment paired with product education',
    ],
  },
  {
    id: 'hul-sales-meet',
    title: 'HUL – Sales Meet',
    client: 'Hindustan Unilever Limited',
    vertical: 'Brand Solutions',
    shortDesc: 'Large-scale corporate event execution.',
    image: IMAGES.corporateStage,
    badgeText: 'HUL',
    challenge:
      'Aligning regional sales teams, channel partners, and leadership through a high-energy, seamless annual convention.',
    execution:
      'Conceptualized and produced end-to-end stage architecture, immersive LED visual storytelling, keynote production, and experiential breakout zones.',
    impact: [
      'Turnkey multi-day corporate conference production',
      'Synchronized audio-visual stagecraft for executive keynotes',
      'Seamless hospitality and delegate engagement management',
    ],
  },
  {
    id: 'keya-seth-shaktir-aradhana',
    title: 'Keya Seth – Shaktir Aradhana',
    client: 'Keya Seth',
    vertical: 'Experiential Marketing',
    shortDesc: 'Large-scale cultural brand engagement.',
    customArt: 'keya-seth',
    challenge:
      'Elevating festive season brand presence during Durga Puja across high-footfall cultural hubs in Bengal.',
    execution:
      'Created "Shaktir Aradhana" — a multi-venue cultural celebration blending traditional rituals, experiential consumer zones, and retail sampling.',
    impact: [
      'Massive festive consumer participation across key pandals & hubs',
      'Strong emotional resonance celebrating heritage and beauty',
      'Integrated offline-to-social amplification across Bengal',
    ],
  },
  {
    id: 'sunrise-spices-jatra',
    title: 'Sunrise Spices – Jatra Integration',
    client: 'Sunrise Spices',
    vertical: 'Rural & Regional Outreach',
    shortDesc: 'Connecting brands with regional audiences.',
    image: IMAGES.ruralJatra,
    badgeText: 'SUNRISE',
    challenge:
      'Deepening household penetration and cultural relevance for Sunrise Spices in rural and semi-urban Bengal.',
    execution:
      'Wove organic brand storytelling directly into popular regional Jatra folk theatre performances, complemented by on-ground sampling and melas stalls.',
    impact: [
      'Authentic integration into beloved regional folk entertainment',
      'High-volume consumer sampling and live recipe engagement',
      'Sustained recall across district-level festive circuits',
    ],
  },
];

export const INTELLECTUAL_PROPERTIES: IntellectualProperty[] = [
  {
    id: 'platform',
    title: 'PLATFORM',
    subtitle: 'Business Meets Business',
    status: 'Flagship B2B IP',
    description:
      'A high-impact B2B networking and thought-leadership forum uniting industry founders, enterprise decision-makers, and brand partners.',
    highlights: [
      'Curated C-suite panels & keynote sessions',
      'Cross-industry partnership & sponsorship showcase',
      'Multi-partner brand ecosystem integration',
    ],
    variant: 'platform',
  },
  {
    id: 'tollywood-e-vacancy',
    title: 'TOLLYWOOD e VACANCY',
    subtitle: "Discovering Bengal's talent",
    status: 'Talent & Entertainment IP',
    description:
      'A regional talent discovery platform connecting aspiring actors, creators, and performing artists across Bengal with mainstream entertainment opportunities.',
    highlights: [
      'Statewide auditions & digital talent showcase',
      'Mentorship from industry directors and cast',
      'High-engagement regional youth outreach',
    ],
    variant: 'tollywood',
  },
  {
    id: 'pratishruti',
    title: 'PRATISHRUTI',
    subtitle: 'Celebrating young talent',
    status: 'Cultural & Youth IP',
    description:
      'An experiential cultural platform celebrating emerging young voices in music, performing arts, and creative expression.',
    highlights: [
      'Campus and city-level live showcases',
      'Sponsored youth engagement zones',
      'Community-driven cultural recognition',
    ],
    variant: 'pratishruti',
  },
  {
    id: 'platform-podcast',
    title: 'PLATFORM PODCAST',
    subtitle: 'Conversations that matter',
    status: 'Coming Soon',
    description:
      'Long-form candid conversations with marketing leaders, founders, and regional changemakers exploring ideas that move brands.',
    highlights: [
      'Video-first podcast & social micro-clips',
      'Deep dives into East India brand stories',
      'Branded episode integration opportunities',
    ],
    variant: 'podcast',
  },
];


export const CLIENT_BRANDS = [
  // ROW 1
  { id: 'ultratech', name: 'UltraTech Cement', image: '/clients/ultra.png', row: 1 },
  { id: 'hul', name: 'Hindustan Unilever Limited', image: '/clients/hul.png', row: 1 },

   { id: 'wowmomo', name: 'Wow! Momo', image: '/clients/Wow.jpg', row: 1 },
  // { id: 'shree', name: 'Shree Cement', image: '/clients/shree.png', row: 1 },

  { id: 'bangur', name: 'Bangur Cement', image: '/clients/bangur.jpg', row: 1 },
   { id: 'shyam', name: 'Shyam Metalics', image: '/clients/shyam-metalics.png', row: 1 },
  { id: 'idfc', name: 'IDFC First Bank', image: '/clients/IDFC.png', row: 1 },
      { id: 'rcandsons', name: 'R.C. & Sons', image: '/clients/rcandsons.png', row: 1 },
  { id: 'senco', name: 'Senco Gold', image: '/clients/senco.png', row: 1 },


  // ROW 2

  { id: 'itc', name: 'ITC', image: '/clients/ITC.png', row: 2 },
  { id: 'lt', name: 'L&T', image: '/clients/LT.png', row: 2 },
   { id: 'sunrise', name: 'Sunrise Spices', image: '/clients/sunrise.png', row: 2 },
  { id: 'raja', name: 'Raja', image: '/clients/raja.jpg', row: 2 },
  { id: 'windows-production', name: 'Windows Production', image: '/clients/Windows_production.png', row: 2 },
 { id: 'brunch', name: 'Brunch Italiano', image: '/clients/brunch.jpg', row: 2 },
    { id: 'keokarpin', name: 'Keo Karpin', image: '/clients/keokarpin.webp', row: 2 },
        { id: 'sony', name: 'Sony', image: '/clients/Sony.png', row: 2 },

  // ROW 3

  { id: 'lux', name: 'Lux Cozi', image: '/clients/lux.jpg', row: 3 },
  { id: 'radiomirchi', name: 'Radio Mirchi', image: '/clients/Radiomirchi.jpg', row: 3 },

  { id: 'keyaseth', name: 'Keya Seth', image: '/clients/keya.jfif', row: 3 },
  { id: 'idestiny', name: 'iDestiny', image: '/clients/idestiny.png', row: 3 },
  { id: 'davaindia', name: 'Dava India', image: '/clients/davaindia.png', row: 3 },

      { id: 'godrej', name: 'Godrej Agrovet', image: '/clients/godrej.avif', row: 3 },
    { id: 'ambuja', name: 'Ambuja Neotia', image: '/clients/ambuja.jpg', row: 3 },

];

export const AWARDS = [
  {
    id: 'maa-awards',
    title: 'MAA Awards – Gold',
    description: 'Mobile Theatre – Ultratech Cement, Best Regional Marketing Collaboration.',
    tier: 'gold' as const,
  },
  {
    id: 'mirchi-elite',
    title: 'Mirchi Elite Club',
    description: 'Recognition as an experiential and branding agency from East India.',
    tier: 'silver' as const,
  },
];

export const INSIGHT_ARTICLES: InsightArticle[] = [
  {
    id: 'rural-mobile-theatre',
    category: 'Rural & Regional Outreach',
    date: 'November 2026',
    readTime: '4 min read',
    title: 'Why Mobile Theatre & Jatra Still Outperform Passive Media in East India',
    excerpt:
      'How live community entertainment builds deeper trust and recall for building materials, FMCG, and retail brands across rural districts.',
  },
  {
    id: 'experiential-retail',
    category: 'Experiential Marketing',
    date: 'October 2026',
    readTime: '3 min read',
    title: 'Turning Festive Footfall into Lasting Brand Affinity',
    excerpt:
      'Designing sensory cultural activations and sampling touchpoints that bridge physical celebration with digital conversation.',
  },
  {
    id: 'integrated-b2b-ips',
    category: 'Original IPs & Brand Solutions',
    date: 'September 2026',
    readTime: '5 min read',
    title: 'Building Owned Brand IPs: Lessons from Platform & Pratishruti',
    excerpt:
      'Why agencies and brands that create recurring cultural and B2B properties build compounding audience equity year over year.',
  },
];

export const FOUNDERS: Founder[] = [
  {
    id: 'founder-1',
    name: 'Sunando Chakraborty',
    role: 'Co-Founder · Director',
    image: IMAGES.founderOne,
    description:
      'Seasoned marketing leader across ABP Group, Radio Mirchi, Reliance Communications, and Mahuaa Bangla, spearheading rural Jatra activations across Bengal & Assam and Crea8ors’ flagship IP Platform.',
  },
  {
    id: 'founder-2',
    name: 'Shubhadeep Sarkaar',
    role: 'Co-Founder · Director',
    image: IMAGES.founderTwo,
    description:
      'Sales and marketing leader across India Today, Mahuaa Media, Focus TV, and Epic Media, pioneering Bengali film integrations and large-scale regional activations.',
  },
];

export const CAREER_PILLARS = [
  {
    number: '01.',
    title: 'ON-GROUND EXCELLENCE',
    description:
      'Produce flagship corporate summits, retail activations, and live experiential shows across India.',
  },
  {
    number: '02.',
    title: 'GRASSROOTS CULTURAL DEPTH',
    description:
      'Design hyperlocal rural campaigns, Jatra integrations, and Mobile Theatres that resonate deeply.',
  },
  {
    number: '03.',
    title: 'BUILD ORIGINAL IPs',
    description:
      'Shape recurring agency properties like Platform, Tollywood e Vacancy, and Pratishruti.',
  },
  {
    number: '04.',
    title: 'OWNERSHIP & VELOCITY',
    description:
      'Work directly with leadership and marquee enterprise brands where sharp ideas go live fast.',
  },
];

export const OPEN_ROLES: CareerRole[] = [
  {
    id: 'senior-experiential-manager',
    title: 'Senior Manager – Experiential & BTL Activations',
    department: 'Experiential & Events',
    location: 'Kolkata',
    experience: '4–7 Years',
    employmentType: 'Full-Time',
    summary:
      'Lead end-to-end planning, vendor orchestration, and on-ground execution for mall activations, channel partner meets, and multi-city consumer engagement campaigns.',
    responsibilities: [
      'Own campaign production timelines, fabrication quality, and field supervision',
      'Coordinate cross-functional creative, logistics, and client servicing teams',
      'Ensure flawless safety, compliance, and audience experience metrics on site',
    ],
  },
  {
    id: 'rural-outreach-lead',
    title: 'Rural Outreach & Field Operations Lead',
    department: 'Rural Outreach',
    location: 'Kolkata (Regional Travel)',
    experience: '3–6 Years',
    employmentType: 'Full-Time',
    summary:
      'Drive hyperlocal rural marketing programs including Mobile Theatre circuits, Jatra-based brand integrations, haats, and village-level activations across East India.',
    responsibilities: [
      'Manage regional field supervisors, theatre troupes, and local permissions',
      'Build route plans and activation calendars across tier-3 towns and rural clusters',
      'Track daily reach, sampling conversion, and grassroots brand engagement reports',
    ],
  },
  {
    id: 'brand-solutions-manager',
    title: 'Client Servicing & Brand Solutions Manager',
    department: 'Brand Solutions',
    location: 'Kolkata',
    experience: '3–5 Years',
    employmentType: 'Full-Time',
    summary:
      'Act as the strategic bridge between enterprise clients and Crea8ors’ creative & production teams for corporate conferences, launches, and sponsorship IPs.',
    responsibilities: [
      'Translate client briefs into actionable integrated marketing proposals and decks',
      'Manage client relationships, budgets, and post-campaign impact reporting',
      'Identify upsell and partnership opportunities across Crea8ors’ original IPs',
    ],
  },
  {
    id: 'digital-growth-strategist',
    title: 'Performance & Digital Growth Strategist',
    department: 'Digital & Growth',
    location: 'Kolkata / Hybrid',
    experience: '2–5 Years',
    employmentType: 'Full-Time',
    summary:
      'Architect full-funnel SEO, SEM, paid social, and creator-led growth campaigns that amplify offline activations and drive measurable digital ROI.',
    responsibilities: [
      'Plan and optimize paid media, lead generation funnels, and ASO/SEO programs',
      'Build campaign attribution dashboards connecting offline events to online leads',
      'Collaborate with content and influencer teams on high-converting creatives',
    ],
  },
  {
    id: 'stage-spatial-designer',
    title: '3D Stage, Exhibition & Spatial Designer',
    department: 'Experiential & Events',
    location: 'Kolkata',
    experience: '2–5 Years',
    employmentType: 'Full-Time',
    summary:
      'Conceptualize striking 3D stage architectures, experiential pavilions, retail kiosks, and mobile theatre branding units for marquee brand events.',
    responsibilities: [
      'Create 3D renders, lighting concepts, and fabrication-ready technical drawings',
      'Partner with production engineers on material feasibility and structural specs',
      'Maintain high visual craft across corporate conventions and festival setups',
    ],
  },
];
