import type { Metadata } from 'next';
import Script from 'next/script';
import { Fraunces, Manrope, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingButtons from '@/components/FloatingButtons';
import ScrollToTop from '@/components/ScrollToTop';
import AiSearchAnalytics from '@/components/AiSearchAnalytics';
import { BUSINESS } from '@/lib/data';
import { generateLocalBusinessSchema, generateOrganizationSchema, generateBrandSchema, generateWebsiteSchema, generateTaxiServiceSchema, generateHowToBookSchema } from '@/lib/seo';

// Body / UI face — Manrope (warm geometric, distinctly not the generic Inter look)
const manrope = Manrope({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
  preload: true,
  adjustFontFallback: true,
});

// Display face — Fraunces (high-contrast editorial serif with character)
const fraunces = Fraunces({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-heading',
  preload: true,
});

// Micro-label / signage face — JetBrains Mono (wayfinding, ticket stubs, eyebrows)
const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  display: 'swap',
  variable: '--font-mono',
  preload: true,
});

export const metadata: Metadata = {
  metadataBase: new URL(BUSINESS.domain),
  title: {
    default: 'NK Cab & Taxi Kolkata | One-Way Drop Taxi Specialist | Outstation & Airport Taxi Since 2019',
    template: '%s | NK Cab & Taxi',
  },
  description: `NK Cab & Taxi — East India's one-way drop taxi specialist since 2019. Kolkata outstation cabs | Airport transfers | Local 4hr hire. Police-verified drivers, AC Innova Crysta, Ertiga, Dzire. 4.8★ rated. No surge ever. Call ${BUSINESS.phone}`,
  // keywords meta tag intentionally removed — Google has ignored it since 2009
  // and a long list signals keyword stuffing. Page-level metadata handles targeting.
  authors: [{ name: BUSINESS.name, url: BUSINESS.domain }],
  creator: BUSINESS.name,
  publisher: BUSINESS.name,
  classification: 'Travel & Transportation',
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: 'NK Cab & Taxi',
    images: [
      {
        url: `${BUSINESS.domain}/herobanner.webp`,
        width: 1200,
        height: 630,
        alt: 'NK Cab & Taxi — Premium Innova Crysta cab on Kolkata highway with Howrah Bridge backdrop',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NK Cab & Taxi | One-Way Drop Taxi Specialist | East India Since 2019',
    description: `East India one-way drop specialist since 2019. Kolkata airport taxi, outstation to Darjeeling, Puri, Ranchi. AC Innova Crysta, Ertiga, Sedan. No surge 24/7. Call ${BUSINESS.phone}`,
    images: [`${BUSINESS.domain}/herobanner.webp`],
  },
  // Page-level metadata declares self-referencing canonicals (and homepage sets hreflang)
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  // ─── Google Search Console Verification ────────────────────────────────────
  // IMPORTANT: Uncomment and fill in your verification code below to enable
  // meta-tag ownership verification for Google Search Console.
  // To get the code: GSC → Settings → Ownership Verification → HTML Tag method
  // Example: if the tag is <meta name="google-site-verification" content="ABC123" />
  // then set google: 'ABC123'
  //
  // NOTE: The public/b8e4c2a1f3d7e9b0.txt file already provides HTML-file verification.
  // Adding the meta tag below provides a second verification method (belt & suspenders).
  //
  // verification: {
  //   google: 'YOUR_GOOGLE_SITE_VERIFICATION_CODE',  // from GSC HTML Tag method
  //   other: { 'msvalidate.01': ['YOUR_BING_VERIFICATION_CODE'] },
  // },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/logo.png', sizes: '48x48', type: 'image/png' },
      { url: '/logo.png', sizes: '96x96', type: 'image/png' },
      { url: '/logo.png', sizes: '144x144', type: 'image/png' },
      { url: '/logo.png', sizes: '192x192', type: 'image/png' },
      { url: '/logo.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: [
      { url: '/logo.png', sizes: '180x180', type: 'image/png' },
    ],
    shortcut: '/favicon.ico',
  },
  category: 'Travel & Transportation',
  other: {
    'format-detection': 'telephone=yes',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const localBusinessSchema = generateLocalBusinessSchema();
  const orgSchema = generateOrganizationSchema();
  const brandSchema = generateBrandSchema();
  const websiteSchema = generateWebsiteSchema();
  const taxiServiceSchema = generateTaxiServiceSchema();
  const howToBookSchema = generateHowToBookSchema();

  // ItemList of services — eligible for Google\'s "Sitelinks" and rich results
  const servicesItemList = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'NK Cab & Taxi — Cab Services',
    description: 'All taxi and cab services offered by NK Cab & Taxi across East India',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Outstation Cab Service', url: `${BUSINESS.domain}/services/outstation/` },
      { '@type': 'ListItem', position: 2, name: 'Airport Transfer Service', url: `${BUSINESS.domain}/services/airport-transfer/` },
      { '@type': 'ListItem', position: 3, name: 'Local Taxi Service', url: `${BUSINESS.domain}/services/local-taxi/` },
      { '@type': 'ListItem', position: 4, name: 'One Way Cab Service', url: `${BUSINESS.domain}/services/one-way/` },
      { '@type': 'ListItem', position: 5, name: 'Wedding Car Rental', url: `${BUSINESS.domain}/services/wedding-car-rental/` },
      { '@type': 'ListItem', position: 6, name: 'Corporate Car Rental', url: `${BUSINESS.domain}/services/corporate-car-rental/` },
    ],
  };

  return (
    <html lang="en-IN" dir="ltr" className={`${manrope.variable} ${fraunces.variable} ${jetbrains.variable}`} suppressHydrationWarning>
      <head>
        {/* Google Tag Manager — GTM-5VKP87LN */}
        <Script
          id="gtm-head"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','GTM-5VKP87LN');`,
          }}
        />
        {/* End Google Tag Manager */}

        {/* Google Analytics GA4 — Measurement ID: G-X4V31JY158 */}
        <Script
          id="gtag-js"
          strategy="afterInteractive"
          src="https://www.googletagmanager.com/gtag/js?id=G-X4V31JY158"
        />
        <Script
          id="gtag-config"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-X4V31JY158', {
                page_path: window.location.pathname,
                send_page_view: true
              });
            `,
          }}
        />
        {/* End Google Analytics */}

        {/* DNS Prefetch — only for resources actually loaded on this page */}
        <link rel="dns-prefetch" href="https://wa.me" />
        <link rel="dns-prefetch" href="https://g.page" />
        {/* Uncomment when GA/GTM is enabled: */}
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
        <link rel="dns-prefetch" href="https://www.google-analytics.com" />

        {/* ═══ CRITICAL: Preload LCP hero image ═══
            This eliminates the 2,000ms "Element render delay" in PageSpeed.
            Without this, browser waits for React hydration before discovering the image. */}
        <link rel="preload" as="image" type="image/webp" href="/herobanner1.webp" fetchPriority="high" />
        
        {/* Content-Language for SEO */}
        <meta httpEquiv="Content-Language" content="en-IN" />
        {/* hrefLang is handled per-page via Next.js metadata.alternates — not here */}
        
        {/* PWA & Theme */}
        <meta name="theme-color" content="#9f1239" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="apple-mobile-web-app-title" content="NK Cab" />

        {/* GMB Integration — update with your GBP link */}
        <link rel="me" href={BUSINESS.gbpLink} />
        <link rel="author" href={BUSINESS.gbpLink} />
        <link rel="alternate" type="text/plain" title="LLMs Ground Truth" href="/llms.txt" />
        <link rel="alternate" type="text/plain" title="Well-Known LLMs Ground Truth" href="/.well-known/llms.txt" />
        <link rel="alternate" type="application/json" title="Verified Taxi Operations Facts" href="/facts.json" />
        <link rel="alternate" type="application/rss+xml" title="NK Cab & Taxi — East India Travel Guides RSS" href="/feed.xml" />
        <link rel="sitemap" type="application/xml" title="Sitemap" href="/sitemap_index.xml" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(brandSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(taxiServiceSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(howToBookSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesItemList) }}
        />
      </head>
      <body className={`${manrope.className} antialiased`} suppressHydrationWarning>
        {/* Google Tag Manager (noscript) — required fallback for browsers with JS disabled */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-5VKP87LN"
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          />
        </noscript>
        {/* End Google Tag Manager (noscript) */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2.5 focus:rounded-lg focus:bg-[#9f1239] focus:text-white focus:font-bold focus:text-xs focus:uppercase focus:tracking-wider focus:shadow-lg"
        >
          Skip to main content
        </a>
        <Header />
        <main id="main-content" tabIndex={-1} className="min-h-screen focus:outline-none">{children}</main>
        <Footer />
        <FloatingButtons />
        <ScrollToTop />
        <AiSearchAnalytics />
      </body>
    </html>
  );
}
