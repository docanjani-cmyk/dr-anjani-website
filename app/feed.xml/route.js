import { HOME_REVIEWS, REVIEW_STATS } from '../lib/reviews'

function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

export async function GET() {
  const items = [...HOME_REVIEWS]
    .sort((a, b) => new Date(b.datePublished) - new Date(a.datePublished))
    .slice(0, 20)
    .map((r) => {
      const title = `${r.condition} — ${r.rating}★ review from ${r.name}`
      const pubDate = new Date(`${r.datePublished}T00:00:00Z`).toUTCString()
      // Newer reviews are sometimes added before their direct Google Maps
      // permalink is captured (url: null) — fall back to the listing itself
      // for the link, and a stable synthetic id for the guid.
      const link = r.url || REVIEW_STATS.mapsUrl
      const guid = r.url || `https://anjanidixit.com/#review-${encodeURIComponent(r.name)}-${r.datePublished}`
      return `    <item>
      <title>${escapeXml(title)}</title>
      <link>${escapeXml(link)}</link>
      <guid isPermaLink="false">${escapeXml(guid)}</guid>
      <pubDate>${pubDate}</pubDate>
      <description><![CDATA[${r.review}]]></description>
    </item>`
    })
    .join('\n')

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Dr. Anjani Dixit — Patient Reviews</title>
    <link>https://anjanidixit.com</link>
    <atom:link href="https://anjanidixit.com/feed.xml" rel="self" type="application/rss+xml" />
    <description>Latest verified patient reviews for Dr. Anjani Dixit, gynaecologist in Indiranagar, Bengaluru.</description>
    <language>en-in</language>
${items}
  </channel>
</rss>
`

  return new Response(xml, {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' },
  })
}
