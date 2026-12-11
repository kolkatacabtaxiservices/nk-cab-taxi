import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import HeroBanner from '@/components/HeroBanner';
import QuickAnswerBox from '@/components/QuickAnswerBox';
import BookingForm from '@/components/BookingForm';
import FAQSection from '@/components/FAQSection';
import GoogleMapEmbed from '@/components/GoogleMapEmbed';
import RelatedGuides from '@/components/RelatedGuides';
import QuestionAnswersBlock from '@/components/QuestionAnswersBlock';
import AioKeyTakeaways from '@/components/AioKeyTakeaways';
import { BUSINESS } from '@/lib/data';
import { getGuidesForService } from '@/lib/topicalClusters';
import { SERVICE_AEO_QUESTIONS } from '@/lib/aeoQuestions';
import { generateFaqSchema, generateBreadcrumbSchema, generateServiceTypeSchema, generateSpeakableSchema, formatMetaDescription, HERO_BANNER_IMAGES } from '@/lib/seo';
import { Building, Phone, CheckCircle, FileText } from 'lucide-react';
import type { Metadata } from 'next';

export const dynamic = 'force-static';
export const revalidate = false;

export const metadata: Metadata = {
  title: { absolute: `Corporate Car Rental Kolkata | GST Fleet | NK Cab` },
  description: formatMetaDescription(`B2B corporate cab rental in Kolkata with GST invoicing, ITC support, and dedicated employee commutes across Sector V & New Town. Call ${BUSINESS.phone}.`),
  alternates: { canonical: `${BUSINESS.domain}/services/corporate-car-rental/` },
  openGraph: {
    title: `Corporate Car Rental Kolkata | GST Invoice | ${BUSINESS.name}`,
    description: `Corporate cabs in Kolkata with GST invoicing, employee transport & executive rentals across Salt Lake and New Town. Call ${BUSINESS.phone}.`,
    type: 'website',
    siteName: BUSINESS.name,
    url: `${BUSINESS.domain}/services/corporate-car-rental/`,
    locale: 'en_IN',
    images: [{ url: HERO_BANNER_IMAGES.default.url, width: HERO_BANNER_IMAGES.default.width, height: HERO_BANNER_IMAGES.default.height, alt: `B2B Car Rental Service Kolkata — ${BUSINESS.name}` }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `Corporate Car Rental Kolkata | GST Invoice`,
    description: `Business cab service in Kolkata. GST invoices, monthly contracts, IT park coverage. Get a quote: ${BUSINESS.phone}`,
    images: [HERO_BANNER_IMAGES.default.url],
  },
  other: { thumbnail: HERO_BANNER_IMAGES.default.url },
};

export default function CorporatePage() {
  const faqs = [
    { question: 'How do GST invoices work for corporate cab bookings in Kolkata?', answer: `For every corporate booking, ${BUSINESS.name} issues a GST-compliant tax invoice within 24 hours of trip completion (or monthly for contract clients). The invoice carries our GSTIN, your company GSTIN, the HSN/SAC code for cab services, and a CGST + SGST (intra-state) or IGST (inter-state) split, so your accounts team can claim Input Tax Credit (ITC) directly. Call ${BUSINESS.phone} to open your corporate account.` },
    { question: 'Which Kolkata IT parks and business districts do you cover for employee transport?', answer: 'We cover every major business zone in Kolkata: Salt Lake Sector V (the IT hub), New Town Action Areas I, II and III (Infosys, TCS, Wipro campuses), Rajarhat (Eco Space, Unitech Info Space), Park Street, Dalhousie/BBD Bagh (banks and PSUs) and Howrah (the industrial belt). We also serve Jamshedpur and Dhanbad for steel and manufacturing clients.' },
    { question: 'What SLA commitments do you give corporate fleet clients?', answer: 'For contract clients we commit to: (1) driver dispatch within 15 minutes of a confirmed booking, (2) a substitute vehicle within 45 minutes on breakdown, (3) monthly trip reports with km/time/cost data within 5 business days of month end, and (4) a dedicated WhatsApp line for your fleet coordinator. Formal SLA agreements apply to clients taking 5+ vehicles a month.' },
    { question: 'Can your cabs integrate with our travel management system?', answer: `Yes. For larger clients with regular monthly billing, we can feed your travel system with structured CSV or email-based trip data exports. We can also set up pre-approved driver lists, employee authorisation codes and department-wise billing. Call ${BUSINESS.phone} to discuss enterprise setup.` },
    { question: 'Is there a trial period for corporate car rental in Kolkata?', answer: 'Yes — new corporate clients can run a 2-week pilot before committing to a monthly contract. During the trial you get the same fleet quality, GST invoices and support at competitive rates. Call to arrange your trial.' },
    { question: 'Can you manage multi-city corporate travel from Kolkata?', answer: 'Absolutely. We coordinate multi-city business travel across West Bengal, Jharkhand, Odisha, Bihar and Uttar Pradesh. A Kolkata client can book cabs in Ranchi, Jamshedpur and Bhubaneswar under one corporate account with unified GST billing — ideal for regional sales teams and multi-plant operations.' },
  ];

  const packages = [
    { name: 'Employee Transport', desc: 'Daily pick & drop for office staff', features: ['Daily schedules', 'Sedan or SUV available', 'Monthly billing with GST', 'Dedicated driver assigned'], quote: 'Monthly quote on request' },
    { name: 'Executive Car Rental', desc: 'Premium service for CXOs & management', features: ['Innova Crysta / Fortuner', 'Chauffeur in formal attire', 'Airport & hotel transfers', 'Flexible scheduling'], quote: 'Monthly quote on request' },
    { name: 'Business Trip Cab', desc: 'Outstation travel for client meetings', features: ['All India coverage', 'Multi-city itinerary', 'GST invoice provided', 'AC vehicles, verified drivers'], quote: 'Quote on request' },
    { name: 'Event Transport', desc: 'Corporate events & conference travel', features: ['Fleet of 5–50 vehicles', 'Multiple pickup points', 'Coordination manager', 'Tempo Traveller for groups'], quote: 'Custom quote' },
  ];

  const badges = ['GST Invoice Provided', 'Monthly Contracts', 'Dedicated Manager', '24/7 Fleet', 'Pan-India Coverage', 'Premium Vehicles'];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateSpeakableSchema('/services/corporate-car-rental/', 'Corporate Car Rental Kolkata')) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateFaqSchema(faqs)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateServiceTypeSchema('Corporate Car Rental Kolkata', 'corporate-car-rental', 'Corporate cab and car rental service in Kolkata with GST invoice, monthly packages, employee transport, and executive vehicle rental.')) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateBreadcrumbSchema([
        { name: 'Home', url: `${BUSINESS.domain}/` },
        { name: 'Services', url: `${BUSINESS.domain}/services/` },
        { name: 'Corporate Car Rental', url: `${BUSINESS.domain}/services/corporate-car-rental/` }
      ])) }} />

      <section className="relative text-white py-12 lg:py-16 overflow-hidden">
        <HeroBanner />
        <div className="relative z-10 max-w-7xl mx-auto px-4">
          <Breadcrumbs items={[{ name: 'Services', href: '/services' }, { name: 'Corporate Car Rental', href: '/services/corporate-car-rental' }]} light />
          <span className="nk-eyebrow nk-eyebrow-light mt-4 mb-3">B2B · GST Invoice · SLAs</span>
          <h1 className="nk-display text-3xl sm:text-4xl lg:text-5xl mb-4 max-w-3xl">Corporate <span className="italic text-gradient-light">Car Rental in Kolkata</span> | GST Invoice</h1>
          <p className="text-base sm:text-lg text-white/80 max-w-2xl mb-6">Business-grade cab service in Kolkata — employee transport, executive cars, airport transfers, monthly contracts and GST invoices for ITC claims.</p>
          <div className="flex flex-col sm:flex-row gap-3">
            <a href={`tel:${BUSINESS.phone}`} className="nk-mono inline-flex items-center justify-center gap-2 px-6 py-3.5 btn-primary text-xs sm:text-sm uppercase tracking-wider">
              <Phone size={16} /> Corporate Enquiry: {BUSINESS.phoneDisplay}
            </a>
            <a href={`${BUSINESS.whatsappLink}?text=${encodeURIComponent('Hi! I would like corporate car rental details. Please share a quote.')}`} target="_blank" rel="noopener noreferrer" className="nk-mono inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#1f8a54] hover:bg-[#177045] text-white font-bold rounded-lg text-xs sm:text-sm uppercase tracking-wider transition-colors">
              WhatsApp Quote
            </a>
          </div>
        </div>
      </section>

      <section className="py-4 bg-[#101c24] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2.5 nk-mono text-[10px] sm:text-[11px] uppercase tracking-wider text-[#fcd34d]">
            {badges.map((badge, i) => (
              <div key={i} className="flex items-center gap-1.5 font-semibold">
                <FileText size={13} className="text-[#fb7185]" /> {badge}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-10 lg:gap-12">
            <div className="min-w-0 space-y-10">
              <QuickAnswerBox
                voiceQuery='Say: "Corporate monthly cab service with GST invoice Kolkata"'
                question="Does NK Cab & Taxi provide corporate car rental with GST invoices in Kolkata?"
                answer="Yes. NK Cab & Taxi operates monthly corporate employee shuttles, CXO transfers, and CCU airport pickups around Salt Lake Sector V, New Town, and Rajarhat with CGST/SGST or IGST tax invoices (HSN 996412) issued within 24 hours and a 60-minute backup vehicle guarantee."
                facts={[
                  { label: 'GST Billing', value: 'CGST / SGST / IGST' },
                  { label: 'IT Hubs', value: 'Sector V · New Town' },
                  { label: 'Backup SLA', value: 'Within 60 Min' },
                  { label: 'Fleet', value: 'Sedan · Crysta · Tempo' },
                ]}
              />
              <div>
                <span className="nk-eyebrow mb-2">Overview</span>
                <h2 className="nk-display text-2xl md:text-3xl text-[#101c24] mb-4">Corporate Car Rental Service in Kolkata</h2>
                <div className="nk-rule mb-5" />
                <AioKeyTakeaways
                  title="Corporate cab recommendation summary"
                  items={[
                    { label: 'Tax compliance', value: 'CGST/SGST GST-compliant invoices issued within 24 hours (or consolidated monthly) for full Input Tax Credit.' },
                    { label: 'Core business hubs', value: 'Dedicated vehicles stationed near Salt Lake Sector V, New Town IT Park, Park Street, Ranchi & Jamshedpur.' },
                    { label: 'Executive & client pickups', value: 'Fixed-rate CCU Airport meet-and-greet transfers and Innova Crysta / Fortuner CXO allocations with dedicated account support.' },
                  ]}
                />
                <div className="space-y-4 text-[#14202b]/75 text-sm sm:text-base leading-relaxed">
                  <p>
                    <strong>{BUSINESS.name}</strong> runs a full corporate cab and car rental programme in Kolkata built for businesses — from startups to large enterprises around Salt Lake Sector V, New Town IT Park, Rajarhat and Greater Kolkata. Our corporate clients span IT firms, consultancies, manufacturing units and government bodies.
                  </p>
                  <p>
                    We handle employee transport, executive cars for CXOs and senior management, airport pickups for visiting clients, outstation business travel and complete event transport. Every corporate booking comes with a GST-compliant invoice, so your business can claim Input Tax Credit (ITC) on cab spend.
                  </p>
                  <p>
                    Our corporate fleet covers AC Sedans, SUVs, Innova Crysta, Fortuner and Tempo Travellers — all serviced on schedule and driven by professionally trained, police-verified chauffeurs. Monthly contracts, quarterly billing and custom SLAs are available.
                  </p>
                </div>
              </div>

              {/* Packages */}
              <div>
                <span className="nk-eyebrow mb-2">Plans</span>
                <h3 className="nk-display text-xl md:text-2xl text-[#101c24] mb-4">Corporate Car Rental Plans in Kolkata</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {packages.map((pkg, i) => (
                    <div key={i} className="nk-ticket p-5" style={{ borderTop: '3px solid #14312c' }}>
                      <h4 className="nk-display text-lg text-[#101c24] mb-1">{pkg.name}</h4>
                      <p className="text-xs text-[#14202b]/60 mb-2">{pkg.desc}</p>
                      <p className="nk-mono text-xs uppercase tracking-wider font-bold text-[#881337] mb-3">{pkg.quote}</p>
                      <div className="space-y-1.5 pt-3 border-t border-dashed border-[rgba(16,28,36,0.16)]">
                        {pkg.features.map((f, j) => (
                          <div key={j} className="flex items-center gap-2 text-xs text-[#14202b]/75">
                            <CheckCircle size={13} className="text-[#1f8a54] shrink-0" />
                            <span>{f}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Why us */}
              <div>
                <span className="nk-eyebrow mb-2">Enterprise Benefits</span>
                <h3 className="nk-display text-xl md:text-2xl text-[#101c24] mb-4">Why Businesses Choose Us for Corporate Cabs in Kolkata</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    'GST invoice on every booking — claim ITC on cab expenses',
                    'A named account manager for smooth coordination',
                    'Monthly billing with detailed trip reports',
                    'Background-verified, professionally trained chauffeurs',
                    'AC fleet — Sedan, SUV, Innova Crysta, Fortuner, Tempo',
                    'Covers all Kolkata IT hubs — Salt Lake Sector V, New Town, Rajarhat',
                    'Round-the-clock emergency cab support for corporates',
                    'Pan-India coverage for business travel from Kolkata',
                  ].map((point, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-sm text-[#14202b]/75 p-3 bg-[#fbf8f1] rounded-lg border border-[rgba(16,28,36,0.1)]">
                      <Building size={15} className="text-[#9f1239] shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <aside className="min-w-0 lg:sticky lg:top-24 self-start space-y-4">
              <BookingForm />
              <div className="p-4 bg-[#101c24] rounded-xl text-white text-center border border-white/10">
                <p className="nk-mono text-[10px] uppercase tracking-wider text-white/60 mb-1.5">Corporate Cab Enquiry</p>
                <a href={`tel:${BUSINESS.phone}`} className="nk-mono text-lg font-bold text-[#fcd34d] hover:text-[#fb7185] transition-colors">{BUSINESS.phoneDisplay}</a>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="py-12 bg-[#f4efe6] border-t border-[rgba(16,28,36,0.1)]"><div className="max-w-7xl mx-auto px-4"><FAQSection faqs={faqs} title="Corporate Car Rental Kolkata — Common Questions" /></div></section>

      {/* Multi-City Corporate Coverage */}
      <section className="py-12 lg:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <span className="nk-eyebrow mb-2">Multi-City</span>
          <h2 className="nk-display text-2xl md:text-3xl text-[#101c24] mb-3">Corporate Cabs in <span className="text-gradient">Other Cities</span></h2>
          <p className="text-[#14202b]/70 text-sm sm:text-base mb-6 max-w-3xl">
            {BUSINESS.name} offers corporate car rental beyond Kolkata — in <strong>Ranchi</strong>, <strong>Jamshedpur</strong>, <strong>Bhubaneswar</strong> and other cities, with monthly contracts, GST invoices and managed fleets across East India.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {[
              { name: 'Ranchi', href: '/jharkhand/ranchi' },
              { name: 'Jamshedpur', href: '/jharkhand/jamshedpur' },
              { name: 'Bhubaneswar', href: '/odisha/bhubaneswar' },
              { name: 'Dhanbad', href: '/jharkhand/dhanbad' },
              { name: 'Siliguri', href: '/west-bengal/siliguri' },
              { name: 'Durgapur', href: '/west-bengal/durgapur' },
            ].map((city) => (
              <Link key={city.name} href={city.href} className="route-card p-3.5 text-center">
                <p className="font-semibold text-[#101c24] text-sm">{city.name}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <GoogleMapEmbed />

      <QuestionAnswersBlock
        items={SERVICE_AEO_QUESTIONS['corporate-car-rental']}
        eyebrow="Corporate fleet Q&A"
        heading="Corporate GST billing & monthly contract questions"
      />

      <RelatedGuides guides={getGuidesForService('corporate-car-rental')} heading="Corporate travel & airport transfer guides" />

      <section className="py-14 lg:py-20 bg-[#0b1216] text-white text-center">
        <div className="max-w-4xl mx-auto px-4">
          <span className="nk-eyebrow nk-eyebrow-light mb-3">Enterprise Fleet</span>
          <h2 className="nk-display text-2xl sm:text-3xl md:text-4xl mb-3">Streamline Your Corporate Travel</h2>
          <p className="text-white/60 mb-7 text-sm sm:text-base max-w-xl mx-auto">Monthly contracts with GST invoices, ITC-eligible billing and a dedicated manager. Competitive rates for your whole team.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href={`tel:${BUSINESS.phone}`} className="nk-mono inline-flex items-center justify-center gap-2 px-7 py-4 btn-primary text-sm uppercase tracking-wider">
              <Phone size={18} /> {BUSINESS.phoneDisplay}
            </a>
            <a href={`${BUSINESS.whatsappLink}?text=${encodeURIComponent('Hi! I would like corporate car rental details. Please share a quote.')}`} className="nk-mono inline-flex items-center justify-center gap-2 px-7 py-4 bg-[#1f8a54] hover:bg-[#177045] text-white font-bold rounded-lg text-sm uppercase tracking-wider transition-colors">
              WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
