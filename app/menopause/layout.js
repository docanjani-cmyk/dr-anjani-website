import { FAQS } from './faqs'

// The rendered FAQ and the schema are the same seven answers, from ./faqs.js.
const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQS.map(f => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
}

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://anjanidixit.com' },
    { '@type': 'ListItem', position: 2, name: 'Menopause & Hormone Therapy', item: 'https://anjanidixit.com/menopause' },
  ],
}

export const metadata = {
  title: 'Menopause & Hormone Therapy (HRT) in Bangalore | Dr. Anjani Dixit',
  description: 'Hormone replacement therapy and non-hormonal care for perimenopause and menopause — hot flashes, sleep, mood and bone health. Indiranagar, Bangalore.',
  keywords: 'menopause treatment bangalore, HRT bangalore, hormone replacement therapy bangalore, menopause doctor indiranagar, perimenopause treatment bangalore, menopause hot flashes treatment bangalore',
  alternates: { canonical: 'https://anjanidixit.com/menopause' },
  openGraph: {
    title: 'Menopause & Hormone Therapy (HRT) in Bangalore | Dr. Anjani Dixit',
    description: 'Hormone replacement therapy and non-hormonal care for perimenopause and menopause — hot flashes, sleep, mood and bone health.',
    url: 'https://anjanidixit.com/menopause',
    images: [{ url: 'https://anjanidixit.com/IMG-20251024-WA0023.jpg', width: 1200, height: 630, alt: 'Dr. Anjani Dixit - Gynaecologist, Bangalore' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Menopause & Hormone Therapy (HRT) in Bangalore | Dr. Anjani Dixit',
    description: 'HRT and non-hormonal care for perimenopause and menopause symptoms, assessed against your own history.',
    images: ['https://anjanidixit.com/IMG-20251024-WA0023.jpg'],
  },
}

export default function Layout({ children }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {children}
    </>
  )
}
