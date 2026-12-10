import { BUSINESS } from './data';

interface ServiceContentInput {
  cityName: string;
  stateName: string;
  stateSlug: string;
  citySlug: string;
  landmarks?: string[];
  airport?: string;
  railway?: string;
}

function getHash(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) h += s.charCodeAt(i);
  return h;
}

// ─────────────────────────────────────────────────────────────
// LOCAL TAXI SERVICE
// ─────────────────────────────────────────────────────────────
export function generateLocalServiceContent(input: ServiceContentInput) {
  const { cityName, stateName, landmarks, airport, railway } = input;
  const landmarkList = landmarks?.slice(0, 6).join(', ') || 'railway station, bus stand, major markets';
  const h = getHash(cityName + 'local');
  const v = h % 5;

  const aboutVariants = [
    // Variant 0 — NK-specific, practical and direct
    [
      `NK Cab & Taxi runs local cab service in ${cityName} the way it should be run — you call ${BUSINESS.phone}, a real person confirms your booking in two minutes, and the driver shows up at your door before you expected. No app, no algorithms — your personalised quotation is confirmed before you book. AC cars, verified drivers, and a quotation confirmed before you book, whether it's 2 PM or 2 AM.`,
      `Our ${cityName} local packages work around actual usage: the 4-hour / 40-km Sedan package covers a hospital visit, bank run, or 2–3 errands comfortably. The 8-hour / 80-km package handles a full day of travel — meetings across town, sightseeing, or having a car available for the day without committing to each trip separately. For the best fare, WhatsApp ${BUSINESS.phone}.`,
      `What makes NK Cab different from app-based services in ${cityName}: the same driver stays with you the entire trip (no handoffs), rates are fixed before you confirm (no revision at pickup), and the car actually comes to your door (not 200 metres away on a busy road). Drivers know ${cityName}'s one-way streets, hospital gates, and which market lane to use.`,
      `All our ${cityName} local vehicles are AC, GPS-tracked, and cleaned between bookings. Swift Dzire and Honda Amaze for solo and small groups, Maruti Ertiga and Toyota Innova for families, Innova Crysta for premium day-bookings, and Tempo Traveller for groups of 10+. Driver is police-verified with a valid commercial licence.`,
      `To book a local taxi in ${cityName}: WhatsApp or call ${BUSINESS.phone}. Tell us your pickup address, your itinerary or first stop, your preferred vehicle, and the time. Confirm with a small booking token via UPI to receive driver name, vehicle number, and contact in under 2 minutes — settle the balance at trip end via Cash, UPI, or Card.`,
      `NK Cab & Taxi covers every area of ${cityName} for local taxi pickup: ${landmarkList}${railway ? `, ${railway}` : ''}${airport ? `, ${airport}` : ''}. Corporate clients can ask about monthly packages with GST billing. Available 24/7, including Durga Puja, Eid, and New Year.`,
    ],
    // Variant 1 — Conversational, problem-first
    [
      `Getting around ${cityName} on a busy weekday — hospital appointment in the morning, school pickup in the afternoon, grocery run in the evening — is exactly the kind of situation our local taxi service was built for. NK Cab & Taxi runs local cab service in ${cityName} with AC cars, straightforward quotations, and no surprises whatsoever. Call ${BUSINESS.phone} and we'll have a driver confirmed in under 2 minutes.`,
      `Our local packages in ${cityName} are built around how people actually use a cab. The 4-hour / 40-km package covers a handful of errands, a hospital visit, or a few meetings. The 8-hour / 80-km package covers a full day of city travel — perfect for business calls across town, sightseeing, or when you need a cab on standby. SUV and Innova packages available for groups. Share your trip details on WhatsApp at ${BUSINESS.phone} for a personalised quotation.`,
      `What sets our local cab apart from apps in ${cityName}: fixed rates, no cancellations after you confirm, the same driver for your entire trip, and drivers who actually know ${cityName}'s one-ways and shortcuts. Our local cab customers include hospital patients, corporate executives, school parents, and tourists — they stay because the service is dependable.`,
      `Our drivers know ${cityName} well — from the quickest route from the station to a particular mohalla, to which hospital gate to use for outpatient visits. That local knowledge saves you time and frustration. All cars are AC, sanitized, and GPS-tracked. A small token advance confirms cab dispatch, and the balance is settled at trip end via Cash, UPI, or Card.`,
      `Book local taxi in ${cityName}: call ${BUSINESS.phone} or WhatsApp. Tell us your pickup address, first destination, and how long you roughly need the cab. We assign a driver who stays with you for the duration. Available 24/7, 365 days — including Durga Puja, Diwali, and public holidays, with your quotation confirmed before you book.`,
      `NK Cab & Taxi covers all areas in ${cityName} for local taxi: ${landmarkList}${railway ? `, ${railway}` : ''}. Whether you live in a main locality or a residential colony on the outskirts — our drivers know the way. For office-goers who need daily morning-evening service, ask us about monthly packages.`,
    ],
    // Variant 2 — Feature-led, trust signals
    [
      `NK Cab & Taxi has been providing local taxi service in ${cityName}, ${stateName} since ${BUSINESS.foundYear}. If you need a cab for a short trip or an all-day booking, our local packages have you covered. What makes the difference: police-verified drivers, AC cars, and quotations confirmed before you book, whatever the day or season. Call ${BUSINESS.phone} to book.`,
      `Local packages in ${cityName} — 4-hour/40-km: ideal for hospital visits, bank work, or 2–3 short stops. 8-hour/80-km: suitable for full-day city travel, corporate meetings, or guided sightseeing. SUV and Innova Crysta packages for larger groups. Share your trip details on WhatsApp at ${BUSINESS.phone} for a personalised quotation.`,
      `Unlike app cabs, NK Cab & Taxi local taxi in ${cityName} doesn't cancel after accepting, and doesn't ask you to walk 200 metres to the 'closest point.' The driver comes to your door, waits while you finish an errand, and takes you where you need to go — without drama.`,
      `Our vehicles are AC, sanitized after each trip, and maintained at authorised service centres. We use Sedan (Swift Dzire, Honda Amaze), SUV (Ertiga, Innova), Innova Crysta, and Tempo Traveller for groups. GPS tracking on all vehicles. All drivers hold valid commercial licences and have passed police background checks.`,
      `To book a local cab in ${cityName}, call ${BUSINESS.phone} or send a WhatsApp. Share your pickup address and itinerary. Confirm your slot with a nominal booking token so the driver stages at your pickup 10–15 minutes before the scheduled time, then pay the balance at trip end via Cash, UPI, or Card.`,
      `We cover all areas of ${cityName} for local pick-up including ${landmarkList}${airport ? `, ${airport}` : ''}${railway ? `, and ${railway}` : ''}. Corporate accounts with GST invoicing are available for regular business users. Monthly contracts are available for regular business users in ${cityName}.`,
    ],
    // Variant 3 — Specific, factual, number-led
    [
      `Local taxi in ${cityName} from NK Cab & Taxi: AC cab service for city travel. Whether it's a morning commute, medical appointment, school run, or an all-day sightseeing trip — we're available round the clock. No app download needed. One call to ${BUSINESS.phone} and your cab is confirmed in 2 minutes.`,
      `Two main local packages in ${cityName}: 4-hour / 40-km — enough for a hospital visit, shopping, or 2–3 errands. 8-hour / 80-km — full-day travel for business or leisure. SUV and Innova Crysta packages are available for larger groups. Share your trip details on WhatsApp at ${BUSINESS.phone} for a personalised quotation.`,
      `Why passengers in ${cityName} prefer NK Cab & Taxi for local taxi: same driver for the whole trip (no mid-trip changes), no cancellations after confirmation, driver knows the city well, and no surprises even on festival days. We've been operating in this region since ${BUSINESS.foundYear} — long enough to understand what local commuters actually need.`,
      `All vehicles in our ${cityName} local fleet: Sedan (Swift Dzire, Honda Amaze — 4 passengers), SUV (Ertiga, Innova — 6 passengers), Innova Crysta (7 passengers), Tempo Traveller (12–17 passengers). Every vehicle is AC, cleaned before each trip, and GPS-tracked for your safety.`,
      `Booking: call or WhatsApp ${BUSINESS.phone}. Share pickup location, destinations, date and time. Receive confirmation within 2 minutes — driver name, contact number, vehicle details sent to your phone. Driver arrives 10 minutes before pickup. Payment by Cash, UPI, or Card at trip end.`,
      `Coverage in ${cityName}: all residential areas, hospitals, markets, offices, ${landmarkList}${railway ? `, ${railway}` : ''}${airport ? `, and ${airport}` : ''}. For working professionals who commute daily, monthly local packages offer significant savings — ask when you call.`,
    ],
    // Variant 4 — Local knowledge, trust-forward
    [
      `When you need a local cab in ${cityName}, you want someone who knows the city — not an algorithm routing you through the longest possible path. NK Cab & Taxi local drivers have been navigating ${cityName} long enough to know the traffic patterns, the one-way streets, and the shortcut that saves 15 minutes during school hours. Share your trip details on WhatsApp at ${BUSINESS.phone} for a personalised quotation.`,
      `Our local packages in ${cityName} are built to make sense: 4-hour/40-km for quick trips; 8-hour/80-km for a full day's travel. SUVs and Innova Crysta packages are available for families. Contact ${BUSINESS.phone} for a personalised quotation — nothing hidden, nothing unexpected.`,
      `Festival days are when most cab apps fail in ${cityName} — drivers unavailable, cancellations. NK Cab & Taxi was built for exactly those days. Your personalised quotation is confirmed before you book, whatever the day. 24/7, 365 days. If you've had trouble with apps during peak times, give us a call: ${BUSINESS.phone}.`,
      `AC, GPS-tracked, and cleaned between each trip — that's the baseline for every NK Cab vehicle in ${cityName}. Beyond that: drivers who are police-verified, courteous, and genuinely experienced in ${cityName}'s roads. They wait while you're inside a hospital or bank (within package time).`,
      `To hire a local cab in ${cityName}: call or WhatsApp ${BUSINESS.phone}. Tell us where you are, where you need to go, and for how long. We'll confirm your booking in minutes and ensure the driver reaches you on time. Cash, UPI, or Card — pay at the end.`,
      `Serving all of ${cityName} including ${landmarkList}${airport ? `, ${airport}` : ''}. Daily commuters, corporate travelers, tourists, patients, students — they all use NK Cab in ${cityName}. Our local service is about reliability, not algorithms.`,
    ],
  ];

  const content = aboutVariants[v];

  return {
    aboutContent: content,
    useCases: [
      { icon: '🏥', title: 'Hospital & Medical', desc: `Appointments, emergency drops, discharge pickups across ${cityName}` },
      { icon: '🛍️', title: 'Shopping Trips', desc: `Malls, markets, and wholesale areas across ${cityName}` },
      { icon: '🏢', title: 'Office & Corporate', desc: `Daily commute, client visits, IT park and business district travel` },
      { icon: '🎓', title: 'School & College', desc: `Exam centres, admissions, coaching classes and institutions` },
      { icon: '✈️', title: 'Airport Transfer', desc: airport ? `Pickup and drop at ${airport}` : `Airport pickup and drop service` },
      { icon: '🚂', title: 'Railway Station', desc: railway ? `${railway} pickup and drop — any train, any time` : `Station pickups and drops, all hours` },
      { icon: '🎊', title: 'Events & Functions', desc: `Weddings, Puja pandals, parties, family gatherings` },
      { icon: '🏛️', title: 'City Sightseeing', desc: `Local tour packages, tourist spots, day trips from ${cityName}` },
    ],
    whyChooseUs: [
      `24/7 cab availability in ${cityName} — including 3 AM, public holidays, and major festivals`,
      'Police-verified drivers with 5+ years of local driving experience',
      'Personalised quotations on WhatsApp — confirmed before you book, whatever the day or season',
      'AC, GPS-tracked, and sanitized vehicles — Sedan, SUV, Innova Crysta, Tempo Traveller',
      'Booking confirmed in 2 minutes on WhatsApp with driver name, number, and vehicle details',
      `Doorstep pickup from anywhere in ${cityName} — home, office, hotel, hospital`,
      'Confirm dispatch with a small token advance — pay balance via Cash, UPI, or Card',
      'Free cancellation up to 2 hours before pickup',
    ],
    faqs: [
      {
        question: `How do I get a quotation for local taxi in ${cityName}?`,
        answer: `Local taxi in ${cityName} is offered as 4-hour / 40-km and 8-hour / 80-km packages with Sedan, SUV, Innova Crysta, and Tempo Traveller options. Share your pickup, itinerary, and vehicle preference on WhatsApp at ${BUSINESS.phone} for a personalised quotation — confirmed before you book.`,
      },
      {
        question: `What areas are covered for local taxi in ${cityName}?`,
        answer: `We cover all of ${cityName} including ${landmarkList}${airport ? `, ${airport}` : ''}${railway ? `, ${railway}` : ''}. Every locality, residential colony, hospital, office, and commercial area. If you're unsure whether we cover your area — just call ${BUSINESS.phone}.`,
      },
      {
        question: `Can I book a local cab for half day in ${cityName}?`,
        answer: `Yes. Our 4-hour / 40-km package is perfect for a half-day in ${cityName} — hospital visit, a few meetings, shopping, or a short sightseeing trip. Call ${BUSINESS.phone}.`,
      },
      {
        question: `Do you provide AC local cabs in ${cityName}?`,
        answer: `Every vehicle we operate in ${cityName} is AC — Sedan (Swift Dzire, Honda Amaze), SUV (Ertiga, Innova), Innova Crysta, and Tempo Traveller. AC is always on.`,
      },
      {
        question: `How is a local taxi quotation confirmed in ${cityName}?`,
        answer: `Your quotation is personalised to your trip — route, vehicle, and travel date — and confirmed on WhatsApp at ${BUSINESS.phone} before you book. Nothing is added at the end that wasn't in the quotation.`,
      },
      {
        question: `How can I book a local cab in ${cityName}?`,
        answer: `Call ${BUSINESS.phone} or send a WhatsApp. Tell us: pickup address, destination(s), date, time, vehicle type. Confirmation in 2 minutes. Driver arrives 10–15 minutes early. Pay at trip end.`,
      },
      {
        question: `Do you provide corporate cab service in ${cityName}?`,
        answer: `Yes. Monthly cab contracts for companies in ${cityName} with monthly billing, GST invoices, and dedicated account management. Call ${BUSINESS.phone} for corporate enquiries.`,
      },
      {
        question: `Can I use local taxi for wedding functions in ${cityName}?`,
        answer: `Yes. We provide decorated baraat cars, vidaai cars, and guest shuttles for wedding functions in ${cityName}. Sedan, Innova Crysta, and Fortuner — all can be decorated with flowers and ribbons.`,
      },
      {
        question: `What payment methods do you accept in ${cityName}?`,
        answer: `A small booking token via UPI/Bank Transfer confirms vehicle allocation (adjusted in your final fare); balance is paid via Cash, UPI (Google Pay, PhonePe, Paytm, BHIM), Credit/Debit Card, or Bank Transfer at trip end. Corporate clients get monthly billing with GST invoices.`,
      },
      {
        question: `Can I book local taxi for outstation from ${cityName}?`,
        answer: `Yes. Beyond local taxi, we run outstation one-way and round-trip cab from ${cityName} to cities across ${stateName} and neighbouring states. Call ${BUSINESS.phone} for outstation quotes.`,
      },
    ],
    popularSearches: [
      `local taxi ${cityName}`, `cab service ${cityName}`, `taxi in ${cityName}`,
      `hourly cab ${cityName}`, `local cab booking ${cityName}`, `cab quotation ${cityName}`,
      `${cityName} taxi service`, `${cityName} cab booking`, `taxi near me ${cityName}`,
      `cab for hospital ${cityName}`, `${cityName} airport taxi`, `best cab service ${cityName}`,
      `local taxi quote ${cityName}`, `taxi rental ${cityName}`, `car rental ${cityName}`,
    ],
  };
}

// ─────────────────────────────────────────────────────────────
// OUTSTATION SERVICE
// ─────────────────────────────────────────────────────────────
export function generateOutstationServiceContent(input: ServiceContentInput) {
  const { cityName, stateName } = input;
  const h = getHash(cityName + 'outstation');
  const v = h % 3;

  const aboutVariants = [
    [
      `Planning a trip out of ${cityName}? ${BUSINESS.name} runs outstation cab service from ${cityName}, ${stateName} to all major cities across West Bengal, Jharkhand, Odisha, Bihar, and beyond. Our intercity taxis are AC, driven by highway-experienced professionals, and with quotations confirmed before you book — no surprises. Call ${BUSINESS.phone} for instant booking.`,
      `Fleet options for outstation from ${cityName}: Sedan (Swift Dzire, Honda Amaze) for individuals and couples, SUV (Ertiga, Innova) for families of 5–6, Innova Crysta for premium comfort, and Tempo Traveller (12+ seats) for tour groups. All options include fuel and driver. Tolls and parking are confirmed in your quotation before you book.`,
      `One-way or round trip? If you're travelling one direction and not returning the same way, one-way cab suits single-direction travel, with no return-leg charges for you. For multi-day trips where you need a driver to stay with you, round trip is the smarter choice. Both options available from ${cityName} — call ${BUSINESS.phone} for advice on which suits your trip.`,
      `Our outstation drivers from ${cityName} are specifically selected for intercity routes. They know the national highways — when traffic builds, which fuel stations are reliable, and the best spots to stop for a meal. Each driver carries a valid commercial licence, has passed police verification, and is experienced on routes connecting ${cityName} to the surrounding region.`,
      `Booking outstation cab from ${cityName}: call or WhatsApp ${BUSINESS.phone}. Share your pickup address, destination, travel date and time, and number of passengers. We send you a personalised quotation and confirm in 2 minutes. Driver arrives 15 minutes before departure. Free cancellation up to 4 hours before the trip.`,
      `${BUSINESS.name} also handles corporate outstation travel from ${cityName} — monthly billing, GST invoices, multi-city booking support. Need a one-way airport cab, a multi-city business tour, or a large-group Tempo Traveller? We have it covered. Call ${BUSINESS.phone}.`,
    ],
    [
      `Outstation cab from ${cityName} by ${BUSINESS.name}: reliable, intercity taxi to all destinations across the East India region. Whether you're heading for a family vacation, business trip, pilgrimage tour, or wedding function — our outstation service gives you the comfort of a private cab without the unpredictability of app-based booking. Book: ${BUSINESS.phone}.`,
      `Vehicle breakdown for outstation from ${cityName}: AC Sedan (ideal up to 3 passengers with moderate luggage); SUV (fits a family comfortably); Innova Crysta (the premium pick for 6–7 passengers); Tempo Traveller (handles large groups and group tours). All options are all-inclusive of fuel and driver charge.`,
      `Both one-way and round-trip outstation available from ${cityName}. One-way: you pay for the distance you travel, nothing more. Round-trip: driver stays with you throughout, useful when you'll be sightseeing or need flexibility.`,
      `Drivers for our outstation routes from ${cityName} are not the same as local city drivers — they're experienced highway professionals who know how to pace long-distance journeys. They carry everything needed: emergency toolkit, valid documents, rest break knowledge, and a professional attitude for the road.`,
      `To book your outstation cab from ${cityName}: call ${BUSINESS.phone} or WhatsApp us. You'll get a clear quotation before you confirm — no guesswork. Booking confirmation with driver details arrives in 2 minutes. Pay at trip end. Free cancellation available up to 4 hours before pickup.`,
      `Special outstation services from ${cityName}: corporate travel with monthly invoicing, wedding group transport in Tempo Traveller, pilgrimage tours to Puri, Varanasi, Gaya, and temple circuits. Multi-day customised itineraries available. Call ${BUSINESS.phone} for custom quotes.`,
    ],
    [
      `Need a cab from ${cityName} to another city? ${BUSINESS.name} covers outstation routes from ${cityName} across ${stateName} and beyond — with quotations confirmed before you book. No last-minute cancellations and no hidden charges. Available 24/7. Call ${BUSINESS.phone}.`,
      `Our outstation vehicle options from ${cityName}: Sedan, SUV Ertiga/Innova, premium Innova Crysta, and 12-seater Tempo Traveller. All options include the driver's charges and fuel. Tolls, parking, and state permits are confirmed in your quotation before you book, so there are no surprises.`,
      `One-way outstation from ${cityName}: you pay only for the kilometres you actually travel. A straightforward option when you're not returning the same way. Round-trip: same driver stays with you for the full duration — includes sightseeing at the destination if you need it. Our team helps you choose based on your travel plan. Call ${BUSINESS.phone}.`,
      `Long-distance driving requires a different kind of skill and awareness. Our outstation drivers from ${cityName} are selected for highway experience, calm temperament, and familiarity with the key routes — NH-16, NH-6, NH-2, and state highways across this region. Each has a valid commercial driving licence and a clean background check.`,
      `Booking is quick. Call ${BUSINESS.phone} or WhatsApp us. Give us your trip details and get a quotation within minutes. Confirmation arrives with driver details before your trip. Cancel for free up to 4 hours before departure. Payment at trip end — Cash, UPI, or Card.`,
      `We also run specialised outstation services from ${cityName}: airport cab (one-way outstation drop to nearby airports), group Tempo Traveller tours, wedding transport for destination weddings, and corporate multi-city booking. ${BUSINESS.name} has been operating since ${BUSINESS.foundYear} — experience matters on the highway.`,
    ],
  ];

  return {
    aboutContent: aboutVariants[v],
    faqs: [
      { question: `How do I get an outstation quotation from ${cityName}?`, answer: `Outstation quotations from ${cityName} depend on your route, vehicle, and travel date — Sedan, SUV, Innova Crysta, and Tempo Traveller options are available. Share your details on WhatsApp at ${BUSINESS.phone} for a personalised quotation.` },
      { question: `Can I book one-way outstation cab from ${cityName}?`, answer: `Yes. One-way cab from ${cityName} means you pay only for your direction — no return-leg charges. A straightforward option for single-direction intercity travel. Available to all destinations.` },
      { question: `What is included in an outstation quotation from ${cityName}?`, answer: `Our outstation quotations from ${cityName} include fuel, driver charges, and GST. Tolls, parking, and state permits are confirmed in your quotation before you book.` },
      { question: `How far in advance should I book outstation cab from ${cityName}?`, answer: `2–4 hours is usually sufficient for same-day bookings. For festival days (Durga Puja, Diwali, Eid) and peak travel periods, book 24 hours in advance to ensure your preferred vehicle is available.` },
      { question: `Do you provide multi-day outstation from ${cityName}?`, answer: `Yes. Multi-day outstation packages from ${cityName} — 2, 3, 5, or more days. Driver accommodation is included for multi-day trips. Ideal for week-long tours or extended business travel. Call ${BUSINESS.phone}.` },
      { question: `Is overnight outstation available from ${cityName}?`, answer: `Yes, 24/7. Early morning departures, overnight journeys, late-night returns — all available, with your quotation confirmed on WhatsApp at ${BUSINESS.phone} before you book.` },
      { question: `What vehicles are available for outstation from ${cityName}?`, answer: `Sedan (Swift Dzire, Honda Amaze — 4 pax), SUV (Ertiga, Innova — 6 pax), Innova Crysta (7 pax), Tempo Traveller (12–17 pax). All AC, GPS-tracked, sanitized. Choice depends on group size and budget.` },
      { question: `Can I get corporate outstation from ${cityName}?`, answer: `Yes. Corporate outstation accounts from ${cityName} with monthly billing, GST invoices, and dedicated fleet. Ideal for business travel, client transport, and employee logistics. Call ${BUSINESS.phone}.` },
    ],
    popularSearches: [
      `outstation cab from ${cityName}`, `outstation taxi ${cityName}`, `intercity cab ${cityName}`,
      `${cityName} outstation cab service`, `cab from ${cityName}`, `${cityName} to kolkata cab`,
      `long distance cab ${cityName}`, `outstation cab quote ${cityName}`, `book outstation cab ${cityName}`,
    ],
  };
}

// ─────────────────────────────────────────────────────────────
// ONE-WAY SERVICE
// ─────────────────────────────────────────────────────────────
export function generateOneWayServiceContent(input: ServiceContentInput) {
  const { cityName, stateName } = input;
  const h = getHash(cityName + 'oneway');
  const v = h % 3;

  const aboutVariants = [
    [
      `One-way cab from ${cityName} is one of the most searched and most misunderstood cab categories. Here's how it actually works with ${BUSINESS.name}: you pay only for the distance from ${cityName} to your destination. The driver's return journey is not your concern. This suits single-direction travel, with no return-leg charges for you. Book: ${BUSINESS.phone}.`,
      `One-way cab service from ${cityName} to all cities: ${stateName}, West Bengal, Jharkhand, Odisha, Bihar, and beyond. Whether it's a one-time airport drop, a point-to-point business trip, or a family visit where you're returning by train — one-way is the smart choice for single-direction travel.`,
      `One-way cab from ${cityName} means you pay only for your direction of travel — no empty-return charges. Your quotation is confirmed on WhatsApp at ${BUSINESS.phone} before you book. Clear, honest billing — no guesswork.`,
      `All one-way cabs from ${cityName} are AC, GPS-tracked, and driven by verified drivers. Your quotation is confirmed before you book, whatever the day or night. Free cancellation up to 4 hours before departure. Instant WhatsApp confirmation with driver contact and vehicle number.`,
      `Book one-way cab from ${cityName}: call or WhatsApp ${BUSINESS.phone}. Share your pickup address, destination, travel date and time. Receive quotation and booking confirmation in 2 minutes. Available 24/7.`,
    ],
    [
      `${BUSINESS.name} offers affordable one-way cab service from ${cityName}, ${stateName}. You're charged for the kilometres you travel — and only those. No guessing, no inflated round-trip billing. If you're heading somewhere and not returning the same day, one-way is the sensible option for single-direction travel.`,
      `Available one-way routes from ${cityName}: to all cities in ${stateName} and neighbouring states including West Bengal, Jharkhand, Odisha, and Bihar. Airport drops, station transfers, inter-city business trips, and one-way family travel — all handled. SUV and Innova options for groups. Call ${BUSINESS.phone} for any route.`,
      `How one-way works from ${cityName}: you pay for your direction of travel only — the driver's return is not billed to you. It suits single-direction travel, especially for longer distances.`,
      `Safety, comfort, and reliability don't change for one-way trips. AC vehicle, verified driver, GPS tracking, and the same service quality as our round-trip service. The only difference is you're only going one way.`,
      `To book one-way cab from ${cityName}: call ${BUSINESS.phone} or WhatsApp us anytime. We confirm in 2 minutes and send driver details to your phone. Cancel for free up to 4 hours before. Pay at destination — Cash, UPI, or Card.`,
    ],
    [
      `The problem with round-trip bookings when you don't need to come back: you pay for the driver's return. Our one-way cab from ${cityName} doesn't do that. You pay exactly for the distance from ${cityName} to your destination — transparent and fair for single-direction travel. ${BUSINESS.phone}.`,
      `One-way cab destinations from ${cityName}: anywhere in ${stateName}, plus West Bengal, Jharkhand, Odisha, Bihar routes. Popular for airport drops (fastest way from ${cityName} to the nearest airport), railway station transfers, business city-hops, and family visits. We operate 24/7, with your quotation confirmed before you book every day.`,
      `One-way cab options from ${cityName}: Sedan, SUV, Innova Crysta, and Tempo Traveller. Driver and fuel charges are included. Tolls and parking are confirmed in your quotation before you book. No hidden charges.`,
      `All vehicles used for one-way trips from ${cityName} are the same AC, sanitized, GPS-tracked fleet as our other services. Police-verified experienced highway drivers. Same service quality regardless of whether you're going one way or both ways.`,
      `Book your one-way cab from ${cityName} now: call or WhatsApp ${BUSINESS.phone}. 24/7 available, confirmed in 2 minutes, driver details on WhatsApp. Cancel free up to 4 hours before. Pay at your destination.`,
    ],
  ];

  return {
    aboutContent: aboutVariants[v],
    faqs: [
      { question: `How do I get a one-way quotation from ${cityName}?`, answer: `One-way quotations from ${cityName}: you pay for your direction of travel only — no return charges. Sedan, SUV, and Tempo Traveller options available. Share your details on WhatsApp at ${BUSINESS.phone} for a personalised quotation.` },
      { question: `How is one-way cab different from round trip from ${cityName}?`, answer: `One-way suits single-direction travel — you pay for your direction only, and the driver's return is not billed to you. Best option when you don't need to return the same day.` },
      { question: `Can I book one-way cab for airport drop from ${cityName}?`, answer: `Yes. One-way airport drop from ${cityName} to any nearby airport. Driver drops you at the departure terminal. No return charges. Call ${BUSINESS.phone}.` },
      { question: `How is a one-way quotation calculated from ${cityName}?`, answer: `A one-way quotation depends on your route, vehicle, and travel date. Sedan, SUV, Innova Crysta, and Tempo Traveller options are available. Tolls and parking are confirmed upfront. No hidden charges.` },
      { question: `Is one-way cab available at night from ${cityName}?`, answer: `Yes, 24/7. Your quotation is confirmed at any hour.` },
      { question: `Do you provide one-way cab to all cities from ${cityName}?`, answer: `Yes. One-way cab from ${cityName} to all cities in ${stateName}, West Bengal, Jharkhand, Odisha, Bihar, and beyond. No route too far. Call ${BUSINESS.phone} for any destination.` },
    ],
    popularSearches: [
      `one way cab from ${cityName}`, `one way taxi ${cityName}`, `drop taxi ${cityName}`,
      `${cityName} one way cab service`, `one-way cab quote ${cityName}`, `one side taxi ${cityName}`,
      `point to point cab ${cityName}`, `single trip taxi ${cityName}`, `one way cab booking ${cityName}`,
    ],
  };
}

// ─────────────────────────────────────────────────────────────
// ROUND TRIP SERVICE
// ─────────────────────────────────────────────────────────────
export function generateRoundTripServiceContent(input: ServiceContentInput) {
  const { cityName, stateName } = input;
  const h = getHash(cityName + 'roundtrip');
  const v = h % 3;

  const aboutVariants = [
    [
      `Round-trip cab from ${cityName} means one driver, one vehicle, your entire journey. Whether it's a 2-day family trip, a week-long pilgrimage tour, or a multi-city business circuit — the driver stays with you throughout, handles all local pickups at the destination, and brings you back home. ${BUSINESS.name} offers this service from ${cityName}. Book: ${BUSINESS.phone}.`,
      `Round-trip from ${cityName} means one driver and one vehicle for your entire journey, with your quotation confirmed before you book. Sedan, SUV, Innova Crysta, and Tempo Traveller options are available.`,
      `The round-trip advantage over one-way: your driver is available for local sightseeing, meetings, and errands at the destination — you don't need to find another cab there. This is why round trip is preferred for vacation tours, temple visits, and business trips where you need transport at both ends.`,
      `Popular round trips from ${cityName}: temple and pilgrimage circuits, hill station getaways, beach trips, business city circuits. For groups of 8 or more, our Tempo Traveller is available. All vehicles are AC and GPS-tracked.`,
      `Book round-trip cab from ${cityName}: call ${BUSINESS.phone} or WhatsApp. Share your pickup address, destination(s), travel dates, and passenger count. Get a quotation and booking confirmation in 2 minutes. Driver arrives 15 minutes before departure. Free cancellation up to 4 hours before.`,
    ],
    [
      `${BUSINESS.name} provides round-trip cab service from ${cityName}, ${stateName} — a dedicated vehicle and driver for your entire journey, from departure to return. Perfect for outstation tours, family vacations, business circuits, and pilgrimages where you want consistent, reliable transport throughout. Call ${BUSINESS.phone}.`,
      `How round-trip works from ${cityName}: one driver and one vehicle for your entire journey, from departure to return. Sedan, SUV, Innova Crysta, and Tempo Traveller options are available. Tolls, parking, and state permits are confirmed in your quotation before you book.`,
      `Key benefit of round-trip over one-way: you get the same driver and vehicle for local travel at your destination. No need to hunt for cabs in an unfamiliar city. Whether you need the cab waiting while you're at a meeting or ready at 6 AM for an early temple visit — your driver is there.`,
      `Round trips from ${cityName} that we commonly handle: Kolkata weekend trips, Darjeeling and Sikkim tours, Puri–Konark circuits, Jharkhand family visits, Odisha beach holidays, and multi-city corporate circuits. We also arrange destination wedding transport with multi-vehicle coordination.`,
      `To book round-trip cab from ${cityName}: WhatsApp or call ${BUSINESS.phone}. We'll plan your quotation based on your dates and route, confirm in 2 minutes, and ensure the driver has all details. Pay at the end. Free cancellation up to 4 hours before departure.`,
    ],
    [
      `A round-trip cab from ${cityName} gives you something one-way doesn't: continuity. Same driver, same cab, no re-booking mid-trip. When you're on a 3-day Darjeeling or Puri tour, that consistency matters — especially when navigating unfamiliar hill roads or busy pilgrimage towns. ${BUSINESS.name} runs round-trip cab from ${cityName}. Book: ${BUSINESS.phone}.`,
      `Round-trip from ${cityName} covers your entire stay with one driver and one vehicle — ideal for multi-day tours. Sedan, SUV, Innova Crysta, and Tempo Traveller options are available. All options include fuel. Tolls are confirmed in your quotation before you book.`,
      `Round trip means the driver is available throughout your stay. He can take you from hotel to beach to temple, wait while you eat, and be ready for early morning departures. For older travellers or those visiting for medical treatments, this continuity provides real peace of mind.`,
      `We handle all types of round trips from ${cityName}: weekend family outings, pilgrimage tours (Puri, Gaya, Varanasi), hill station holidays (Darjeeling, Gangtok), destination weddings, and extended business travel. Customised itineraries available — call ${BUSINESS.phone}.`,
      `Booking round-trip cab from ${cityName}: one call or WhatsApp to ${BUSINESS.phone}. Tell us where you're going, how many days, and how many passengers. We send a fare estimate and confirm the booking in 2 minutes with driver details. Cancel free up to 4 hours before. Pay at trip end.`,
    ],
  ];

  return {
    aboutContent: aboutVariants[v],
    faqs: [
      { question: `How do I get a round trip quotation from ${cityName}?`, answer: `Round trip quotations from ${cityName}: Sedan, SUV, Innova Crysta, and Tempo Traveller options are available, with your quotation confirmed before you book. Tolls and parking are confirmed upfront. Share your details on WhatsApp at ${BUSINESS.phone}.` },
      { question: `What is included in the round trip from ${cityName}?`, answer: `Included: fuel, driver charges, and GST. Extra: toll, parking, state permit, and driver food/accommodation for multi-day trips. Driver stays with you throughout — available for local travel at destination.` },
      { question: `How is a round trip quotation calculated from ${cityName}?`, answer: `A round trip quotation depends on your route, number of days, and vehicle — confirmed on WhatsApp at ${BUSINESS.phone} before you book. All trip details are confirmed upfront.` },
      { question: `Can I keep the cab for sightseeing at the destination?`, answer: `Yes. Round trip means your driver is available throughout your stay. Use the cab for local sightseeing, meetings, shopping at your destination.` },
      { question: `Is round trip available for multi-day tours from ${cityName}?`, answer: `Yes. Multi-day round trips from ${cityName} — 2 to 30 days. Perfect for vacation tours, pilgrimage circuits, and extended business travel. Call ${BUSINESS.phone} for custom packages.` },
      { question: `Is night travel included in round trip from ${cityName}?`, answer: `Yes, 24/7 availability. at any time.` },
    ],
    popularSearches: [
      `round trip cab from ${cityName}`, `round trip taxi ${cityName}`, `return cab ${cityName}`,
      `${cityName} round trip cab service`, `multi day cab ${cityName}`, `return trip taxi ${cityName}`,
      `cab for tour from ${cityName}`, `round trip cab quote ${cityName}`, `book round trip cab ${cityName}`,
    ],
  };
}

// ─────────────────────────────────────────────────────────────
// AIRPORT TRANSFER SERVICE
// ─────────────────────────────────────────────────────────────
export function generateAirportServiceContent(input: ServiceContentInput) {
  const { cityName, stateName, airport } = input;
  const airportName = airport || `${cityName} Airport`;
  const h = getHash(cityName + 'airport');
  const v = h % 3;

  const aboutVariants = [
    [
      `Missing a flight because of a late cab is one of the worst travel experiences — and it's entirely avoidable. ${BUSINESS.name} provides airport cab service in ${cityName}, ${stateName} with quotations confirmed before you book and a strict on-time protocol. For pickups, our driver tracks your flight in real time and is at the arrival gate when you land — waiting for delays up to 45 minutes is included in your quotation. Call ${BUSINESS.phone}.`,
      `All-inclusive quotations for airport transfer in ${cityName}: Sedan, SUV, and Innova Crysta options. Your quotation is confirmed before you book — no meter, and waiting for flight delays up to 45 minutes is included in your quotation.`,
      `For airport arrivals in ${cityName}: our driver monitors your flight's ETA via a live tracker. If your flight is delayed or lands early, the driver adjusts. You'll see a name board at the arrival gate and get a WhatsApp message with the driver's number when they're at the airport. No stress of finding a cab after a long flight.`,
      `For airport drops from ${cityName}: driver reaches your pickup address at least 30 minutes before the scheduled departure time. We recommend leaving for domestic flights at least 2.5 hours before and for international flights at least 3.5 hours before. Our drivers know the fastest route to ${airportName} and monitor real-time traffic.`,
      `Book airport cab in ${cityName} by calling ${BUSINESS.phone} or WhatsApp. Share your flight number, travel date, pickup/drop address, and time. We confirm in 2 minutes and send driver details to your phone. Available 24/7 — early morning 4 AM, late night red-eye, any time.`,
    ],
    [
      `${BUSINESS.name} airport cab service in ${cityName}: on-time, 24/7. Whether you're catching an early morning flight or arriving late at night — our airport transfer service ensures you never scramble for a cab at the last minute. Book: ${BUSINESS.phone}.`,
      `Airport cab options in ${cityName}: Sedan (up to 4 passengers), SUV (up to 6 passengers), and Innova Crysta (up to 7 passengers). Quoted before you confirm, the same whatever the time of day. No meter-based billing.`,
      `Pickup at ${airportName}: driver tracks your flight live. If the flight is delayed, waiting up to 45 minutes is included in your quotation. Driver holds your name on a board at the arrival exit. You'll get a WhatsApp message when driver is at the airport. For business travelers, we arrange executive cars with Innova Crysta or Fortuner.`,
      `Airport drop from ${cityName}: we leave enough time to handle traffic. Driver arrives at your location 30 minutes before the agreed pickup time. Live traffic monitoring to choose the fastest route to ${airportName}. For international flights, we recommend 3.5 hours buffer. We'll advise on timing when you book.`,
      `Booking airport cab in ${cityName}: call or WhatsApp ${BUSINESS.phone}. Share your flight number, route (pickup or drop), date, and address. We confirm in 2 minutes. Corporate airport packages with monthly billing available for frequent flyers and business travelers.`,
    ],
    [
      `Airport cab service in ${cityName} by ${BUSINESS.name}: flight-tracked, and available 24 hours. We know airport travel is time-sensitive — which is why our protocol is stricter than regular cab service. Drivers for airport runs go through an additional briefing on punctuality and airport procedures. ${BUSINESS.phone}.`,
      `Airport cab options in ${cityName}: Sedan, SUV, and Innova Crysta. Inclusive of fuel, driver, and airport parking. No surprise charges at the end. Tolls are included in your quotation.`,
      `For arrivals at ${airportName}: your driver tracks the flight and arrives before landing. You'll get a WhatsApp update with driver details when they're at the airport. Name board at the arrival gate. Waiting time up to 45 minutes is included in your quotation.`,
      `For departures from ${cityName}: our driver is at your address 30 minutes before the booked pickup time. We plan the departure time based on typical traffic on the route to ${airportName}. For important flights, book the previous evening to ensure priority dispatch.`,
      `Airport cab booking in ${cityName}: call or WhatsApp ${BUSINESS.phone}. Give us your flight number, travel direction (arrival or departure), pickup address, and date. Confirmation in 2 minutes. Available round the clock. Corporate clients get priority dispatch and monthly billing.`,
    ],
  ];

  return {
    aboutContent: aboutVariants[v],
    faqs: [
      { question: `How do I get an airport quotation in ${cityName}?`, answer: `Airport quotations in ${cityName}: Sedan, SUV, and Innova Crysta options. Your quotation is confirmed before you book — no meter, no surprises. Share your flight details on WhatsApp at ${BUSINESS.phone}.` },
      { question: `Do you track flights for airport pickup in ${cityName}?`, answer: `Yes. We track your flight live. If delayed, driver waits at no extra charge up to 45 minutes. Name board at arrival gate. WhatsApp update when driver is at the airport.` },
      { question: `How early should I book airport cab in ${cityName}?`, answer: `2–4 hours advance recommended. For flights before 6 AM, book the previous evening. Last-minute bookings are accommodated based on availability. Call ${BUSINESS.phone}.` },
      { question: `Is airport cab available at 3 AM in ${cityName}?`, answer: `Yes, 24/7 airport transfer in ${cityName}. Your quotation is confirmed before you book, whatever the hour.` },
      { question: `Do you provide airport transfer for groups in ${cityName}?`, answer: `Yes. SUV (6 pax), Innova Crysta (7 pax), and Tempo Traveller (12–17 pax) for group airport transfers. Corporate group packages with GST billing available.` },
      { question: `Can I book return airport transfer in ${cityName}?`, answer: `Yes. Book airport arrival and departure together for seamless travel. We can send a fresh vehicle or the same driver depending on timing. Call ${BUSINESS.phone}.` },
    ],
    popularSearches: [
      `airport cab ${cityName}`, `airport taxi ${cityName}`, `${cityName} airport transfer`,
      `${airportName} cab`, `airport pickup ${cityName}`, `airport drop ${cityName}`,
      `airport cab quote ${cityName}`, `airport cab quote ${cityName}`, `book airport cab ${cityName}`,
    ],
  };
}

// ─────────────────────────────────────────────────────────────
// WEDDING CAR SERVICE
// ─────────────────────────────────────────────────────────────
export function generateWeddingCarServiceContent(input: ServiceContentInput) {
  const { cityName, stateName } = input;
  const h = getHash(cityName + 'wedding');
  const v = h % 3;

  const aboutVariants = [
    [
      `Your wedding day has enough to manage — transport shouldn't be one of the stressors. ${BUSINESS.name} provides premium wedding car rental in ${cityName}, ${stateName} with beautifully decorated vehicles, professional chauffeurs, and a logistics team that coordinates across multiple vehicles so everything runs on time. Baraat car, vidaai car, guest shuttles — we handle all of it.`,
      `Wedding car fleet in ${cityName}: decorated Sedan (Honda City, Toyota Camry), Innova Crysta, Toyota Fortuner, and Mercedes-Benz or BMW. For guest transportation: multiple Ertiga, Innova, and Tempo Traveller vehicles. Decoration includes fresh flowers, ribbons, and custom themes — traditional or contemporary.`,
      `Our wedding car packages in ${cityName} cover the full function: baraat procession with decorated lead vehicle, bride's car with special vidaai decoration, reception venue transfers, guest pickup from hotels and railway station, and honeymoon departure arrangements. We coordinate timing across all vehicles so guests aren't kept waiting.`,
      `For destination weddings from ${cityName}: we provide multi-day outstation wedding transport packages including decorated cars at the venue, guest shuttle coordination, and driver accommodation. Popular destinations include Digha, Puri, Bhubaneswar, and hill stations in North Bengal.`,
      `Book wedding car in ${cityName}: call ${BUSINESS.phone} at least 1–2 weeks before the function date (2–4 weeks for peak wedding season, November–February). We discuss your requirements, suggest the right vehicle combination, and provide a trial decoration for premium bookings. 50% advance required at confirmation.`,
    ],
    [
      `Wedding transportation in ${cityName} requires planning beyond just booking a car — it's about the right vehicle for each moment, coordinated timing, and a chauffeur who understands the significance of the occasion. ${BUSINESS.name} has been handling wedding car service in ${cityName} since ${BUSINESS.foundYear} with exactly that mindset.`,
      `Vehicle options for weddings in ${cityName}: decorated Innova Crysta is the most popular choice for the baraat and vidaai car — spacious, dignified, and beautiful with floral decoration. For luxury baraat cars: Fortuner and Mercedes. For bride's car: decorated Honda City or Camry. Guest fleet: Ertiga, Innova, and Tempo Traveller.`,
      `Our wedding car service in ${cityName} is comprehensive: baraat car with drum or band coordination, bride's car with garland and ribbon decoration, vidaai car (often a different style from baraat — more emotional and elegant), guest shuttle from hotel to function hall, and post-wedding honeymoon drop. All handled professionally with punctual drivers.`,
      `Planning a destination wedding outside ${cityName}? We provide full outstation wedding transport — decorated cars at the destination, guest shuttle service between accommodation and venue, driver accommodation, and multi-day fleet availability. We've coordinated weddings in Digha, Mandarmani, Puri, and various resort venues.`,
      `Wedding car booking in ${cityName}: contact ${BUSINESS.phone} early — our premium vehicles (Fortuner, Mercedes) get booked quickly during wedding season (November to February, May to June). After discussing your requirements, we send a detailed quote with decoration options. 50% advance at confirmation; balance on the wedding day.`,
    ],
    [
      `A decorated baraat car that breaks down, or a vidaai car that's late — these are the wedding transport nightmares that ${BUSINESS.name} was built to prevent. Our wedding car service in ${cityName}, ${stateName} comes with backup vehicles, reliable chauffeurs, and a coordinator who's in touch with your family on the day of the event.`,
      `Wedding fleet in ${cityName}: Sedan (decorated), Innova Crysta (most requested), Fortuner (grand baraat car), Mercedes-Benz E-Class, and BMW. Guest transport: Ertiga (6 pax), Innova (7 pax), Tempo Traveller (12 pax). Decoration with fresh flowers, marigold garlands, ribbons, and custom themes.`,
      `Services covered under wedding transport in ${cityName}: baraat procession car, groom's entry vehicle, bride's car, vidaai car (decorated differently — often white flowers for a serene look), guest pickup from hotels, airport, and railway station, venue-to-venue shuttles, and honeymoon departure. We also do Mehndi and Sangeet function transport.`,
      `For weddings happening outside ${cityName}: we provide multi-day wedding car packages. The decorated vehicle travels with the wedding party, driver stays at a guest house, and the car is available for all functions across multiple days. Special packages for 3+ day wedding events.`,
      `Book your wedding car in ${cityName}: call ${BUSINESS.phone} or WhatsApp. Best to enquire 2–3 weeks before the event date. We'll understand your budget, number of vehicles needed, pickup/drop locations, and decoration preferences. Trial decoration available for premium packages. 50% advance to confirm booking.`,
    ],
  ];

  return {
    aboutContent: aboutVariants[v],
    faqs: [
      { question: `How do I get a wedding car quotation in ${cityName}?`, answer: `Wedding car quotations in ${cityName}: decorated Sedan, Innova Crysta, Fortuner, and Mercedes/BMW options. Includes decoration and a professional chauffeur. Share your wedding date and vehicle needs on WhatsApp at ${BUSINESS.phone} for a personalised quotation.` },
      { question: `Do you provide baraat car in ${cityName}?`, answer: `Yes. Baraat cars with fresh flower decoration, ribbons, and garlands. Innova Crysta, Fortuner, and Mercedes. We also provide music systems and additional floral arrangements on request.` },
      { question: `Can I see the decoration before booking in ${cityName}?`, answer: `Yes. For premium bookings, we arrange a trial decoration. You can select from traditional marigold themes, contemporary white flower themes, or custom styles.` },
      { question: `Do you provide guest shuttle service for weddings in ${cityName}?`, answer: `Yes. Guest shuttle fleet: Ertiga (6 pax), Innova Crysta (7 pax), Tempo Traveller (12–17 pax). We coordinate pickup from hotels, railway station, and airport and ensure guests reach the venue on time.` },
      { question: `How early should I book wedding car in ${cityName}?`, answer: `At least 1–2 weeks before the event. During peak wedding season (November–February and May–June), book 2–4 weeks in advance. Popular vehicles like Fortuner and Mercedes book quickly. 50% advance required.` },
      { question: `Do you provide wedding car for destination weddings from ${cityName}?`, answer: `Yes. Multi-day wedding car packages for destination weddings outside ${cityName}. Decorated car travels with the wedding party, driver accommodation included. Call ${BUSINESS.phone} for custom packages.` },
    ],
    popularSearches: [
      `wedding car ${cityName}`, `wedding car rental ${cityName}`, `baraat car ${cityName}`,
      `decorated car ${cityName}`, `marriage car ${cityName}`, `dulhan car ${cityName}`,
      `wedding taxi ${cityName}`, `shaadi car ${cityName}`, `luxury wedding car ${cityName}`,
    ],
  };
}
