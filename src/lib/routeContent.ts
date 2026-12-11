import { BUSINESS, formatDuration, type Route, type City } from './data';

// ═══════════════════════════════════════════════════════════════
// ROUTE CONTENT GENERATION ENGINE v3
// Grounded in real corridor facts (highways, towns, airports,
// railway junctions, terrain, landmarks, and pacing) to prevent
// scaled template duplication across route pages.
// ═══════════════════════════════════════════════════════════════

interface RouteContentInput {
  route: Route;
  fromCity?: City;
  toCity?: City;
  fromStateName?: string;
  toStateName?: string;
  fromAlternateNames?: string[];
  toAlternateNames?: string[];
}

interface CorridorProfile {
  highway: string;
  townStops: string[];
  isInterState: boolean;
  isHillCorridor: boolean;
  isCoastalCorridor: boolean;
  isPilgrimageCorridor: boolean;
  estHours: number;
  avgSpeedKmh: number;
  paceLabel: string;
  originTransit: string[];
  destTransit: string[];
  destHighlights: string[];
  originHighlights: string[];
}

const HILL_SLUGS = new Set(['darjeeling', 'kalimpong', 'mirik', 'kurseong', 'siliguri', 'gangtok', 'netarhat']);
const COASTAL_SLUGS = new Set(['digha', 'mandarmani', 'tajpur', 'bakkhali', 'puri', 'konark', 'chilika', 'paradip', 'gopalpur']);
const PILGRIMAGE_SLUGS = new Set(['puri', 'konark', 'deoghar', 'mayapur', 'nabadwip', 'tarapith', 'gangasagar', 'gaya', 'bodh-gaya', 'varanasi', 'prayagraj', 'ayodhya']);

function parseDurationHours(rawDuration: string, distanceKm: number): number {
  const hrMatch = rawDuration.match(/(\d+(?:\.\d+)?)\s*h/i);
  const minMatch = rawDuration.match(/(\d+)\s*m/i);
  const h = hrMatch ? parseFloat(hrMatch[1]) : 0;
  const m = minMatch ? parseInt(minMatch[1], 10) / 60 : 0;
  const total = h + m;
  if (total > 0.25) return Math.round(total * 10) / 10;
  return Math.max(1, Math.round((distanceKm / 48) * 10) / 10);
}

function buildCorridorProfile(input: RouteContentInput): CorridorProfile {
  const { route, fromCity, toCity, fromStateName, toStateName } = input;
  const highway = route.via.find((v) => /^(NH|SH|AH|Grand Trunk|Expressway)/i.test(v)) || '';
  const townStops = route.via.filter((v) => v !== highway);
  const isInterState = Boolean(
    fromStateName && toStateName && fromStateName.toLowerCase() !== toStateName.toLowerCase()
  );
  const isHillCorridor = HILL_SLUGS.has(route.from) || HILL_SLUGS.has(route.to);
  const isCoastalCorridor = COASTAL_SLUGS.has(route.to) || COASTAL_SLUGS.has(route.from);
  const isPilgrimageCorridor = PILGRIMAGE_SLUGS.has(route.to) || PILGRIMAGE_SLUGS.has(route.from);
  const estHours = parseDurationHours(route.duration, route.distance);
  const avgSpeedKmh = Math.max(20, Math.round(route.distance / estHours));

  let paceLabel = 'steady state & regional highway cruising';
  if (isHillCorridor) paceLabel = 'gradient hill-road driving with hairpin turns';
  else if (route.distance < 55) paceLabel = 'urban arterial & suburban ring-road transit';
  else if (avgSpeedKmh >= 52) paceLabel = 'four-lane National Highway expressway cruising';

  const originTransit: string[] = [];
  if (fromCity?.airport) originTransit.push(fromCity.airport);
  if (fromCity?.railway) originTransit.push(fromCity.railway);

  const destTransit: string[] = [];
  if (toCity?.airport) destTransit.push(toCity.airport);
  if (toCity?.railway) destTransit.push(toCity.railway);

  return {
    highway,
    townStops,
    isInterState,
    isHillCorridor,
    isCoastalCorridor,
    isPilgrimageCorridor,
    estHours,
    avgSpeedKmh,
    paceLabel,
    originTransit,
    destTransit,
    destHighlights: toCity?.landmarks?.slice(0, 4) || [],
    originHighlights: fromCity?.landmarks?.slice(0, 3) || [],
  };
}

function getSlugHash(slug: string): number {
  const NK_ROUTE_BRAND_SEED = 17;
  let hash = NK_ROUTE_BRAND_SEED;
  for (let i = 0; i < slug.length; i++) {
    hash = (hash * 31 + slug.charCodeAt(i)) % 1000003;
  }
  return hash;
}

function isReverseRoute(from: string, to: string): boolean {
  return from > to;
}

function getTravelTips(
  route: Route,
  profile: CorridorProfile,
  hash: number
): string[] {
  const { distance, fromName, toName } = route;
  const tips: string[] = [];
  const variant = hash % 6;

  const stopText = profile.townStops.length > 0
    ? `${profile.townStops.join(', ')}`
    : `${fromName}–${toName} highway midway halts`;

  if (distance < 100) {
    const firstTips = [
      `Under ${distance} km means ${fromName} to ${toName} completes comfortably in ${route.duration}; leaving before 8 AM avoids peak city-exit bottlenecks.`,
      `On short ${distance} km stretches, booking an AC Sedan keeps total fare lean while getting you directly to ${profile.destHighlights[0] || toName}.`,
      `Morning departures from ${fromName} clear market congestion smoothly, giving you a full working or sightseeing day in ${toName}.`,
      `Doorstep pickup avoids station transfers between ${fromName} and ${toName} — confirm with a small booking token via UPI for immediate cab allocation.`,
      `Keep light carry-on luggage for this ${route.duration} drive; drivers regularly schedule same-day return halts in ${toName}.`,
      `Outside peak office windows (8:30–10:30 AM and 5:30–8 PM), traffic flows quickly across this ${distance} km stretch.`,
    ];
    tips.push(firstTips[variant]);
  } else if (distance < 260) {
    const midTips = [
      `A 6:00–6:30 AM start from ${fromName} covers the ${distance} km ${profile.highway || 'highway'} leg before midday heat and urban congestion.`,
      `Plan one 15-minute refreshment stop near ${stopText} so you still arrive in ${toName} well within ${route.duration}.`,
      `FASTag is pre-fitted across all NK Cab cars, speeding through toll booths along ${profile.highway || `the ${fromName}–${toName} corridor`}.`,
      `With ${profile.estHours} hrs of road time, Ertiga or Innova Crysta offers noticeably better legroom for families carrying 3+ suitcases.`,
      `Booking a return leg on the same quote avoids evening scarcity when travelling back from ${toName} on Sundays.`,
      `Confirm any railway or airport drop deadline at ${profile.destTransit[0] || toName} upfront so dispatch builds a 45-minute buffer.`,
    ];
    tips.push(midTips[variant]);
  } else {
    const longTips = [
      `Departing ${fromName} between 4:30 AM and 5:30 AM keeps the ${distance} km run (~${route.duration}) well inside daylight arrival in ${toName}.`,
      `Your driver spaces two short meal/fuel halts around ${stopText} without rushing elderly passengers or children.`,
      `For ${distance} km+ highways averaging ~${profile.avgSpeedKmh} km/h, captain-seat Innova Crysta reduces fatigue markedly over compact sedans.`,
      `${profile.isInterState ? 'State-border permit & FASTag plaza charges are itemized upfront in your WhatsApp quote so no cash haggling happens at checkpoints.' : 'Highway toll fees are itemized clearly upfront in your confirmation quote before dispatch.'}`,
      `Carry hydration and offline directions/ID handy; monsoon months (July–September) warrant an extra 45-minute arrival buffer into ${toName}.`,
      `Lock long-haul vehicle allocation the evening prior with your small booking token so your highway-experienced driver stages early.`,
    ];
    tips.push(longTips[variant]);
  }

  if (profile.isHillCorridor) {
    tips.push(`Hill gradient stretches around ${toName} require turning off cabin AC on steep uphill hairpins for optimal engine torque — our hill-certified chauffeurs handle this smoothly.`);
  } else if (profile.isCoastalCorridor) {
    tips.push(`Weekend beach departures toward ${toName} peak Saturday mornings; booking Friday evening ensures priority Sedan or SUV allocation.`);
  } else if (profile.isPilgrimageCorridor) {
    tips.push(`Festive calendar surges near ${toName} (Puja, Ekadashi, or Shravan) bring local no-entry loops; our drivers drop at the closest permitted temple approach.`);
  } else if (profile.destHighlights.length > 0) {
    tips.push(`If visiting ${profile.destHighlights.slice(0, 2).join(' or ')} right after arrival in ${toName}, let dispatch include a 1–2 hour waiting add-on upfront.`);
  }

  if (profile.townStops.length > 0) {
    tips.push(`Key corridor towns en route — ${profile.townStops.join(', ')} — offer reliable family dhabas and fuel stations with clean restrooms.`);
  }

  return tips;
}

function getRoadDescription(
  route: Route,
  profile: CorridorProfile,
  hash: number
): string {
  const { distance, fromName, toName } = route;
  const v = hash % 4;
  const routeStops = profile.townStops.length > 0 ? profile.townStops.join(', ') : '';

  if (distance < 50) {
    const urban = [
      `This ${distance} km intra-region corridor between ${fromName} and ${toName} follows municipal arteries and bypass connectors. Drivers avoid bottlenecks near busy markets and arrive early via local feeder roads.`,
      `A ${route.duration} urban-connector run linking ${fromName} to ${toName}.Expect heavier movement around commercial chowks between 9–11 AM; outside rush hours, travel moves steadily.`,
      `Covering ${distance} km inside active city limits from ${fromName} to ${toName}, chauffeurs choose flyover and bypass stretches to trim travel delays.`,
      `Short ${distance} km transit across paved metropolitan roads between ${fromName} and ${toName} (~${profile.avgSpeedKmh} km/h average), suited to all AC Sedan and SUV options.`,
    ];
    return urban[v];
  }

  if (profile.isHillCorridor) {
    return `${fromName} to ${toName} spans ${distance} km mixing valley plains${profile.highway ? ` on ${profile.highway}` : ''} with winding mountain curves${routeStops ? ` past ${routeStops}` : ''}. Average speed stays around ${profile.avgSpeedKmh} km/h; NK Cab deploys drivers trained in steep gradient braking and fog visibility.`;
  }

  if (profile.highway) {
    const nhDesc = [
      `The primary spine connecting ${fromName} and ${toName} is ${profile.highway}, offering multi-lane surfaced carriageways${routeStops ? ` via ${routeStops}` : ''} with FASTag plazas and regular service stops.`,
      `Covering ${distance} km mostly along ${profile.highway}, cars cruise steadily at ~${profile.avgSpeedKmh} km/h${routeStops ? `, passing town intersections around ${routeStops}` : ''}.`,
      `${profile.highway} carries the bulk of this ${fromName}–${toName} route (~${route.duration})${routeStops ? ` through ${routeStops}` : ''}. Our dispatch tracks seasonal construction diversions and festival congestion along this stretch.`,
      `Route logs along ${profile.highway} from ${fromName} to ${toName} show smooth four-lane pacing${routeStops ? ` past ${routeStops}` : ''}, saving 20–30 minutes when departing early morning.`,
    ];
    return nhDesc[v];
  }

  const regionalDesc = [
    `The ${distance} km drive from ${fromName} to ${toName} blends surfaced district highways with state road connectors${routeStops ? ` passing ${routeStops}` : ''}, averaging ~${profile.avgSpeedKmh} km/h in normal daytime traffic.`,
    `Running ${distance} km (${route.duration}) between ${fromName} and ${toName}${routeStops ? ` via ${routeStops}` : ''}, road conditions support smooth AC Sedan, Ertiga, Innova Crysta, and Tempo Traveller travel year-round.`,
    `Chauffeurs navigate ${fromName} to ${toName} via established bypasses${routeStops ? ` and ${routeStops}` : ''} to sidestep local bazaar congestion and maintain steady ${profile.paceLabel}.`,
    `At ${distance} km across state and highway links${routeStops ? ` (${routeStops})` : ''}, pre-planned departure timing avoids railway-crossing halts and school-zone traffic.`,
  ];
  return regionalDesc[v];
}

function getBookingSteps(fromName: string, toName: string, hash: number) {
  const v = hash % 4;
  const s1 = [
    `Call or WhatsApp ${BUSINESS.phone} — speak directly to a dispatcher, zero bots, and name ${fromName} to ${toName}.`,
    `Submit the quick quote form or message ${BUSINESS.phone} on WhatsApp with your ${fromName} pickup landmark and target date.`,
    `Dial ${BUSINESS.phone} 24/7 or tap WhatsApp with pickup locality in ${fromName}, drop address in ${toName}, and group headcount.`,
    `Reach our dispatch desk at ${BUSINESS.phone} — share ${fromName}–${toName} timing, passenger count, and luggage volume.`,
  ][v];

  const s2 = [
    `Pick AC Sedan (1–4 pax), Ertiga/SUV (5–6 pax), Innova Crysta (7 pax), or Tempo Traveller (12–17 pax).`,
    `Receive an itemized upfront quote covering vehicle, fuel, driver bata, and estimated highway tolls.`,
    `Select one-way directional drop or round-trip package matched to your stay duration in ${toName}.`,
    `Review the clear total quote and confirm pickup window + flight/train details if transferring at a station.`,
  ][v];

  const s3 = [
    `Pay a small booking token advance via UPI/bank transfer (adjusted in final bill) to lock your cab dispatch.`,
    `Confirm cab allocation with a nominal UPI booking token — this guarantees driver assignment with zero last-minute cancellation.`,
    `Send the small confirmation token so dispatch locks your vehicle and sends driver details directly to your WhatsApp.`,
    `Lock the slot via small confirmation token advance; your driver name, mobile number, and car plate arrive within minutes.`,
  ][v];

  return [
    { step: 1, title: 'Share trip details', description: s1 },
    { step: 2, title: 'Lock cab & transparent quote', description: s2 },
    { step: 3, title: 'Token advance confirmation', description: s3 },
    { step: 4, title: 'Driver details on WhatsApp', description: `Driver photo/name, phone number, and vehicle registration arrive on WhatsApp ahead of pickup.` },
    { step: 5, title: 'Doorstep pickup & trip-end balance', description: `Chauffeur reaches your ${fromName} door 10–15 min early; pay remaining balance after reaching ${toName} via UPI, Cash, or Card.` },
  ];
}

function getRouteAboutContent(
  input: RouteContentInput,
  profile: CorridorProfile,
  hash: number
): string[] {
  const { route, fromCity, toCity, fromStateName, toStateName } = input;
  const isReverse = isReverseRoute(route.from, route.to);
  const idx = (hash + (isReverse ? 3 : 0)) % 6;

  const viaPhrase = profile.townStops.length > 0
    ? ` passing ${profile.townStops.slice(0, 3).join(', ')}`
    : profile.highway
      ? ` via ${profile.highway}`
      : '';

  const p1Pool = [
    `Travelling from ${route.fromName}${fromStateName ? ` (${fromStateName})` : ''} to ${route.toName}${toStateName ? ` (${toStateName})` : ''} covers ${route.distance} km in approximately ${route.duration}${viaPhrase}. NK Cab & Taxi operates private AC cabs daily on this corridor at pre-confirmed directional quotes with zero surge.`,
    `For the ${route.distance} km ${route.fromName}–${route.toName} road leg (${route.duration}), private door-to-door taxi dispatch eliminates multiple rail/bus transfers. Confirm pickup directly via ${BUSINESS.phone} with vehicle, fuel, and driver bata finalized upfront.`,
    `${route.fromName} to ${route.toName} involves ${profile.paceLabel} across ${route.distance} km${profile.highway ? ` led by ${profile.highway}` : ''}. Our verified chauffeurs run this stretch regularly and deliver you cleanly in about ${route.duration}.`,
    `Need an early-morning or midnight cab out of ${route.fromName} toward ${route.toName}? The ${route.distance} km run averages ~${profile.avgSpeedKmh} km/h (${route.duration}) with clean Sedans, SUVs, Innova Crystas, and Tempo Travellers ready 24/7.`,
    `Booked directly through ${BUSINESS.phone}, a ${route.fromName} to ${route.toName} cab gives families and executives dedicated highway comfort across ${route.distance} km${viaPhrase} — without surge algorithms or sudden driver cancellations.`,
    `${route.distance} km separates ${route.fromName} from ${route.toName}, roughly ${route.duration} door-to-door.${profile.isInterState ? ` Crossing from ${fromStateName} into ${toStateName}, commercial border permits and tolls are itemized upfront.` : ` Operating inside ${fromStateName || 'the state'}, single-state permits keep highway clearance swift.`}`,
  ];

  const fleetSummary = route.distance >= 300
    ? `Over a ${route.distance} km run, many families prefer the **Toyota Innova Crysta** (captain seats, dual AC) or **Maruti Ertiga SUV** (6 passengers, ample boot room), while **AC Sedans** (Dzire/Amaze) serve budget 1–4 passenger trips and **12-seater Tempo Travellers** handle group departures.`
    : `For this ${route.distance} km leg, **AC Sedans** (Swift Dzire / Honda Amaze) suit 1–4 passengers economically; families carrying 3–4 bags step up to **Maruti Ertiga** or **Innova Crysta** (6–7 pax); and **Tempo Travellers** carry 8–17 travellers together.`;

  let localContextPara = '';
  if (!isReverse) {
    const destFact = toCity?.description || `${route.toName} is a key destination in ${toStateName || 'East India'}.`;
    const spots = profile.destHighlights.length > 0
      ? ` Upon arrival you have direct access to ${profile.destHighlights.join(', ')}.`
      : '';
    const transit = profile.destTransit.length > 0
      ? ` Chauffeurs drop smoothly at ${profile.destTransit.join(' and ')} terminals, hotels, or residential addresses.`
      : '';
    localContextPara = `${destFact}${spots}${transit}`;
  } else {
    const pickupList = [...profile.originTransit, ...profile.originHighlights].slice(0, 4);
    const originFact = fromCity?.description ? `${fromCity.description.split('.')[0]}. ` : '';
    const pickupNote = pickupList.length > 0
      ? `Doorstep pickups operate 24/7 across ${pickupList.join(', ')} and surrounding wards.`
      : `Doorstep pickups cover all residential neighborhoods, industrial gates, and transit junctions across ${route.fromName}.`;
    const dropNote = profile.destTransit.length > 0
      ? ` Whether connecting onward via ${profile.destTransit.join(' or ')} or checking into central ${route.toName}, drop timing is planned with highway buffer.`
      : ` Door-to-door drops extend to every sector and hotel zone in ${route.toName}.`;
    localContextPara = `${originFact}${pickupNote}${dropNote}`;
  }

  return [p1Pool[idx], fleetSummary, localContextPara];
}

function getRouteDeepGuide(
  input: RouteContentInput,
  profile: CorridorProfile,
  hash: number
): string[] {
  const { route, fromStateName, toStateName } = input;
  const angle = hash % 6;

  const transitBridge = profile.originTransit.length > 0 || profile.destTransit.length > 0
    ? `Travellers connecting via ${[...profile.originTransit, ...profile.destTransit].slice(0, 2).join(' and ')} save substantial luggage-hauling hassle by taking a single private cab from ${route.fromName} to ${route.toName} — your driver coordinates arrival delays automatically.`
    : `Door-to-door service between ${route.fromName} and ${route.toName} cuts out station autos, crowded bus bays, and rigid departure timetables over this ${route.distance} km stretch.`;

  const borderRule = profile.isInterState
    ? `Because this trip crosses between ${fromStateName} and ${toStateName}, highway FASTag tolls and applicable inter-state commercial tax are stated cleanly in your advance WhatsApp quotation before dispatch.`
    : `Remaining inside ${fromStateName || 'one state'} simplifies permit clearance across ${route.fromName}–${route.toName}; expected toll plazas${profile.highway ? ` on ${profile.highway}` : ''} are disclosed upfront and paid transparently.`;

  const stopRule = profile.townStops.length > 0
    ? `Chauffeurs pace the ${route.duration} drive cleanly with planned 15-minute restroom and meal stops near ${profile.townStops.slice(0, 3).join(', ')}.`
    : `Your driver times refreshment stops at well-lit family highways restaurants roughly midway along the ${route.distance} km stretch.`;

  const terrainAdvice = profile.isHillCorridor
    ? `Hill-sector stretches require steady low-gear climbing and experienced mountain braking, so every driver assigned to ${route.toName} holds hill-route vetting.`
    : profile.isCoastalCorridor
      ? `Coastal holiday corridors toward ${route.toName} build heavy weekend volume; early 5:30 AM departures beat expressway plaza queues cleanly.`
      : profile.isPilgrimageCorridor
        ? `Temple-town entry restrictions around ${route.toName} change during festival dates; route-familiar drivers navigate drop barricades cleanly.`
        : `Consistent ${profile.avgSpeedKmh} km/h pacing works smoothly on daytime runs; late-night trips run with GPS location sharing available for family.`;

  const structuralAngles: string[][] = [
    [
      `Operational breakdown for ${route.fromName} → ${route.toName}: ${route.distance} km road length taking ~${route.duration} at ${profile.avgSpeedKmh} km/h via ${profile.highway || (profile.townStops[0] || 'regional highways')}. ${stopRule}`,
      `${transitBridge} ${borderRule}`,
      `${terrainAdvice} Dispatch locks only after a small UPI confirmation token (deducted from total fare), ensuring reliable pickup without operator or customer no-shows.`,
    ],
    [
      `${transitBridge} Compared with splitting trains plus local autos, one dedicated car between ${route.fromName} and ${route.toName} keeps seniors, kids, and luggage together for ${route.duration}.`,
      `${terrainAdvice} ${stopRule}`,
      `${borderRule} Pay the remaining balance on arrival in ${route.toName} via Cash, UPI, or Card.`,
    ],
    [
      `Distance & pacing reality check: ${route.fromName} to ${route.toName} is ${route.distance} km with ${profile.paceLabel}. Leaving before 7 AM consistently trims 20–35 minutes off peak afternoon arrival.`,
      `${borderRule} ${stopRule}`,
      `Corporate travelers, hospital visitors, and families along ${route.fromName}–${route.toName} can request a 5% or 18% GST invoice sent on WhatsApp within 24 hours.`,
    ],
    [
      `Smart planning around ${route.fromName}${profile.originHighlights[0] ? ` (including pickups near ${profile.originHighlights[0]})` : ''}: share your exact landmark or flight/train ID on WhatsApp at ${BUSINESS.phone} so dispatch assigns the closest staged cab.`,
      `${stopRule} ${terrainAdvice}`,
      `${borderRule} Your confirmed driver name, mobile number, and car plate arrive immediately once your token confirmation is processed.`,
    ],
    [
      `${profile.isInterState ? `Cross-state highway travel from ${fromStateName} into ${toStateName}` : `Direct intra-state transfer across ${route.fromName}–${route.toName}`} relies on vehicle readiness: tires, cabin AC, and FASTag balance are checked before every ${route.distance} km run.`,
      `${transitBridge} ${stopRule}`,
      `${terrainAdvice} Free rescheduling applies up to 4 hours prior to departure.`,
    ],
    [
      `Doorstep timing matters on the ${route.fromName}–${route.toName} route (~${route.duration}). Our chauffeur stages 10–15 minutes early in ${route.fromName}, loads luggage, and follows live highway updates${profile.highway ? ` along ${profile.highway}` : ''}.`,
      `${borderRule} ${terrainAdvice}`,
      `Whether booking a lean one-way drop or retaining the car for local meetings around ${profile.destHighlights[0] || route.toName}, terms stay fixed before ignition.`,
    ],
  ];

  return structuralAngles[angle];
}

function getRouteTripTypes(route: Route, profile: CorridorProfile, hash: number): string {
  const idx = hash % 4;
  if (route.distance <= 130) {
    const shortVariants = [
      `At ${route.distance} km (${route.duration}), passengers split cleanly between single-leg One-Way drops and same-day Round Trips where the car waits 3–6 hours in ${route.toName} before returning.`,
      `For short ${route.distance} km runs between ${route.fromName} and ${route.toName}, bundling a same-day Round Trip often costs significantly less than two separate bookings if you return within 8 hours.`,
      `Choose a One-Way drop to ${route.toName} with zero return charges if staying overnight, or a dedicated Round-Trip cab for back-and-forth court, medical, or factory visits.`,
      `Short-corridor travelers from ${route.fromName} frequently retain the vehicle for local stops in ${toNameSafe(route)} before heading back — share your return hour for one combined quote.`,
    ];
    return shortVariants[idx];
  }

  const longVariants = [
    `Over ${route.distance} km (${route.duration}), One-Way cabs save up to 40–50% when you do not return immediately because empty-return fees are omitted. Round Trips keep the same driver for 2–5 day itineraries.`,
    `Choose One-Way billing for direct relocation, college drops, or terminal transfers into ${route.toName}. For family sightseeing${profile.destHighlights[0] ? ` around ${profile.destHighlights[0]}` : ''}, Multi-Day Round Trips keep one chauffeur dedicated throughout.`,
    `Directional One-Way trips between ${route.fromName} and ${route.toName} charge a single leg plus actual tolls. Return or Multi-Day packages include full driver night allowance transparently upfront.`,
    `Both One-Way drops and multi-day Round Trips operate 24/7 on this ${route.distance} km corridor — confirm your travel format when messaging ${BUSINESS.phone} so quotes match exact usage.`,
  ];
  return longVariants[idx];
}

function toNameSafe(route: Route): string {
  return route.toName;
}

function getRouteSafety(route: Route, profile: CorridorProfile, hash: number): string {
  const idx = hash % 4;
  const nightGuidance = profile.isHillCorridor
    ? `Daylight departure is strongly preferred on hill stretches near ${route.toName} to ensure clear visibility around mountain bends.`
    : route.distance < 200
      ? `Well-lit highway sections make 24/7 night departures between ${route.fromName} and ${route.toName} smooth for solo or family flyers.`
      : `For ${route.distance} km overnight trips, two scheduled rest halts and continuous GPS tracking keep safety tight.`;

  const base = [
    `Every car dispatched on ${route.fromName}–${route.toName} undergoes pre-trip brake, AC, and tire inspection, operated by a police-verified chauffeur with 5+ years of highway mileage. ${nightGuidance}`,
    `Police-verified drivers, valid commercial permits, working rear seatbelts, and live GPS location links come standard across ${route.fromName} to ${route.toName}. ${nightGuidance}`,
    `Ahead of pickup in ${route.fromName}, you receive the chauffeur's verified name, direct phone, and cab registration on WhatsApp so family can track your ${route.distance} km trip cleanly. ${nightGuidance}`,
    `Safety checks are baked into dispatch across ${profile.highway || `${route.fromName}–${route.toName}`}: commercial-licensed vetted drivers, sanitized AC interiors, and 24/7 operator phone support (${BUSINESS.phone}). ${nightGuidance}`,
  ];
  return base[idx];
}

function getRouteBestTime(route: Route, profile: CorridorProfile, hash: number): string {
  const idx = hash % 4;
  if (route.distance < 80) {
    return [
      `Depart ${route.fromName} before 8:15 AM or after 11:30 AM to cross urban approaches into ${route.toName} smoothly in under ${route.duration}.`,
      `Morning departures (6:30–8:00 AM) and late-evening slots (post 7:30 PM) routinely trim 20 minutes on the ${route.fromName}–${route.toName} leg.`,
      `Avoid 5:00–7:30 PM weekday rush around city junctions; all 24/7 departures carry zero peak surcharge.`,
      `For morning meetings or station deadlines in ${route.toName}, allow an extra 25 minutes during monsoon afternoons.`,
    ][idx];
  }
  const slot = route.distance >= 320 ? '4:30 AM–5:30 AM' : '5:30 AM–6:45 AM';
  return [
    `The optimal window out of ${route.fromName} is ${slot}, putting you past expressway toll bottlenecks${profile.townStops[0] ? ` and ${profile.townStops[0]}` : ''} with daylight arrival in ${route.toName}.`,
    `Starting at ${slot} covers most of the ${route.distance} km leg while highways run free and cabin cooling works efficiently; weekday runs are noticeably quieter than Sundays.`,
    `${profile.isHillCorridor ? `Morning departures (${slot}) reach hill sections before afternoon mist rolls over ${route.toName}.` : `Departing between ${slot} turns the ${route.duration} drive into a relaxed half-day run, leaving afternoon hours free in ${route.toName}.`}`,
    `Peak Durga Puja, Chhath, and long-weekend holiday departures from ${route.fromName} should be reserved 24–48 hours early; our ${slot} departures run flat-quoted with zero surge.`,
  ][idx];
}

function getRouteWhyBook(input: RouteContentInput, profile: CorridorProfile, hash: number): string[] {
  const { route } = input;
  const v = hash % 4;
  const sets = [
    [
      `Private door-to-door ${route.fromName}–${route.toName} pickup eliminates train platform waits and final-mile station auto haggling across ${route.distance} km.`,
      `Quotes include vehicle, fuel, and driver bata upfront; FASTag tolls${profile.isInterState ? ' and state-border taxes' : ''} are flagged before departure with zero hidden surprise.`,
      `A small booking token advance confirms vehicle staging and guarantees no last-minute app-cab cancellation.`,
    ],
    [
      `Chauffeurs experienced on ${profile.highway || `${route.fromName}–${route.toName}`} avoid local traffic bottlenecks and select clean, reliable family food stops.`,
      `Direct operator phone support (${BUSINESS.phone}) 24/7 means a real coordinator resolves timing shifts immediately — never automated chat loops.`,
      `Multiple verified vehicle tiers from economy AC Sedan to captain-seat Innova Crysta and group Tempo Travellers with GST billing available.`,
    ],
    [
      `True one-way drop savings on the ${route.distance} km leg — pay only for your direction when not returning, or retain the same chauffeur for multi-day rounds.`,
      `Pre-confirmed quotation never climbs during rain, 3 AM flight runs, or festive travel days in ${route.fromName} or ${route.toName}.`,
      `Driver name, phone, and vehicle plate arrive on WhatsApp promptly upon token confirmation.`,
    ],
    [
      `Punctual 10–15 minute early staging in ${route.fromName}${profile.originTransit[0] ? ` (covering ${profile.originTransit[0]})` : ''} keeps train/flight schedules stress-free.`,
      `Clean, air-conditioned, GPS-tracked fleet maintained at authorized centres for steady highway reliability across ${route.duration}.`,
      `Flexible balance settlement at trip end in ${route.toName} via UPI, Cash, or Card.`,
    ],
  ];
  return sets[v];
}

function getRouteLocalTips(route: Route, profile: CorridorProfile, hash: number): string[] {
  const v = hash % 4;
  const stopHint = profile.townStops.length > 0
    ? `Good tea and washroom breaks fall around ${profile.townStops.slice(0, 2).join(' and ')}.`
    : `Ask your chauffeur for clean highway restaurant halts roughly midway.`;

  const sets = [
    [
      `Share exact gate or building landmarks in ${route.fromName} and ${route.toName} when messaging ${BUSINESS.phone} so staging is pin-accurate.`,
      `${stopHint} Keep charging cables and drinking water handy inside the cabin.`,
      `Carry a photo ID for intercity hotel check-ins or station entry at ${route.toName}.`,
    ],
    [
      `If flying into ${profile.originTransit[0] || route.fromName} or catching an onward train at ${profile.destTransit[0] || route.toName}, attach flight/train numbers so dispatch tracks delays automatically.`,
      `${stopHint} For children or senior citizens, mention preferred break timings beforehand.`,
      `FASTag is built in — tolls are settled transparently per quote or actual plaza receipts.`,
    ],
    [
      `Count large hard-shell suitcases honestly before selecting car class: 3+ suitcases over ${route.distance} km fit far more comfortably in an Ertiga or Innova than a compact sedan boot.`,
      `${stopHint} Morning snacks before 6 AM departure reduce midday drowsiness.`,
      `Save the WhatsApp driver card sent at confirmation for quick coordination at pickup.`,
    ],
    [
      `Request a GST invoice note during quote booking if travelling for corporate meetings between ${route.fromName} and ${route.toName}.`,
      `${stopHint} Monsoon travel needs a 30–45 min cushion for wet highway stretches.`,
      `Same-day return requirements should be flagged upfront to lock lower waited-return tariffs.`,
    ],
  ];
  return sets[v];
}

export function getRouteExtendedFAQs(input: RouteContentInput): { question: string; answer: string }[] {
  const route = { ...input.route, duration: formatDuration(input.route.duration) };
  const { fromCity, toCity } = input;
  const profile = buildCorridorProfile({ ...input, route });
  const hash = getSlugHash(route.slug);
  const v = hash % 4;

  const fareAnswers = [
    `Personalized quotes for the ${route.distance} km ${route.fromName}–${route.toName} corridor depend on car class (Sedan, Ertiga, Innova Crysta, or Tempo) and trip format (One-Way vs Round Trip). Message ${BUSINESS.phone} on WhatsApp for a 2-minute flat quote.`,
    `Fares cover AC vehicle, fuel, and driver bata for the ${route.duration} drive; tolls${profile.isInterState ? ' and state-border permits' : ''} are itemized upfront. One-way drops exclude return charges — WhatsApp ${BUSINESS.phone} for today's exact quote.`,
    `Every ${route.fromName} to ${route.toName} (${route.distance} km) quotation is confirmed surge-free before departure via ${BUSINESS.phone} — no festival multipliers or surprise end-of-trip additions.`,
    `Rates vary transparently between 4-seater Sedans, 6–7 seater SUVs, and 12-seater Tempo Travellers over ${route.distance} km. Share your date and pickup point on WhatsApp (${BUSINESS.phone}) for an instant quote.`,
  ];

  const distanceAnswers = [
    `The road distance from ${route.fromName} to ${route.toName} is ${route.distance} km, averaging ${route.duration} (~${profile.avgSpeedKmh} km/h)${profile.highway ? ` along ${profile.highway}` : ''}${profile.townStops.length > 0 ? ` passing ${profile.townStops.join(', ')}` : ''}.`,
    `${route.fromName} to ${route.toName} covers ${route.distance} km by car (~${route.duration}).${profile.townStops.length > 0 ? ` Route towns include ${profile.townStops.join(', ')}.` : ''} Early 5–6 AM starts trim up to 30 minutes.`,
    `Expect roughly ${route.distance} km and ${route.duration} drive time between ${route.fromName} and ${route.toName} under ${profile.paceLabel}.`,
    `Driving from ${route.fromName} to ${route.toName} takes around ${route.duration} over ${route.distance} km${route.via.length > 0 ? ` via ${route.via.join(', ')}` : ''}.`,
  ];

  const faqs: { question: string; answer: string }[] = [
    { question: `How much does a cab from ${route.fromName} to ${route.toName} cost?`, answer: fareAnswers[v] },
    { question: `What is the distance and travel time from ${route.fromName} to ${route.toName}?`, answer: distanceAnswers[v] },
    {
      question: `Is one-way cab available from ${route.fromName} to ${route.toName}?`,
      answer: `Yes — directional one-way drops operate 24/7 over this ${route.distance} km route so you never pay empty return fare. Confirm via ${BUSINESS.phone}.`,
    },
    {
      question: `Which cars can I book for ${route.fromName} to ${route.toName}?`,
      answer: route.distance >= 280
        ? `Choose Innova Crysta (7 pax, ideal for ${route.distance} km highway comfort), Maruti Ertiga SUV (6 pax), AC Sedan Dzire/Amaze (4 pax), or 12-seater Tempo Traveller.`
        : `Choose AC Sedan Dzire/Amaze (4 pax), Ertiga SUV (6 pax), Innova Crysta (7 pax), or Tempo Traveller (12+ pax) — all sanitized and GPS-tracked.`,
    },
    {
      question: `How is the ${route.fromName} to ${route.toName} cab confirmed?`,
      answer: `Call or WhatsApp ${BUSINESS.phone} or submit the online form. After reviewing your itemized quote, pay a small booking token advance via UPI (adjusted in final fare) to receive driver name and car registration immediately.`,
    },
    {
      question: `Is ${route.fromName} to ${route.toName} safe for night or early-morning travel?`,
      answer: getRouteSafety(route, profile, hash),
    },
    {
      question: `Are highway tolls and permits included in the quote?`,
      answer: `${profile.isInterState ? 'Both FASTag highway tolls and inter-state border permit fees' : 'All FASTag tolls and parking fees'} on the ${route.fromName}–${route.toName} route are flagged upfront before booking with zero hidden markup.`,
    },
    {
      question: `What is the cancellation and rescheduling policy?`,
      answer: `Plans shifted? Call ${BUSINESS.phone} up to 4 hours before scheduled departure for free rescheduling or cancellation support.`,
    },
  ];

  if (fromCity?.airport || toCity?.airport) {
    faqs.push({
      question: `Do you handle airport transfers on the ${route.fromName} to ${route.toName} route?`,
      answer: `${fromCity?.airport ? `Pickups from ${fromCity.airport} include live flight monitoring and arrival name-board pickup.` : ''} ${toCity?.airport ? `Drops at ${toCity.airport} include timed departure buffer for this ${route.duration} highway leg.` : ''} Operated 24/7 with zero midnight surge.`,
    });
  }

  if (fromCity?.railway || toCity?.railway) {
    faqs.push({
      question: `Can my cab pick up or drop at railway stations between ${route.fromName} and ${route.toName}?`,
      answer: `Yes — we run 24/7 station transfers connecting ${[fromCity?.railway, toCity?.railway].filter(Boolean).join(' and ')} directly to your doorstep without waiting queues.`,
    });
  }

  return faqs;
}

export function getRouteHindiFAQs(input: RouteContentInput): { question: string; answer: string; lang: string }[] {
  const route = { ...input.route, duration: formatDuration(input.route.duration) };
  const hash = getSlugHash(route.slug);
  const v = hash % 3;

  const hindiSets = [
    [
      { question: `${route.fromName} se ${route.toName} cab ka quote kaise milega?`, answer: `Sedan, SUV (Ertiga/Innova Crysta), aur Tempo Traveller available hain. WhatsApp ya call karein ${BUSINESS.phone} par aur 2 minute mein fixed quotation paayein.`, lang: 'hi' },
      { question: `${route.fromName} se ${route.toName} kitna dur hai?`, answer: `Road distance ${route.distance} km hai aur safar mein lagbhag ${route.duration} lagte hain.${route.via.length > 0 ? ` Route ${route.via.slice(0, 3).join(', ')} se hokar guzarta hai.` : ''}`, lang: 'hi' },
      { question: `Booking confirm karne ke liye kya process hai?`, answer: `Quote confirm hone ke baad chhota sa UPI booking token advance cab dispatch lock karta hai (jo final bill mein adjust hota hai) aur driver details WhatsApp par aa jaati hain.`, lang: 'hi' },
    ],
    [
      { question: `${route.fromName} se ${route.toName} one-way taxi milti hai kya?`, answer: `Haan, one-way cab 24/7 uplabdh hai — sirf ek taraf ka safar aur wapsi ka koi extra charge nahi. Call karein ${BUSINESS.phone}.`, lang: 'hi' },
      { question: `${route.fromName} to ${route.toName} ke liye kaun si gaadi best hai?`, answer: `4 logo ke liye AC Sedan (Dzire), 5–7 family ke liye Ertiga ya Innova Crysta, aur bade group ke liye Tempo Traveller sabse convenient hai.`, lang: 'hi' },
      { question: `Kya highway toll aur parking extra hote hain?`, answer: `Haan, highway tolls aur state permits upfront quote mein clearly bata diye jaate hain — koi hidden charge nahi.`, lang: 'hi' },
    ],
    [
      { question: `${route.fromName} se ${route.toName} subah 4 baje ya raat ko cab milegi?`, answer: `Bilkul — ${BUSINESS.name} 24/7 chalti hai aur early morning ya late night pickup par koi extra surge nahi lagta. Book karein ${BUSINESS.phone}.`, lang: 'hi' },
      { question: `Safar mein kitna samay lagta hai?`, answer: `${route.distance} km ke liye karib ${route.duration} lagte hain. Subah jaldi nikalne se traffic kam milta hai.`, lang: 'hi' },
      { question: `Payment kaise kar sakte hain?`, answer: `Booking confirm token UPI se aur baaki balance trip complete hone par Cash, UPI ya Card se de sakte hain. GST bill bhi milta hai.`, lang: 'hi' },
    ],
  ];

  return hindiSets[v];
}

function getSeasonalContent(route: Route, profile: CorridorProfile): string | null {
  const tLower = route.toName.toLowerCase();
  if (profile.isHillCorridor) {
    return `🌸 **Spring & Autumn Peak (March–May, October–November)**: Clear mountain visibility along the ${route.fromName}–${route.toName} corridor makes this the busiest window for Kanchenjunga and valley views.\n\n☔ **Monsoon Advisory (July–September)**: Heavy hill rainfall can require brief speed moderation — leave by morning with a 45-minute buffer.\n\n❄️ **Winter Season (December–February)**: Crisp mountain weather attracts peak holiday demand toward ${route.toName}; reserve your Innova or SUV ahead.`;
  }
  if (profile.isCoastalCorridor) {
    return `☀️ **Best Coastal Window (October–March)**: Cool sea breeze makes ${route.fromName} to ${route.toName} beach runs ideal; leave at 5:30 AM on Saturdays to clear weekend highway traffic.\n\n🎡 **Festival Crowds**: Peak dates in ${route.toName} see heavy diversions — book 48 hours early to lock verified vehicle dispatch.`;
  }
  if (profile.isPilgrimageCorridor) {
    return `🔱 **Festival & Pilgrimage Peaks**: Major temple calendars near ${route.toName} bring strict local one-way vehicle loops; our chauffeurs coordinate exact barricaded drop points cleanly via ${BUSINESS.phone}.`;
  }
  if (route.from === 'kolkata' || route.to === 'kolkata' || tLower.includes('ranchi') || tLower.includes('patna')) {
    return `🎉 **Durga Puja & Chhath Peak (September–November)**: Intercity demand surges strongly on the ${route.fromName}–${route.toName} route — quotes stay 100% surge-free, and early booking secures your preferred car class.`;
  }
  return null;
}

export function generateRoutePageContent(input: RouteContentInput) {
  const route = { ...input.route, duration: formatDuration(input.route.duration) };
  const normalizedInput = { ...input, route };
  const profile = buildCorridorProfile(normalizedInput);
  const hash = getSlugHash(route.slug);

  return {
    aboutContent: getRouteAboutContent(normalizedInput, profile, hash),
    travelTips: getTravelTips(route, profile, hash),
    roadDescription: getRoadDescription(route, profile, hash),
    bookingSteps: getBookingSteps(route.fromName, route.toName, hash),
    faqs: [...getRouteExtendedFAQs(normalizedInput), ...getRouteHindiFAQs(normalizedInput)],
    reverseRouteSlug: `${route.to}-to-${route.from}`,
    reverseRouteLabel: `${route.toName} to ${route.fromName}`,
    seasonalContent: getSeasonalContent(route, profile),
    inclusions: {
      included: [
        `Fuel for complete ${route.distance} km trip`,
        'Police-verified highway chauffeur',
        'Sanitized, air-conditioned GPS-tracked cab',
        `24/7 dispatch support (${BUSINESS.phone})`,
        'Upfront disclosure of tolls & state permits',
      ],
      excluded: [
        'Highway tolls, parking & state entry taxes (billed at actuals)',
        'Personal meals & sightseeing entry tickets',
        'Unplanned detours outside agreed itinerary',
      ],
    },
    vehicleGuide: [
      { name: 'Sedan', models: 'Swift Dzire / Honda Amaze', seats: '4 passengers', bags: '2 large bags', bestFor: 'Lean one-way drops & solo/couple travel' },
      { name: 'SUV', models: 'Maruti Ertiga / Toyota Innova', seats: '6 passengers', bags: '3–4 bags', bestFor: 'Families needing extra boot & legroom' },
      { name: 'Innova Crysta', models: 'Toyota Innova Crysta', seats: '7 passengers', bags: '4 large bags', bestFor: 'Captain-seat long-haul highway comfort' },
      { name: 'Tempo Traveller', models: 'Force Tempo Traveller', seats: '12–17 passengers', bags: 'Group carrier', bestFor: 'Group tours, weddings & corporate offsites' },
    ],
    whyBook: getRouteWhyBook(normalizedInput, profile, hash),
    safety: getRouteSafety(route, profile, hash),
    bestTime: getRouteBestTime(route, profile, hash),
    tripTypes: getRouteTripTypes(route, profile, hash),
    deepGuide: getRouteDeepGuide(normalizedInput, profile, hash),
    localTips: getRouteLocalTips(route, profile, hash),
    keyHighlights: [
      { label: 'Distance', value: `${route.distance} km` },
      { label: 'Est. Time', value: route.duration },
      { label: 'Avg. Pace', value: `~${profile.avgSpeedKmh} km/h` },
      { label: 'Corridor', value: profile.highway || (profile.isInterState ? 'Inter-State' : 'Regional') },
      { label: 'Confirmation', value: 'Token Advance' },
      { label: 'Support', value: '24/7 Human Desk' },
    ],
    popularKeywords: [
      `${route.fromName} to ${route.toName} cab`,
      `${route.fromName} to ${route.toName} one way taxi`,
      `${route.fromName} to ${route.toName} distance (${route.distance} km)`,
      `${route.fromName} to ${route.toName} Innova Crysta`,
      `${route.fromName} to ${route.toName} round trip cab`,
      `${route.toName} to ${route.fromName} return taxi`,
      ...(profile.highway ? [`${route.fromName} to ${route.toName} via ${profile.highway}`] : []),
      ...(fromCityNameKeyword(normalizedInput)),
    ],
  };
}

function fromCityNameKeyword(input: RouteContentInput): string[] {
  const { route, fromCity, toCity } = input;
  const extras: string[] = [];
  if (fromCity?.airport) extras.push(`${fromCity.airport} to ${route.toName} cab`);
  if (toCity?.airport) extras.push(`${route.fromName} to ${toCity.airport} taxi`);
  return extras;
}
