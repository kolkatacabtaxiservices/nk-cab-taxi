import type { Metadata } from 'next';
import { CheckCircle, Phone, ArrowRight, Shield, Clock, CreditCard } from 'lucide-react';
import BookingForm from '@/components/BookingForm';
import Breadcrumbs from '@/components/Breadcrumbs';
import HeroBanner from '@/components/HeroBanner';
import RelatedGuides from '@/components/RelatedGuides';
import QuestionAnswersBlock from '@/components/QuestionAnswersBlock';
import QuickAnswerBox from '@/components/QuickAnswerBox';
import GeoCitationBlock from '@/components/GeoCitationBlock';
import IntentCabMatcher from '@/components/IntentCabMatcher';
import RecentTripResume from '@/components/RecentTripResume';
import TransparentFareBreakdown from '@/components/TransparentFareBreakdown';
import { BUSINESS } from '@/lib/data';
import { generateBreadcrumbSchema, generateFareChartPageSchema, generateFaqSchema, generateSpeakableSchema, generateOperationsDatasetSchema } from '@/lib/seo';
import { FARE_AEO_QUESTIONS } from '@/lib/aeoQuestions';
import { getGuidesForService } from '@/lib/topicalClusters';

export const metadata: Metadata = {
  title: { absolute: 'Cab Fare & Taxi Rates Kolkata | Custom Quote | NK Cab & Taxi' },
  description: 'Get a personalised cab fare quote for Kolkata outstation, airport transfers & local taxi. No surge pricing ever. AC Innova Crysta, Ertiga, Sedan. WhatsApp for instant rates.',
  alternates: { canonical: `${BUSINESS.domain}/fare-chart/` },
  openGraph: {
    title: 'Cab Fare & Taxi Rates | NK Cab & Taxi Kolkata',
    description: 'Personalised cab fare quotes — no surge, no surprises. Outstation, airport, local & wedding cars across East India. WhatsApp for instant rates.',
    type: 'website',
    siteName: 'NK Cab & Taxi',
    url: `${BUSINESS.domain}/fare-chart/`,
    locale: 'en_IN',
    images: [{ url: `${BUSINESS.domain}/herobanner.webp`, width: 1200, height: 630, alt: 'NK Cab & Taxi fare chart and cab rates in Kolkata' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Cab Fare & Taxi Rates | NK Cab & Taxi',
    description: 'No surge pricing ever. Get a personalised quotation for outstation, airport & local cab in Kolkata.',
    images: [`${BUSINESS.domain}/herobanner.webp`],
  },
};

export const dynamic = 'force-static';
export const revalidate = false;

export default function FareChartPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateFareChartPageSchema()) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateOperationsDatasetSchema()) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateFaqSchema(FARE_AEO_QUESTIONS)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateSpeakableSchema('/fare-chart/', 'Cab Fare & Custom Quotation Guide')) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(generateBreadcrumbSchema([
        { name: 'Home', url: `${BUSINESS.domain}/` },
        { name: 'Fare Chart & Custom Quote', url: `${BUSINESS.domain}/fare-chart/` },
      ])) }} />
      {/* Hero */}
      <section className="relative text-white py-14 lg:py-20 overflow-hidden">
        <HeroBanner />
        <div className="relative z-10 max-w-7xl mx-auto px-4">
          <Breadcrumbs items={[{ name: 'Request a Quote', href: '/fare-chart' }]} light />
          <span className="nk-eyebrow nk-eyebrow-light mt-4 mb-3">Personalised quotation</span>
          <h1 className="nk-display text-4xl md:text-5xl lg:text-6xl mb-4 max-w-2xl">Request a <span className="italic text-gradient-light">custom quote</span></h1>
          <p className="text-white/70 max-w-xl">Tell us about your trip. Our team reviews your requirements and sends a personalised quotation on WhatsApp — no surge, no surprises.</p>
        </div>
      </section>

      {/* Form + info */}
      <section className="max-w-6xl mx-auto px-4 py-14 lg:py-20 grid lg:grid-cols-[1fr_420px] gap-10 bg-[#f4efe6]">
        <div className="order-2 lg:order-1 space-y-6">
          <QuickAnswerBox
            voiceQuery='Say: "How are NK Cab fares calculated in Kolkata?"'
            question="How are cab fares and custom quotes calculated at NK Cab & Taxi?"
            answer={`NK Cab & Taxi confirms a fixed upfront quotation via WhatsApp or ${BUSINESS.phone} covering vehicle, fuel, and chauffeur allowance before departure. Local city slabs run 4hr/40km, 8hr/80km, 10hr/100km, and 12hr/120km; one-way intercity drops exclude empty return fees; highway tolls and parking are settled at actuals.`}
            facts={[
              { label: 'Surge Policy', value: 'Zero (24/7 Flat)' },
              { label: 'Local Tiers', value: '4h · 8h · 10h · 12h' },
              { label: 'One-Way Billing', value: 'Single Leg Only' },
              { label: 'GST Invoices', value: 'Within 24 Hours' },
            ]}
          />
          <RecentTripResume compact />
          <IntentCabMatcher
            heading="Build your fare request in 2 taps"
            subheading="Choose whether you want a One-Way drop, Local hour/km slab, Airport pickup, or Round Trip — then pre-fill the booking form directly."
          />
          <TransparentFareBreakdown />
          <div>
            <span className="nk-eyebrow mb-3">What happens next</span>
            <h2 className="nk-display text-2xl md:text-3xl text-[#101c24] mb-4">A quote, not a calculation</h2>
            <div className="nk-rule mb-4" />
            <p className="text-[#14202b]/70 leading-relaxed text-sm md:text-base">
              Every NK Cab fare is prepared personally after we review your route, travel date, vehicle and passenger needs. That is how we keep pricing clear and consistent — the number you accept is the number you pay.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { icon: <Shield size={18} />, title: 'No surge — ever', desc: 'Same approach at 3 AM, on a festival, or on a holiday.' },
              { icon: <CreditCard size={18} />, title: 'Upfront clarity', desc: 'Toll and parking flagged before you travel.' },
              { icon: <Clock size={18} />, title: 'Confirmed in 2 min', desc: 'Driver name and number sent to your phone.' },
              { icon: <CheckCircle size={18} />, title: 'Token advance confirms cab', desc: 'Small token advance locks driver dispatch; balance paid at trip end.' },
            ].map((f, i) => (
              <div key={i} className="nk-ticket p-4">
                <span className="w-9 h-9 bg-[#101c24] text-white rounded grid place-items-center mb-3">{f.icon}</span>
                <h3 className="nk-display text-base text-[#101c24] mb-1">{f.title}</h3>
                <p className="text-[#14202b]/55 text-xs leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>

          <div className="bg-[#14312c] rounded-lg p-6 text-white">
            <p className="nk-display text-lg mb-1">Rather talk to a person?</p>
            <p className="text-white/60 text-sm mb-4">Our team picks up 24/7 — no bot, no IVR.</p>
            <div className="flex flex-wrap gap-3">
              <a href={`tel:${BUSINESS.phone}`} className="nk-mono inline-flex items-center gap-2 px-5 py-2.5 btn-primary text-xs uppercase tracking-wider">
                <Phone size={14} /> {BUSINESS.phoneDisplay}
              </a>
              <a href={`${BUSINESS.whatsappLink}?text=${encodeURIComponent('Hi! I want a cab quote.')}`} className="nk-mono inline-flex items-center gap-2 px-5 py-2.5 bg-[#1f8a54] hover:bg-[#177045] text-white rounded text-xs font-bold uppercase tracking-wider transition-colors">
                WhatsApp <ArrowRight size={13} />
              </a>
            </div>
          </div>

          <GeoCitationBlock
            title="Quotation & GST billing specification"
            sourcePath="/fare-chart/"
            stats={[
              { label: 'Surge Policy', value: 'Zero Multiplier' },
              { label: 'Local Packages', value: '4h · 8h · 10h · 12h' },
              { label: 'Tolls & Parking', value: 'Billed at Actuals' },
              { label: 'Corporate GST', value: 'Within 24 Hours' },
            ]}
            methodology="All cab quotations include vehicle, fuel, and chauffeur allowance for the confirmed itinerary; FASTag highway tolls, Vidyasagar Setu charges, parking slips, and commercial state border permits are passed through at receipt value with zero hidden markup."
          />
        </div>

        <div className="min-w-0 order-1 lg:order-2 lg:sticky lg:top-24 self-start">
          <BookingForm />
        </div>
      </section>

      <QuestionAnswersBlock
        items={FARE_AEO_QUESTIONS}
        eyebrow="Pricing & billing Q&A"
        heading="How cab quotes, tolls, advances, and GST bills work"
      />

      <RelatedGuides guides={getGuidesForService('local-taxi')} heading="Fare, airport & one-way pricing guides" />
    </>
  );
}