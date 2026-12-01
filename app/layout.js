import './globals.css'
import Script from 'next/script'
import AttributionTracker from './lib/AttributionTracker'
import { SCHEMA_REVIEWS, REVIEW_STATS } from './lib/reviews'

// Homepage title/description were rewritten 2026-09-17: GSC showed five
// Indiranagar-flavored queries (gynaecologist/gynecologist x in/indiranagar
// word order) ranking position 1-2.3 with ~100 combined impressions and zero
// clicks. The old title ("Laparoscopic Surgeon, Bangalore") never matched
// what those searchers typed, so nothing was bolded and there was no reason
// to click a snippet that didn't look relevant. Leading with "Gynaecologist
// in Indiranagar" targets that exact cluster; the laparoscopic-surgery and
// ivf-infertility pages already carry their own dedicated titles for those
// terms, so the homepage doesn't need to double up on them.
export const metadata = {
  title: 'Dr. Anjani Dixit | Gynaecologist in Indiranagar, Bengaluru',
  description: `Dr. Anjani Dixit — a trusted gynaecologist in Indiranagar, Bengaluru. 14+ years, 5.0★ on Google, ${REVIEW_STATS.total}+ reviews. Book online or via WhatsApp.`,
  keywords: 'best gynecologist bangalore, IVF specialist bangalore, laparoscopic surgeon bangalore, fertility specialist bangalore, endometriosis treatment bangalore, fibroid surgery bangalore, PCOS treatment bangalore, Dr Anjani Dixit, gynecologist indiranagar',
  metadataBase: new URL('https://anjanidixit.com'),
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Dr. Anjani Dixit | Gynaecologist in Indiranagar, Bengaluru',
    description: `Trusted gynaecologist in Indiranagar, Bengaluru with 14+ years' experience. 5.0★ rating, ${REVIEW_STATS.total}+ verified reviews. Book online or on WhatsApp.`,
    url: 'https://anjanidixit.com',
    siteName: 'Dr. Anjani Dixit',
    images: [{ url: 'https://anjanidixit.com/IMG-20251024-WA0023.jpg', width: 1200, height: 630, alt: 'Dr. Anjani Dixit - Gynaecologist in Indiranagar, Bengaluru' }],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Dr. Anjani Dixit | Gynaecologist in Indiranagar, Bengaluru',
    description: `Trusted gynaecologist in Indiranagar, Bengaluru. 14+ years, 5.0★ on Google, ${REVIEW_STATS.total}+ reviews.`,
    images: ['https://anjanidixit.com/IMG-20251024-WA0023.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
      'max-video-preview': -1,
    },
  },
}

const physicianSchema = {
  '@context': 'https://schema.org',
  '@type': 'Physician',
  name: 'Dr. Anjani Dixit',
  description: 'Laparoscopic Gynecologic Surgeon, IVF & Fertility Specialist, and Obstetrician based in Indiranagar, Bangalore, India.',
  url: 'https://anjanidixit.com',
  telephone: '+917411722580',
  email: 'doc.anjani@gmail.com',
  image: 'https://anjanidixit.com/IMG-20251024-WA0023.jpg',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '31, 80 Feet Rd, Indiranagar',
    addressLocality: 'Bangalore',
    addressRegion: 'Karnataka',
    postalCode: '560038',
    addressCountry: 'IN',
  },
  medicalSpecialty: ['Obstetrics', 'Gynecology', 'ReproductiveMedicine'],
  hasCredential: ['MBBS', 'DNB - Obstetrics & Gynecology', 'FMAS'],
  hospitalAffiliation: [
    { '@type': 'Hospital', name: 'Motherhood Hospital, Indiranagar', address: { '@type': 'PostalAddress', addressLocality: 'Bangalore', addressRegion: 'Karnataka', addressCountry: 'IN' } },
    { '@type': 'Hospital', name: 'Cloudnine Hospital, Old Airport Road', address: { '@type': 'PostalAddress', addressLocality: 'Bangalore', addressRegion: 'Karnataka', addressCountry: 'IN' } },
    { '@type': 'Hospital', name: 'Manipal Hospital, Old Airport Road', address: { '@type': 'PostalAddress', addressLocality: 'Bangalore', addressRegion: 'Karnataka', addressCountry: 'IN' } },
    { '@type': 'Hospital', name: 'Milann Fertility Center, Indiranagar', address: { '@type': 'PostalAddress', addressLocality: 'Bangalore', addressRegion: 'Karnataka', addressCountry: 'IN' } },
    { '@type': 'Hospital', name: 'Revive Hospital, Indiranagar', address: { '@type': 'PostalAddress', addressLocality: 'Bangalore', addressRegion: 'Karnataka', addressCountry: 'IN' } },
    { '@type': 'Hospital', name: 'Ayaansh Hospital, Indiranagar', address: { '@type': 'PostalAddress', addressLocality: 'Bangalore', addressRegion: 'Karnataka', addressCountry: 'IN' } },
  ],
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '5.0',
    reviewCount: String(REVIEW_STATS.total),
    bestRating: '5',
  },
  review: SCHEMA_REVIEWS.map(r => ({
    '@type': 'Review',
    author: { '@type': 'Person', name: r.name },
    datePublished: r.datePublished,
    reviewRating: { '@type': 'Rating', ratingValue: String(r.rating), bestRating: '5', worstRating: '1' },
    reviewBody: r.review,
    url: r.url,
    publisher: { '@type': 'Organization', name: 'Google' },
  })),
  openingHours: 'Mo-Sa 09:00-19:00',
  sameAs: [
    'https://www.linkedin.com/in/dr-anjani/',
    'https://www.facebook.com/anjani.dixit.5/',
  ],
}

const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': 'MedicalClinic',
  name: 'Dr. Anjani Dixit – Kasper Multi-Speciality Clinic',
  url: 'https://anjanidixit.com',
  telephone: '+917411722580',
  email: 'doc.anjani@gmail.com',
  image: 'https://anjanidixit.com/IMG-20251024-WA0023.jpg',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '31, 80 Feet Rd, Indiranagar',
    addressLocality: 'Bangalore',
    addressRegion: 'Karnataka',
    postalCode: '560038',
    addressCountry: 'IN',
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: '09:00',
      closes: '19:00',
    },
  ],
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '5.0',
    reviewCount: String(REVIEW_STATS.total),
    bestRating: '5',
  },
  priceRange: '₹₹',
  sameAs: [
    'https://www.linkedin.com/in/dr-anjani/',
    'https://www.facebook.com/anjani.dixit.5/',
  ],
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/uterus-favicon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/uterus-favicon.svg" />
        {/* The faces themselves are declared in globals.css and served from
            /fonts. Preloaded because they are needed by the first paint —
            body copy and every heading — and would otherwise be discovered
            only after the CSS has been parsed. */}
        <link rel="preload" href="/fonts/inter-variable.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/playfair-display-variable.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(physicianSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
      </head>
      <body>
        <AttributionTracker />
        {children}
        {/* The queue is defined inline and immediately, so a conversion clicked
            two seconds after load is captured whether or not the tag has
            arrived — gtag() calls simply queue in dataLayer and are replayed
            when gtag.js loads. The tag itself is lazyOnload: GA4 plus the Ads
            tag are 333KB of script, the heaviest thing on the page, and
            nothing needs them before a click. */}
        <Script id="gtag-queue" strategy="beforeInteractive">{`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-TKCQJPPP68');
          gtag('config', 'AW-1796712782');
        `}</Script>
        <Script src="https://www.googletagmanager.com/gtag/js?id=G-TKCQJPPP68" strategy="lazyOnload" />

        {/* ChatGPT Ads pixel, split the same way as gtag: the queue and the
            init call run immediately so an event fired before the SDK arrives
            is replayed, and the SDK itself waits for load rather than
            competing with the page.

            `debug: true` logs pixel activity to the console — keep it while the
            conversion setup is being verified in ChatGPT Ads, then turn it off. */}
        <Script id="oaiq-queue" strategy="beforeInteractive">{`
          window.oaiq = window.oaiq || function(){ (window.oaiq.q = window.oaiq.q || []).push(arguments) };
          window.oaiq('init', { pixelId: '52sETQskKJ8czQvYYBQk17', debug: true });
        `}</Script>
        <Script src="https://bzrcdn.openai.com/sdk/oaiq.min.js" strategy="lazyOnload" />
      </body>
    </html>
  )
}
