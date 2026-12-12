import blogsData from '@/data/blogs.json';

export interface BlogEntry {
  slug: string;
  title: string;
  description: string;
  keywords: string[];
  category: string;
  date: string;
  readTime: string;
  content: string[];
}

export interface ClusterLink {
  label: string;
  href: string;
  tag: string;
}

export interface TopicalPillar {
  id: string;
  title: string;
  summary: string;
  pillarHref: string;
  pillarLabel: string;
  blogSlugs: string[];
  hubLinks: ClusterLink[];
}

const ALL_BLOGS = blogsData as BlogEntry[];

export const TOPICAL_PILLARS: TopicalPillar[] = [
  {
    id: 'one-way-highways',
    title: 'One-Way Drops & Highway Corridors',
    summary: 'Deep route logistics for NH 16, NH 12, and intercity corridors across West Bengal, Jharkhand, and Odisha.',
    pillarHref: '/services/one-way',
    pillarLabel: 'One-Way Taxi Hub',
    blogSlugs: [
      'how-one-way-drop-taxi-works-east-india',
      'kolkata-to-jamshedpur-nh16-highway-guide',
      'kolkata-to-darjeeling-road-trip-guide',
      'kolkata-to-siliguri-cab-nh12',
      'kolkata-to-puri-cab-jagannath-temple',
      'kolkata-to-digha-road-trip',
      'ranchi-to-east-india-cab-guide',
      'kolkata-to-west-bengal-cities-cab-guide',
      'kolkata-to-jharkhand-cities-cab-guide',
      'kolkata-to-odisha-cities-cab-guide',
    ],
    hubLinks: [
      { label: 'One-Way Drop Cabs', href: '/services/one-way', tag: 'Service' },
      { label: 'Outstation Cab Service', href: '/services/outstation', tag: 'Service' },
      { label: 'All Intercity Routes', href: '/routes', tag: 'Directory' },
      { label: 'Kolkata to Jamshedpur Cab', href: '/kolkata-to-jamshedpur-cab', tag: 'Route' },
    ],
  },
  {
    id: 'kolkata-transit',
    title: 'Kolkata Airport, Rail & City Zones',
    summary: 'Terminal pickups at CCU Airport, Howrah & Sealdah rail transfers, and locality-wise local cab coverage.',
    pillarHref: '/kolkata',
    pillarLabel: 'Kolkata Hub Zones',
    blogSlugs: [
      'complete-guide-cab-service-kolkata',
      'kolkata-airport-cab-service-guide',
      'howrah-sealdah-railway-station-pickup-cab-guide',
    ],
    hubLinks: [
      { label: 'Kolkata Airport Transfers (CCU)', href: '/services/airport-transfer', tag: 'Service' },
      { label: 'Kolkata Local Hourly Cabs', href: '/services/local-taxi', tag: 'Service' },
      { label: 'All 12 Kolkata Pickup Zones', href: '/kolkata', tag: 'City Hub' },
      { label: 'Kolkata Taxi Packages', href: '/west-bengal/kolkata/local', tag: 'Local' },
    ],
  },
  {
    id: 'pricing-transparency',
    title: 'Fare Clarity & Direct-Operator Standard',
    summary: 'How no-surge personalised quotations work, local hourly package rules, and direct operator vs aggregator differences.',
    pillarHref: '/fare-chart',
    pillarLabel: 'Fare & Quote Guide',
    blogSlugs: [
      'kolkata-local-taxi-fare-chart',
      'nk-cab-vs-ola-uber-kolkata',
      'how-one-way-drop-taxi-works-east-india',
      'complete-guide-cab-service-kolkata',
    ],
    hubLinks: [
      { label: 'Transparent Fare Guide', href: '/fare-chart', tag: 'Pricing' },
      { label: 'NK Cab vs Ola & Uber', href: '/kolkata-cab-vs-ola-uber', tag: 'Comparison' },
      { label: 'Explore AC Fleet', href: '/fleet', tag: 'Fleet' },
    ],
  },
  {
    id: 'regional-tours',
    title: 'East India Multi-Day & Heritage Circuits',
    summary: 'Round-trip sightseeing and temple itineraries connecting Odisha, Bihar, North Bengal, and weekend retreats.',
    pillarHref: '/tours',
    pillarLabel: 'Tour Packages Hub',
    blogSlugs: [
      'bhubaneswar-puri-konark-golden-triangle-cab-guide',
      'patna-bodh-gaya-rajgir-nalanda-cab-guide',
      'best-weekend-trips-from-kolkata',
      'monsoon-road-trip-east-india-tips',
      'kolkata-to-puri-cab-jagannath-temple',
      'kolkata-to-uttar-pradesh-cab-guide',
    ],
    hubLinks: [
      { label: 'Round-Trip Tour Cabs', href: '/services/round-trip', tag: 'Service' },
      { label: 'East India Cab Tours', href: '/tours', tag: 'Directory' },
      { label: 'Bhubaneswar & Odisha Cabs', href: '/odisha/bhubaneswar', tag: 'City Hub' },
      { label: 'Patna & Bihar Cabs', href: '/bihar/patna', tag: 'City Hub' },
    ],
  },
  {
    id: 'wedding-corporate',
    title: 'Wedding Convoys & Corporate Travel',
    summary: 'Baraat and vidaai decorated cars alongside GST-compliant employee and executive cab contracts.',
    pillarHref: '/services',
    pillarLabel: 'All Cab Services',
    blogSlugs: [
      'kolkata-wedding-car-rental-guide',
      'kolkata-corporate-car-rental',
    ],
    hubLinks: [
      { label: 'Wedding Car Rental Kolkata', href: '/services/wedding-car-rental', tag: 'Service' },
      { label: 'Corporate Cab Service', href: '/services/corporate-car-rental', tag: 'Service' },
      { label: 'Fleet & Luxury Options', href: '/fleet', tag: 'Fleet' },
    ],
  },
];

const ARTICLE_SPECIFIC_LINKS: Record<string, ClusterLink[]> = {
  'complete-guide-cab-service-kolkata': [
    { label: 'Cab Service in Kolkata', href: '/west-bengal/kolkata', tag: 'City Hub' },
    { label: 'All 12 Kolkata Pickup Zones', href: '/kolkata', tag: 'Local Hub' },
    { label: 'Kolkata Local Hourly Cabs', href: '/services/local-taxi', tag: 'Service' },
    { label: 'Request a Custom Fare Quote', href: '/fare-chart', tag: 'Pricing' },
  ],
  'kolkata-to-darjeeling-road-trip-guide': [
    { label: 'Kolkata to Darjeeling Cab', href: '/routes/kolkata-to-darjeeling', tag: 'Route' },
    { label: 'Darjeeling Cab Tour Package', href: '/tours/darjeeling-tour', tag: 'Tour' },
    { label: 'Darjeeling City Taxi Guide', href: '/west-bengal/darjeeling', tag: 'City Hub' },
    { label: 'Round-Trip Multi-Day Cabs', href: '/services/round-trip', tag: 'Service' },
  ],
  'kolkata-airport-cab-service-guide': [
    { label: 'Kolkata Airport Cab (CCU)', href: '/services/airport-transfer', tag: 'Service' },
    { label: 'CCU Pickup in Kolkata', href: '/west-bengal/kolkata/airport-transfer', tag: 'City Page' },
    { label: 'Dum Dum Airport Pickup Zone', href: '/kolkata/dum-dum', tag: 'Local Hub' },
    { label: 'Salt Lake Sector V Cabs', href: '/kolkata/salt-lake', tag: 'Local Hub' },
  ],
  'best-weekend-trips-from-kolkata': [
    { label: 'East India Cab Tours', href: '/tours', tag: 'Directory' },
    { label: 'Digha Beach Cab Tour', href: '/tours/kolkata-beach-tour', tag: 'Tour' },
    { label: 'Sundarbans Safari Cab', href: '/tours/sundarbans-tour', tag: 'Tour' },
    { label: 'Outstation Cabs from Kolkata', href: '/services/outstation', tag: 'Service' },
  ],
  'kolkata-to-puri-cab-jagannath-temple': [
    { label: 'Kolkata to Puri Cab Route', href: '/routes/kolkata-to-puri', tag: 'Route' },
    { label: 'Puri & Konark Cab Tour', href: '/tours/puri-konark-tour', tag: 'Tour' },
    { label: 'Puri Taxi Service', href: '/odisha/puri', tag: 'City Hub' },
    { label: 'Bhubaneswar Cab Service', href: '/odisha/bhubaneswar', tag: 'City Hub' },
  ],
  'kolkata-wedding-car-rental-guide': [
    { label: 'Wedding Car Rental Kolkata', href: '/services/wedding-car-rental', tag: 'Service' },
    { label: 'Kolkata Wedding Fleet', href: '/west-bengal/kolkata/wedding-car', tag: 'City Page' },
    { label: 'Innova, Fortuner & Sedan Fleet', href: '/fleet', tag: 'Fleet' },
    { label: 'Contact Booking Desk', href: '/contact', tag: 'Booking' },
  ],
  'kolkata-to-digha-road-trip': [
    { label: 'Kolkata to Digha Cab', href: '/routes/kolkata-to-digha', tag: 'Route' },
    { label: 'Digha Taxi Service', href: '/west-bengal/digha', tag: 'City Hub' },
    { label: 'Mandarmani Coastal Cab', href: '/west-bengal/mandarmani', tag: 'City Hub' },
    { label: 'One-Way Drop Specialist', href: '/services/one-way', tag: 'Service' },
  ],
  'kolkata-corporate-car-rental': [
    { label: 'Corporate Car Rental (GST)', href: '/services/corporate-car-rental', tag: 'Service' },
    { label: 'Salt Lake Sector V Pickups', href: '/kolkata/salt-lake', tag: 'Local Hub' },
    { label: 'New Town IT Hub Cabs', href: '/kolkata/new-town', tag: 'Local Hub' },
    { label: 'Monthly Fleet Options', href: '/fleet', tag: 'Fleet' },
  ],
  'kolkata-to-siliguri-cab-nh12': [
    { label: 'Kolkata to Siliguri Cab', href: '/routes/kolkata-to-siliguri', tag: 'Route' },
    { label: 'Siliguri Cab Service', href: '/west-bengal/siliguri', tag: 'City Hub' },
    { label: 'North Bengal Tour Package', href: '/tours/north-bengal-tour', tag: 'Tour' },
    { label: 'One-Way Highway Drops', href: '/services/one-way', tag: 'Service' },
  ],
  'kolkata-local-taxi-fare-chart': [
    { label: 'Custom Fare Quote Guide', href: '/fare-chart', tag: 'Pricing' },
    { label: 'Kolkata Local 4hr/8hr/10hr Packages', href: '/west-bengal/kolkata/local', tag: 'Local' },
    { label: 'Local Taxi Service Kolkata', href: '/services/local-taxi', tag: 'Service' },
    { label: 'Cab FAQs & Billing Rules', href: '/faq', tag: 'Support' },
  ],
  'nk-cab-vs-ola-uber-kolkata': [
    { label: 'Full NK Cab vs Ola & Uber Breakdown', href: '/kolkata-cab-vs-ola-uber', tag: 'Comparison' },
    { label: 'No-Surge One-Way Cabs', href: '/services/one-way', tag: 'Service' },
    { label: 'CCU Airport Fixed Transfers', href: '/services/airport-transfer', tag: 'Service' },
    { label: 'Browse All Fleet Cars', href: '/fleet', tag: 'Fleet' },
  ],
  'ranchi-to-east-india-cab-guide': [
    { label: 'Cab Service in Ranchi', href: '/jharkhand/ranchi', tag: 'City Hub' },
    { label: 'Ranchi to Kolkata Cab', href: '/routes/ranchi-to-kolkata', tag: 'Route' },
    { label: 'Ranchi to Jamshedpur Cab', href: '/routes/ranchi-to-jamshedpur', tag: 'Route' },
    { label: 'All Jharkhand Cab Cities', href: '/jharkhand', tag: 'State Hub' },
  ],
  'monsoon-road-trip-east-india-tips': [
    { label: 'Outstation Cab Service', href: '/services/outstation', tag: 'Service' },
    { label: 'All East India Routes', href: '/routes', tag: 'Directory' },
    { label: 'Vehicle Fleet & Comfort', href: '/fleet', tag: 'Fleet' },
    { label: 'Booking FAQs', href: '/faq', tag: 'Support' },
  ],
  'kolkata-to-jamshedpur-nh16-highway-guide': [
    { label: 'Kolkata to Jamshedpur Cab', href: '/kolkata-to-jamshedpur-cab', tag: 'Flagship' },
    { label: 'Jamshedpur to Kolkata Cab', href: '/jamshedpur-to-kolkata-cab', tag: 'Flagship' },
    { label: 'Cab Service in Jamshedpur', href: '/jharkhand/jamshedpur', tag: 'City Hub' },
    { label: 'Kharagpur Stopover Cabs', href: '/west-bengal/kharagpur', tag: 'City Hub' },
  ],
  'bhubaneswar-puri-konark-golden-triangle-cab-guide': [
    { label: 'Puri & Konark Cab Tour', href: '/tours/puri-konark-tour', tag: 'Tour' },
    { label: 'Cab Service in Bhubaneswar', href: '/odisha/bhubaneswar', tag: 'City Hub' },
    { label: 'Cab Service in Puri', href: '/odisha/puri', tag: 'City Hub' },
    { label: 'All Odisha Cab Cities', href: '/odisha', tag: 'State Hub' },
  ],
  'patna-bodh-gaya-rajgir-nalanda-cab-guide': [
    { label: 'Bodh Gaya & Rajgir Cab Tour', href: '/tours/bodh-gaya-rajgir-tour', tag: 'Tour' },
    { label: 'Cab Service in Patna', href: '/bihar/patna', tag: 'City Hub' },
    { label: 'Cab Service in Gaya', href: '/bihar/gaya', tag: 'City Hub' },
    { label: 'All Bihar Cab Cities', href: '/bihar', tag: 'State Hub' },
  ],
  'howrah-sealdah-railway-station-pickup-cab-guide': [
    { label: 'Howrah Pickup Zone Guide', href: '/kolkata/howrah', tag: 'Local Hub' },
    { label: 'Howrah Cab Service', href: '/west-bengal/howrah', tag: 'City Hub' },
    { label: 'Esplanade & Central Kolkata Cabs', href: '/kolkata/esplanade', tag: 'Local Hub' },
    { label: 'Kolkata City Taxi Packages', href: '/west-bengal/kolkata/local', tag: 'Local' },
  ],
  'how-one-way-drop-taxi-works-east-india': [
    { label: 'One-Way Cab Service', href: '/services/one-way', tag: 'Service' },
    { label: 'East India Route Directory', href: '/routes', tag: 'Directory' },
    { label: 'Transparent Fare Policy', href: '/fare-chart', tag: 'Pricing' },
    { label: 'Kolkata One-Way Drops', href: '/west-bengal/kolkata/one-way', tag: 'City Page' },
  ],
  'kolkata-to-west-bengal-cities-cab-guide': [
    { label: 'Kolkata to Durgapur Cab', href: '/routes/kolkata-to-durgapur', tag: 'Route' },
    { label: 'Kolkata to Asansol Cab', href: '/routes/kolkata-to-asansol', tag: 'Route' },
    { label: 'Kolkata to Malda Cab', href: '/routes/kolkata-to-malda', tag: 'Route' },
    { label: 'All West Bengal Cab Cities', href: '/west-bengal', tag: 'State Hub' },
  ],
  'kolkata-to-jharkhand-cities-cab-guide': [
    { label: 'Kolkata to Ranchi Cab', href: '/routes/kolkata-to-ranchi', tag: 'Route' },
    { label: 'Kolkata to Jamshedpur Cab', href: '/kolkata-to-jamshedpur-cab', tag: 'Flagship' },
    { label: 'Kolkata to Deoghar Cab', href: '/routes/kolkata-to-deoghar', tag: 'Route' },
    { label: 'All Jharkhand Cab Cities', href: '/jharkhand', tag: 'State Hub' },
  ],
  'kolkata-to-odisha-cities-cab-guide': [
    { label: 'Kolkata to Bhubaneswar Cab', href: '/routes/kolkata-to-bhubaneswar', tag: 'Route' },
    { label: 'Kolkata to Balasore Cab', href: '/routes/kolkata-to-balasore', tag: 'Route' },
    { label: 'Kolkata to Cuttack Cab', href: '/routes/kolkata-to-cuttack', tag: 'Route' },
    { label: 'All Odisha Cab Cities', href: '/odisha', tag: 'State Hub' },
  ],
  'kolkata-to-uttar-pradesh-cab-guide': [
    { label: 'Kolkata to Varanasi Cab', href: '/routes/kolkata-to-varanasi', tag: 'Route' },
    { label: 'Kolkata to Prayagraj Cab', href: '/routes/kolkata-to-prayagraj', tag: 'Route' },
    { label: 'Varanasi & Ayodhya Cab Tour', href: '/tours/varanasi-ayodhya-tour', tag: 'Tour' },
    { label: 'All UP Cab Cities', href: '/uttar-pradesh', tag: 'State Hub' },
  ],
};

export function getRelatedBlogsForArticle(slug: string, limit = 3): BlogEntry[] {
  const matchedPillars = TOPICAL_PILLARS.filter(p => p.blogSlugs.includes(slug));
  const candidateSlugs = new Set<string>();
  for (const pillar of matchedPillars) {
    for (const s of pillar.blogSlugs) {
      if (s !== slug) candidateSlugs.add(s);
    }
  }
  const pillarMatches = ALL_BLOGS.filter(b => candidateSlugs.has(b.slug));
  if (pillarMatches.length >= limit) return pillarMatches.slice(0, limit);
  const rest = ALL_BLOGS.filter(b => b.slug !== slug && !candidateSlugs.has(b.slug));
  return [...pillarMatches, ...rest].slice(0, limit);
}

export function getClusterLinksForArticle(slug: string): ClusterLink[] {
  if (ARTICLE_SPECIFIC_LINKS[slug]) return ARTICLE_SPECIFIC_LINKS[slug];
  const pillar = TOPICAL_PILLARS.find(p => p.blogSlugs.includes(slug));
  return pillar ? pillar.hubLinks : TOPICAL_PILLARS[0].hubLinks;
}

function pickBlogs(slugs: string[], limit = 3): BlogEntry[] {
  const map = new Map(ALL_BLOGS.map(b => [b.slug, b]));
  return slugs.map(s => map.get(s)).filter((b): b is BlogEntry => Boolean(b)).slice(0, limit);
}

export function getGuidesForService(serviceSlug: string): BlogEntry[] {
  const mapping: Record<string, string[]> = {
    'one-way': ['how-one-way-drop-taxi-works-east-india', 'kolkata-to-jamshedpur-nh16-highway-guide', 'kolkata-to-digha-road-trip'],
    outstation: ['kolkata-to-darjeeling-road-trip-guide', 'kolkata-to-puri-cab-jagannath-temple', 'monsoon-road-trip-east-india-tips'],
    'local-taxi': ['complete-guide-cab-service-kolkata', 'kolkata-local-taxi-fare-chart', 'howrah-sealdah-railway-station-pickup-cab-guide'],
    'airport-transfer': ['kolkata-airport-cab-service-guide', 'howrah-sealdah-railway-station-pickup-cab-guide', 'nk-cab-vs-ola-uber-kolkata'],
    'round-trip': ['best-weekend-trips-from-kolkata', 'bhubaneswar-puri-konark-golden-triangle-cab-guide', 'patna-bodh-gaya-rajgir-nalanda-cab-guide'],
    'wedding-car-rental': ['kolkata-wedding-car-rental-guide', 'complete-guide-cab-service-kolkata', 'kolkata-local-taxi-fare-chart'],
    'corporate-car-rental': ['kolkata-corporate-car-rental', 'kolkata-airport-cab-service-guide', 'nk-cab-vs-ola-uber-kolkata'],
  };
  return pickBlogs(mapping[serviceSlug] || ['complete-guide-cab-service-kolkata', 'how-one-way-drop-taxi-works-east-india', 'kolkata-local-taxi-fare-chart']);
}

export function getGuidesForCity(citySlug: string, stateSlug: string): BlogEntry[] {
  if (citySlug === 'kolkata') {
    return pickBlogs(['complete-guide-cab-service-kolkata', 'kolkata-airport-cab-service-guide', 'howrah-sealdah-railway-station-pickup-cab-guide']);
  }
  if (citySlug === 'howrah') {
    return pickBlogs(['howrah-sealdah-railway-station-pickup-cab-guide', 'complete-guide-cab-service-kolkata', 'how-one-way-drop-taxi-works-east-india']);
  }
  if (citySlug === 'jamshedpur' || citySlug === 'kharagpur') {
    return pickBlogs(['kolkata-to-jamshedpur-nh16-highway-guide', 'ranchi-to-east-india-cab-guide', 'how-one-way-drop-taxi-works-east-india']);
  }
  if (citySlug === 'darjeeling' || citySlug === 'siliguri') {
    return pickBlogs(['kolkata-to-darjeeling-road-trip-guide', 'kolkata-to-siliguri-cab-nh12', 'monsoon-road-trip-east-india-tips']);
  }
  if (citySlug === 'digha' || citySlug === 'mandarmani') {
    return pickBlogs(['kolkata-to-digha-road-trip', 'kolkata-to-west-bengal-cities-cab-guide', 'best-weekend-trips-from-kolkata']);
  }
  if (stateSlug === 'west-bengal') {
    return pickBlogs(['kolkata-to-west-bengal-cities-cab-guide', 'complete-guide-cab-service-kolkata', 'how-one-way-drop-taxi-works-east-india']);
  }
  if (stateSlug === 'jharkhand') {
    return pickBlogs(['kolkata-to-jharkhand-cities-cab-guide', 'ranchi-to-east-india-cab-guide', 'kolkata-to-jamshedpur-nh16-highway-guide']);
  }
  if (stateSlug === 'odisha') {
    return pickBlogs(['kolkata-to-odisha-cities-cab-guide', 'bhubaneswar-puri-konark-golden-triangle-cab-guide', 'kolkata-to-puri-cab-jagannath-temple']);
  }
  if (stateSlug === 'uttar-pradesh') {
    return pickBlogs(['kolkata-to-uttar-pradesh-cab-guide', 'how-one-way-drop-taxi-works-east-india', 'monsoon-road-trip-east-india-tips']);
  }
  if (stateSlug === 'bihar') {
    return pickBlogs(['patna-bodh-gaya-rajgir-nalanda-cab-guide', 'ranchi-to-east-india-cab-guide', 'how-one-way-drop-taxi-works-east-india']);
  }
  return pickBlogs(['how-one-way-drop-taxi-works-east-india', 'best-weekend-trips-from-kolkata', 'monsoon-road-trip-east-india-tips']);
}

export function getGuidesForRoute(fromSlug: string, toSlug: string): BlogEntry[] {
  const endpoints = new Set([fromSlug, toSlug]);
  const picks: string[] = [];

  if (endpoints.has('darjeeling')) picks.push('kolkata-to-darjeeling-road-trip-guide');
  if (endpoints.has('siliguri')) picks.push('kolkata-to-siliguri-cab-nh12');
  if (endpoints.has('puri') || endpoints.has('konark') || endpoints.has('bhubaneswar')) {
    picks.push('kolkata-to-odisha-cities-cab-guide', 'kolkata-to-puri-cab-jagannath-temple', 'bhubaneswar-puri-konark-golden-triangle-cab-guide');
  }
  if (endpoints.has('balasore') || endpoints.has('cuttack') || endpoints.has('rourkela') || endpoints.has('sambalpur') || endpoints.has('bhadrak')) {
    picks.push('kolkata-to-odisha-cities-cab-guide');
  }
  if (endpoints.has('digha') || endpoints.has('mandarmani')) picks.push('kolkata-to-digha-road-trip');
  if (endpoints.has('durgapur') || endpoints.has('asansol') || endpoints.has('bardhaman') || endpoints.has('malda') || endpoints.has('murshidabad') || endpoints.has('bolpur-shantiniketan')) {
    picks.push('kolkata-to-west-bengal-cities-cab-guide');
  }
  if (endpoints.has('jamshedpur') || endpoints.has('kharagpur')) picks.push('kolkata-to-jamshedpur-nh16-highway-guide');
  if (endpoints.has('ranchi') || endpoints.has('dhanbad') || endpoints.has('bokaro') || endpoints.has('deoghar') || endpoints.has('hazaribagh')) {
    picks.push('kolkata-to-jharkhand-cities-cab-guide', 'ranchi-to-east-india-cab-guide');
  }
  if (endpoints.has('varanasi') || endpoints.has('prayagraj') || endpoints.has('ayodhya')) {
    picks.push('kolkata-to-uttar-pradesh-cab-guide');
  }
  if (endpoints.has('patna') || endpoints.has('gaya') || endpoints.has('bodh-gaya') || endpoints.has('rajgir')) {
    picks.push('patna-bodh-gaya-rajgir-nalanda-cab-guide');
  }
  if (endpoints.has('kolkata-airport')) picks.push('kolkata-airport-cab-service-guide');
  if (endpoints.has('howrah')) picks.push('howrah-sealdah-railway-station-pickup-cab-guide');

  picks.push('how-one-way-drop-taxi-works-east-india', 'monsoon-road-trip-east-india-tips', 'nk-cab-vs-ola-uber-kolkata');
  const unique = Array.from(new Set(picks));
  return pickBlogs(unique, 3);
}
