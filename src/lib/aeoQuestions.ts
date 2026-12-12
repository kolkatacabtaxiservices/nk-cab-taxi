import { BUSINESS } from './data';

export interface QAItem {
  question: string;
  answer: string;
  href?: string;
  linkLabel?: string;
}

export const FLEET_AEO_QUESTIONS: QAItem[] = [
  {
    question: 'Which cab should I choose: Sedan, Ertiga SUV, Innova Crysta, or Tempo Traveller?',
    answer: 'Choose a Sedan (Swift Dzire / Honda Amaze) for 1–4 passengers with 2 suitcases on budget city or highway trips. Pick an Ertiga SUV for 5–6 passengers, an Innova Crysta for 6–7 passengers on long highways or hills like Darjeeling, and a 12–17 seater Tempo Traveller for large family or corporate groups.',
    href: '/fleet/',
    linkLabel: 'Compare fleet seating',
  },
  {
    question: 'Are AC, fuel, and driver allowances included in fleet cab quotes?',
    answer: `Every quotation from ${BUSINESS.name} includes full air-conditioning, fuel for the agreed route or hourly package, and a police-verified commercial chauffeur. Toll plaza fees, parking charges, and interstate entry permits are communicated separately upfront before confirmation.`,
    href: '/fare-chart/',
    linkLabel: 'Request fleet quote',
  },
  {
    question: 'How much luggage fits in a Sedan vs Innova Crysta?',
    answer: 'A Sedan boot holds roughly 2 large check-in suitcases (28-inch) and 1 cabin bag. An Ertiga handles 3 medium bags (or more with third row folded), while an Innova Crysta comfortably fits 4–5 large suitcases for airport transfers and multi-day family tours.',
  },
];

export const FARE_AEO_QUESTIONS: QAItem[] = [
  {
    question: 'How does NK Cab & Taxi calculate cab fares without surge pricing?',
    answer: 'Instead of dynamic demand algorithms, each fare is quoted upfront based on route distance (one-way or return), local hourly package (4hr/40km, 8hr/80km, 10hr/100km, 12hr/120km), and vehicle class. Once accepted on WhatsApp or phone, the rate stays locked regardless of rain, rush hour, or Durga Puja.',
    href: '/kolkata-cab-vs-ola-uber/',
    linkLabel: 'Compare vs app cabs',
  },
  {
    question: 'Are tolls, airport parking, and state permits included in the quote?',
    answer: 'Tolls, parking fees, and commercial state border permits are billed strictly at actuals with receipts — never padded or bundled invisibly. Before confirming your trip, our dispatch desk flags expected toll corridors (such as NH 16 or Vidyasagar Setu) upfront.',
  },
  {
    question: 'Do I need to pay an advance to confirm a local, airport, or outstation cab?',
    answer: `Yes — a small booking token advance via UPI or bank transfer is required to confirm vehicle allocation and driver dispatch (deducted directly from your final trip fare). The remaining balance is settled at trip end via Cash, UPI, or Card. Call or WhatsApp ${BUSINESS.phone} for token confirmation.`,
  },
  {
    question: 'Can businesses and travelers get a GST invoice?',
    answer: 'Yes. Both corporate monthly accounts and individual outstation riders can request a GST-compliant tax invoice (5% GST standard or 18% GST with ITC eligibility for registered businesses) sent on WhatsApp or email within 24 hours of trip completion.',
    href: '/services/corporate-car-rental/',
    linkLabel: 'Corporate GST billing',
  },
  {
    question: 'What happens if my flight or train to Kolkata is delayed?',
    answer: 'For CCU Airport, Howrah, and Sealdah pickups, share your flight or train number at booking. Our dispatch team monitors live arrival status and adjusts driver staging automatically with zero delay penalty for normal schedule shifts.',
    href: '/services/airport-transfer/',
    linkLabel: 'Airport pickup details',
  },
];

export const SERVICE_AEO_QUESTIONS: Record<string, QAItem[]> = {
  outstation: [
    {
      question: 'How far in advance should I book an outstation cab from Kolkata?',
      answer: `For standard one-way and weekend departures across West Bengal, Jharkhand, or Odisha, booking 4–12 hours ahead ensures prompt vehicle allocation. For Darjeeling hills, Puri festivals, or peak winter weekends, book 24–48 hours early via ${BUSINESS.phone}.`,
    },
    {
      question: 'Do your drivers have commercial highway experience for night and hill travel?',
      answer: 'Yes. All highway chauffeurs hold verified commercial licences with 5+ years of intercity driving on NH 16, NH 19, NH 12, and Darjeeling hill roads. Vehicles undergo pre-trip tyre, brake, and AC checks.',
    },
  ],
  'round-trip': [
    {
      question: 'Does the same driver and car stay with us for multi-day round-trip tours?',
      answer: 'Yes. On a round-trip tour to Darjeeling, Puri–Konark, Bodh Gaya, or Varanasi, the same chauffeur and AC vehicle stay with your family throughout the sightseeing itinerary until safe return drop.',
    },
    {
      question: 'How are driver accommodation and daily km minimums handled on round trips?',
      answer: 'Round-trip outstation quotes specify the daily minimum km threshold and overnight driver allowance transparently upfront before travel starts, so there is never an awkward negotiation at the hotel.',
    },
  ],
  'wedding-car-rental': [
    {
      question: 'How early should we reserve decorated wedding cars in Kolkata?',
      answer: `For peak winter (November–February) and summer (May–June) wedding muhurats, reserve decorated Innova Crysta, Fortuner, or luxury sedans 2–4 weeks ahead on ${BUSINESS.phone}. Fresh marigold and rose garlands are fitted on the wedding morning.`,
    },
    {
      question: 'Can you manage both baraat luxury cars and guest shuttle cabs together?',
      answer: 'Yes. We coordinate complete wedding transport — flagship decorated cars for the groom baraat and vidaai alongside matching Sedans and Tempo Travellers for airport/station pickups of outstation wedding guests.',
    },
  ],
  'corporate-car-rental': [
    {
      question: 'Do corporate monthly cab contracts include GST ITC billing and dedicated cars?',
      answer: 'Yes. IT firms in Salt Lake Sector V, New Town Action Areas, and industrial offices across Jharkhand/Odisha receive itemized GST invoices for Input Tax Credit (ITC), fixed monthly billing, and backup replacement guarantees.',
    },
    {
      question: 'Can companies book ad-hoc airport pickups for visiting executives?',
      answer: `Yes. Office coordinators can reserve individual CCU airport meet-and-greet transfers or full-day executive Sedans and Innova Crystas on demand via WhatsApp or call on ${BUSINESS.phone}.`,
    },
  ],
};

export function getBlogAeoQuestions(slug: string, title: string): QAItem[] {
  const specific: Record<string, QAItem[]> = {
    'kolkata-to-jamshedpur-nh16-highway-guide': [
      {
        question: 'How long does a cab take from Kolkata to Jamshedpur via NH 16?',
        answer: 'A Kolkata to Jamshedpur cab covers roughly 270 km in 4.5 to 5.5 hours via Vidyasagar Setu, Kona Expressway, Kolaghat, Kharagpur, and Baharagora (NH 16 and NH 18). From CCU Airport, the route is around 285 km.',
      },
      {
        question: 'Can I book a one-way taxi from Jamshedpur to Kolkata Airport without paying return fare?',
        answer: 'Yes. Direct one-way cabs operate 24/7 between Bistupur, Sakchi, Tatanagar, Telco Colony, and Kolkata Airport (CCU) on single-leg billing with zero return charges.',
      },
    ],
    'bhubaneswar-puri-konark-golden-triangle-cab-guide': [
      {
        question: 'How many days do we need to cover Bhubaneswar, Puri, and Konark by cab?',
        answer: 'While an express darshan loop takes 1 full day (~140 km circuit), a 2-to-3 day round-trip cab lets families cover Lingaraj Temple, Pipili, Konark Sun Temple, Chandrabhaga, Marine Drive, Puri Jagannath Temple, and Chilika Lake comfortably.',
      },
      {
        question: 'Are pickups available directly from Bhubaneswar Airport (BBI) for Puri tours?',
        answer: 'Yes. Drivers meet passengers at BBI Airport arrivals and manage both hotel transfers and darshan-zone drop coordination near Bada Danda in Puri.',
      },
    ],
    'patna-bodh-gaya-rajgir-nalanda-cab-guide': [
      {
        question: 'What is the best route order for Patna, Nalanda, Rajgir, and Bodh Gaya by car?',
        answer: 'Start from Patna toward Nalanda ruins and Rajgir (105 km via NH 20/NH 22) on Day 1, stay near Rajgir or drive 75 km south to Bodh Gaya for Mahabodhi Temple and Vishnupad Temple on Day 2.',
      },
      {
        question: 'Can you arrange airport pickups from Patna (PAT) or Gaya Airport (GAY)?',
        answer: `Yes. Dedicated AC Sedans, SUVs, and Innova Crystas operate 24/7 from both PAT and GAY airports with full luggage security during temple visits. Call ${BUSINESS.phone}.`,
      },
    ],
    'howrah-sealdah-railway-station-pickup-cab-guide': [
      {
        question: 'Where does the driver meet passengers at Howrah and Sealdah stations?',
        answer: 'At Howrah Junction, drivers coordinate exact pickup at either the Old Complex (Platforms 1–15) or New Complex (Platforms 17–23) based on your train number. At Sealdah, pickups are staged outside Main/North/South exits with live call guidance.',
      },
      {
        question: 'Can I continue straight from Howrah Station to Digha, Mandarmani, or CCU Airport?',
        answer: 'Yes. Direct one-way cab transfers run round the clock from Howrah, Sealdah, and Santragachi stations to Salt Lake, New Town, Kolkata Airport, Digha, Mayapur, and Shantiniketan.',
      },
    ],
    'how-one-way-drop-taxi-works-east-india': [
      {
        question: 'Why are one-way drop cabs cheaper than standard round-trip outstation taxis?',
        answer: 'Round-trip bookings bill you for the empty return drive back to the home city. One-way drop cabs match outbound trips with return hub demand across Kolkata, Ranchi, Jamshedpur, Siliguri, and Bhubaneswar so you pay only for your direction.',
      },
      {
        question: 'Which East India routes support instant one-way drop bookings?',
        answer: 'Over 500 intercity corridors support one-way drops — including Kolkata to Digha, Jamshedpur, Ranchi, Durgapur, Asansol, Siliguri, Darjeeling, Puri, and Bhubaneswar.',
      },
    ],
    'kolkata-to-west-bengal-cities-cab-guide': [
      {
        question: 'Which highway connects Kolkata to Durgapur, Asansol, and Shantiniketan by cab?',
        answer: 'Cabs take the 4-to-6 lane NH19 (Durgapur Expressway via Dankuni and Palsit) for Bardhaman, Durgapur (~170 km), Asansol (~215 km), and turn off past Shaktigarh on SH7 for Bolpur–Shantiniketan (~165 km).',
      },
      {
        question: 'How long does an outstation cab take from Kolkata to Malda or Murshidabad?',
        answer: 'Via NH12, Murshidabad (Hazarduari/Berhampore) is roughly 210 km in 4.5–5.5 hours and Malda is around 335 km in 7.5–8.5 hours; early 5:00 AM departures beat town-market traffic.',
      },
    ],
    'kolkata-to-jharkhand-cities-cab-guide': [
      {
        question: 'Which highway is faster from Kolkata to Jamshedpur and Ranchi — NH16 or NH19?',
        answer: 'For Jamshedpur (~275 km), NH16 to Kharagpur and NH18 via Baharagora–Ghatsila is the fastest route (5–5.5 hrs). For Ranchi (~400 km), daytime cabs run either NH16–NH18–NH43 via Tamar or NH19 via Dhanbad–Ramgarh.',
      },
      {
        question: 'Can we book a one-way cab from Kolkata to Dhanbad, Bokaro, or Deoghar?',
        answer: `Yes. One-way single-direction drops and multi-day round trips run 24/7 from Kolkata and CCU Airport to Jamshedpur, Ranchi, Dhanbad, Bokaro, and Baba Baidyanath Dham in Deoghar. Call ${BUSINESS.phone}.`,
      },
    ],
    'kolkata-to-odisha-cities-cab-guide': [
      {
        question: 'How far are Balasore, Cuttack, and Bhubaneswar from Kolkata by cab on NH16?',
        answer: 'Following NH16 past Kharagpur and Jaleswar, Balasore (Chandipur) is ~235 km (4.5–5 hrs), Cuttack ~415 km (7.5–8.5 hrs), Bhubaneswar ~440 km (8–9 hrs), and Puri ~500 km (9–10.5 hrs).',
      },
      {
        question: 'Are Odisha state entry permits and highway tolls explained before the trip?',
        answer: 'Yes. Interstate border permit charges and FASTag NH16 toll plazas are detailed clearly inside your upfront surge-free WhatsApp quotation.',
      },
    ],
    'kolkata-to-uttar-pradesh-cab-guide': [
      {
        question: 'Can one cab cover Kolkata, Varanasi, Prayagraj, and Ayodhya in a single trip?',
        answer: 'Yes. Dedicated 7-seater Innova Crystas and 12/17-seater Tempo Travellers run custom 4-to-7 day family circuits along NH19 (Kolkata → Varanasi ~680 km → Prayagraj ~125 km → Ayodhya ~165 km).',
      },
      {
        question: 'How is driver rest managed on the 680 km Kolkata to Varanasi drive?',
        answer: 'Departures leave early (4:30–5:00 AM) or schedule a planned overnight rest halt around Bodh Gaya or Sasaram so the chauffeur always drives well-rested and safely.',
      },
    ],
  };

  if (specific[slug]) return specific[slug];

  return [
    {
      question: `How can I book a cab after reading "${title.split('—')[0].trim()}"?`,
      answer: `Share your pickup point, destination, date, and preferred car type (Sedan, Ertiga, Innova Crysta, or Tempo Traveller) by calling ${BUSINESS.phone} or messaging on WhatsApp. Dispatch sends an upfront surge-free quote and driver details within two minutes.`,
    },
    {
      question: 'Does NK Cab & Taxi add surge charges during night departures, rain, or festivals?',
      answer: 'No. Confirmed quotations remain fixed 24/7 with zero peak, monsoon, midnight, or Durga Puja multipliers. Toll plaza fees and parking are communicated transparently upfront.',
    },
  ];
}
