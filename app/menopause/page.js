'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import { trackBooking, trackWhatsApp, trackCall } from '../lib/attribution'
import StickyActionBar from '../components/StickyActionBar'
import { waHref } from '../lib/whatsapp'
import PracticeLocations from '../components/PracticeLocations'
import RelatedServices from '../components/RelatedServices'
import MobileMore from '../components/MobileMore'
import { ReviewGrid } from '../components/ReviewCard'
import { MENOPAUSE_REVIEWS, REVIEW_STATS } from '../lib/reviews'
import { FAQS } from './faqs'

const CFG = {
  phone: '7411722580',
  phoneDisplay: '+91 74117 22580',
  booking: 'https://meet-my-doctor.firebaseapp.com/#/?uid=47150&eid=38605',
  maps: 'https://maps.app.goo.gl/8MKPqCCGujp34cXe7',
}

const IMG = {
  logo: '/Photos/Anjani%20website/Anjani%20Prityn%20DP.png',
  // A stock consultation scene, not a photograph of Dr. Anjani — the alt text
  // below says so, matching the same honest handling on the PCOS page.
  hero: '/Photos/pcos-consultation.jpg',
}

const IconStar = () => (
  <svg className="w-4 h-4" fill="#F59E0B" viewBox="0 0 20 20" aria-hidden="true">
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
  </svg>
)

const IconWhatsApp = () => (
  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
)

const IconPhone = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5} aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
  </svg>
)

const NAV_LINKS = [
  ['Home', '/'],
  ['PCOS Treatment', '/pcos'],
  ['Hysterectomy', '/hysterectomy'],
  ['Pregnancy Care', '/pregnancy'],
  ['Laparoscopic Surgery', '/laparoscopic-surgery'],
]

const SIGNS = [
  { title: 'Hot flashes & night sweats', desc: 'The symptom most associated with menopause — sudden heat, flushing and sweating, often disrupting sleep when it happens at night.' },
  { title: 'Irregular periods', desc: 'Cycles that become shorter, longer, heavier or lighter in the years before periods stop altogether — the hallmark of perimenopause.' },
  { title: 'Vaginal dryness & discomfort', desc: 'Falling oestrogen thins and dries the vaginal tissue, which can make sex uncomfortable and increase irritation or infections.' },
  { title: 'Sleep disruption', desc: 'Difficulty falling or staying asleep, with or without night sweats as the trigger.' },
  { title: 'Mood changes', desc: 'Low mood, irritability or anxiety that can appear or worsen through the transition, sometimes before periods even become irregular.' },
  { title: 'Joint aches & brain fog', desc: 'Less talked about, but genuinely reported by many women — aching joints and a sense of mental fuzziness that often improves with treatment.' },
]

const OPTIONS = [
  { title: 'Hormone replacement therapy (HRT)', desc: 'Oestrogen, usually combined with a progestogen if the uterus is still present, replacing what the ovaries stop producing. The most effective treatment for hot flashes, night sweats and bone protection for most candidates.' },
  { title: 'Local vaginal oestrogen', desc: 'A low-dose cream, tablet or ring applied directly, for dryness and discomfort during sex — effective with minimal absorption into the rest of the body, and usable even by some women for whom systemic HRT is not suitable.' },
  { title: 'Non-hormonal medication', desc: 'Certain antidepressants (SSRIs/SNRIs) and gabapentin meaningfully reduce hot flashes for women who cannot or do not want to take hormones.' },
  { title: 'Bone health monitoring', desc: 'Falling oestrogen accelerates bone loss. A bone density scan and calcium, vitamin D and weight-bearing exercise advice are part of ongoing care, with or without HRT.' },
  { title: 'Lifestyle measures', desc: 'Sleep hygiene, regular exercise, and attention to cardiovascular risk factors — all worth addressing alongside whatever medical treatment is chosen, not instead of it.' },
]

export default function MenopausePage() {
  const [openFaq, setOpenFaq] = useState(null)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    if (!menuOpen) return
    const onClick = (e) => { if (!e.target.closest('header')) setMenuOpen(false) }
    const onKey = (e) => { if (e.key === 'Escape') setMenuOpen(false) }
    document.addEventListener('click', onClick)
    document.addEventListener('keydown', onKey)
    return () => { document.removeEventListener('click', onClick); document.removeEventListener('keydown', onKey) }
  }, [menuOpen])

  return (
    <div style={{ backgroundColor: '#FAFAF8', color: '#1A2E28' }}>

      {/* NAV */}
      <header className="sticky top-0 z-50" style={{ backgroundColor: 'rgba(250,250,248,0.96)', backdropFilter: 'blur(12px)', borderBottom: '1px solid #E3EDE9' }}>
        <nav className="max-w-6xl mx-auto px-5 py-4 flex items-center justify-between">
          <a href="/" className="flex items-center gap-3">
            <img src={IMG.logo} alt="Dr. Anjani Dixit" className="w-10 h-10 rounded-full object-cover" style={{ border: '2px solid #C4D9D1' }} />
            <div>
              <div className="font-semibold text-sm" style={{ fontFamily: 'Playfair Display, serif', color: '#1A2E28' }}>Dr. Anjani Dixit</div>
              <div className="text-xs" style={{ color: '#7A9C90' }}>MBBS · DNB · FMAS</div>
            </div>
          </a>
          <div className="hidden lg:flex items-center gap-5">
            {NAV_LINKS.map(([label, href]) => (
              <a key={href} href={href} className="text-sm font-medium whitespace-nowrap transition-opacity hover:opacity-70" style={{ color: '#2C5249' }}>{label}</a>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <a href={`tel:${CFG.phone}`} onClick={() => trackCall()} className="hidden sm:flex items-center gap-1.5 text-sm font-medium" style={{ color: '#2C5249' }}>
              <IconPhone /> {CFG.phoneDisplay}
            </a>
            <a href={CFG.booking} onClick={() => trackBooking('ads_conversion_Contact_Us_1')} target="_blank" rel="noopener noreferrer"
              className="hidden lg:inline-block px-5 py-2 rounded-full text-sm font-semibold text-white"
              style={{ backgroundColor: '#2C5249' }}>
              Book Consultation
            </a>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="lg:hidden p-2"
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
            >
              <div className="w-5 flex flex-col gap-1.5">
                <span className="block h-px w-full transition-all origin-center" style={{ backgroundColor: '#1A2E28', transform: menuOpen ? 'rotate(45deg) translateY(5px)' : 'none' }} />
                <span className="block h-px transition-all" style={{ backgroundColor: '#1A2E28', width: menuOpen ? 0 : '100%' }} />
                <span className="block h-px w-full transition-all origin-center" style={{ backgroundColor: '#1A2E28', transform: menuOpen ? 'rotate(-45deg) translateY(-5px)' : 'none' }} />
              </div>
            </button>
          </div>
        </nav>

        {menuOpen && (
          <div className="lg:hidden px-5 pb-5 space-y-3" style={{ borderTop: '1px solid #E3EDE9', paddingTop: '1rem' }}>
            {NAV_LINKS.map(([label, href]) => (
              <a key={href} href={href} onClick={() => setMenuOpen(false)} className="block text-sm font-medium py-1" style={{ color: '#2C5249' }}>{label}</a>
            ))}
            <a href={CFG.booking} target="_blank" rel="noopener noreferrer"
              onClick={() => { trackBooking('ads_conversion_Contact_Us_1'); setMenuOpen(false) }}
              className="block w-full text-center text-white py-3 rounded-full text-sm font-semibold mt-3"
              style={{ backgroundColor: '#2C5249' }}>
              Book Consultation
            </a>
          </div>
        )}
      </header>

      {/* HERO */}
      <section style={{ background: 'linear-gradient(135deg, #f5f0e8 0%, #fafaf8 55%, #eef4f1 100%)' }}>
        <div className="max-w-6xl mx-auto px-5 py-10 lg:py-20 grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div className="order-2 lg:order-1">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase mb-6"
              style={{ backgroundColor: '#E3EDE9', color: '#2C5249' }}>
              Menopause & HRT · Indiranagar · Bangalore
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold mb-5"
              style={{ fontFamily: 'Playfair Display, serif', color: '#1A2E28', lineHeight: 1.1 }}>
              Hormonal Treatment for Menopause<br />
              <em className="font-normal not-italic" style={{ color: '#2C5249' }}>in Bangalore</em>
            </h1>
            <p className="text-lg leading-relaxed mb-4" style={{ color: '#4A6860', maxWidth: '500px' }}>
              Hot flashes, disrupted sleep, vaginal dryness and mood changes are treatable — with hormone replacement therapy where it fits, and real non-hormonal alternatives where it doesn't.
            </p>
            <p className="text-sm font-medium mb-8" style={{ color: '#7A9C90' }}>
              Dr. Anjani Dixit · MBBS, DNB, FMAS · 14+ years
            </p>
            <div data-hero-cta className="flex flex-col sm:flex-row gap-3 mb-8">
              <a href={CFG.booking} onClick={() => trackBooking('ads_conversion_Contact_Us_1')} target="_blank" rel="noopener noreferrer"
                className="px-8 py-4 rounded-full font-semibold text-white text-center hover:opacity-90 transition-opacity"
                style={{ backgroundColor: '#2C5249' }}>
                Book a Consultation
              </a>
              <a onClick={() => trackWhatsApp()} href={waHref('menopause', 'hero')}
                target="_blank" rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-8 py-4 rounded-full font-semibold border-2 hover:shadow-md transition-shadow"
                style={{ borderColor: '#25D366', color: '#25D366' }}>
                <IconWhatsApp /> WhatsApp Us
              </a>
            </div>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
              <div className="flex gap-0.5">{[...Array(5)].map((_, i) => <IconStar key={i} />)}</div>
              <a href={CFG.maps} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold hover:underline" style={{ color: '#1A2E28' }}>5.0 on Google</a>
              <span className="text-sm" style={{ color: '#7A9C90' }}>· {REVIEW_STATS.total} reviews</span>
            </div>
          </div>
          <div className="relative order-1 lg:order-2 rounded-3xl overflow-hidden shadow-2xl mx-auto w-full" style={{ aspectRatio: '3/2', maxHeight: '520px' }}>
            <Image src={IMG.hero} alt="A gynaecology consultation — a doctor discussing treatment options with a patient"
              fill priority sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-center" />
          </div>
        </div>
      </section>

      {/* WHAT IT IS */}
      <section className="py-10 lg:py-16 px-5 bg-white">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl lg:text-3xl font-bold mb-5" style={{ fontFamily: 'Playfair Display, serif', color: '#1A2E28' }}>
            Perimenopause, menopause, and what actually changes
          </h2>
          <p className="text-base leading-relaxed mb-4" style={{ color: '#4A6860' }}>
            Menopause is reached only once you have gone twelve consecutive months without a period, usually somewhere between 45 and 55. Everything leading up to that point — often years of irregular cycles and the first hot flashes — is perimenopause, and it is where most women first seek help.
          </p>
          <p className="text-base leading-relaxed" style={{ color: '#4A6860' }}>
            The underlying change is a fall in oestrogen as the ovaries wind down. That single shift is behind most of what gets reported — hot flashes, sleep disruption, vaginal dryness, mood changes and, longer term, faster bone loss. Treatment is built around replacing or working around that one hormone, which is why it can be managed well rather than simply endured.
          </p>
        </div>
      </section>

      {/* SIGNS */}
      <section className="py-10 lg:py-20 px-5" style={{ backgroundColor: '#F5F0E8' }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8 lg:mb-12">
            <p className="text-xs font-semibold tracking-widest uppercase mb-3" style={{ color: '#7A9C90' }}>Symptoms</p>
            <h2 className="text-3xl lg:text-4xl font-bold mb-3" style={{ fontFamily: 'Playfair Display, serif', color: '#1A2E28' }}>
              What the transition can look like
            </h2>
            <p className="text-sm lg:text-base max-w-2xl mx-auto" style={{ color: '#5A7870' }}>
              Few women get all of these, and the mix and severity vary enormously — a consultation is what sorts out which of this is menopause and which isn't.
            </p>
          </div>
          <MobileMore className="grid md:grid-cols-2 lg:grid-cols-3 gap-5" limit={3} label="signs">
            {SIGNS.map((c, i) => (
              <div key={i} className="bg-white rounded-2xl p-6">
                <h3 className="font-semibold text-base mb-2" style={{ fontFamily: 'Playfair Display, serif', color: '#1A2E28' }}>{c.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: '#5A7870' }}>{c.desc}</p>
              </div>
            ))}
          </MobileMore>
        </div>
      </section>

      {/* TREATMENT OPTIONS */}
      <section className="py-10 lg:py-20 px-5 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8 lg:mb-12">
            <p className="text-xs font-semibold tracking-widest uppercase mb-3" style={{ color: '#7A9C90' }}>Treatment</p>
            <h2 className="text-3xl lg:text-4xl font-bold mb-3" style={{ fontFamily: 'Playfair Display, serif', color: '#1A2E28' }}>
              From HRT to non-hormonal options
            </h2>
            <p className="text-sm lg:text-base max-w-2xl mx-auto" style={{ color: '#5A7870' }}>
              There isn't one right answer for every woman — what fits depends on your symptoms, your history, and what you'd rather avoid.
            </p>
          </div>
          <MobileMore className="grid md:grid-cols-2 lg:grid-cols-3 gap-5" limit={3} label="options">
            {OPTIONS.map((c, i) => (
              <div key={i} className="bg-white rounded-2xl p-6" style={{ border: '1px solid #E3EDE9' }}>
                <h3 className="font-semibold text-base mb-2" style={{ fontFamily: 'Playfair Display, serif', color: '#1A2E28' }}>{c.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: '#5A7870' }}>{c.desc}</p>
              </div>
            ))}
          </MobileMore>
        </div>
      </section>

      {/* IS HRT SAFE */}
      <section className="py-10 lg:py-20 px-5" style={{ backgroundColor: '#F5F0E8' }}>
        <div className="max-w-4xl mx-auto">
          <p className="text-xs font-semibold tracking-widest uppercase mb-3" style={{ color: '#7A9C90' }}>The honest answer</p>
          <h2 className="text-3xl lg:text-4xl font-bold mb-6" style={{ fontFamily: 'Playfair Display, serif', color: '#1A2E28' }}>
            Is HRT safe?
          </h2>
          <div className="grid md:grid-cols-2 gap-5">
            <div className="rounded-3xl p-6 lg:p-8 bg-white">
              <h3 className="font-semibold text-lg mb-3" style={{ fontFamily: 'Playfair Display, serif', color: '#1A2E28' }}>Usually, for most women</h3>
              <p className="text-sm leading-relaxed" style={{ color: '#5A7870' }}>
                Starting within about ten years of menopause, or before age 60, is the picture current evidence supports well — this is sometimes called the "window of opportunity." The alarm that followed early 2000s studies came from older women starting HRT many years after menopause, a very different risk profile that has since been separated out from this one.
              </p>
            </div>
            <div className="rounded-3xl p-6 lg:p-8 bg-white">
              <h3 className="font-semibold text-lg mb-3" style={{ fontFamily: 'Playfair Display, serif', color: '#1A2E28' }}>Discussed carefully, case by case</h3>
              <p className="text-sm leading-relaxed" style={{ color: '#5A7870' }}>
                A personal history of breast cancer, certain clotting disorders, unexplained bleeding, or specific liver and cardiovascular conditions changes the calculation, sometimes ruling systemic HRT out. It rarely rules out treatment altogether — local vaginal oestrogen and non-hormonal medication are usually still on the table.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* THE CONSULTATION */}
      <section className="py-10 lg:py-20 px-5 bg-white">
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8 lg:gap-12 items-start">
          <div>
            <p className="text-xs font-semibold tracking-widest uppercase mb-3" style={{ color: '#7A9C90' }}>Your consultation</p>
            <h2 className="text-2xl lg:text-3xl font-bold mb-4" style={{ fontFamily: 'Playfair Display, serif', color: '#1A2E28' }}>
              What the appointment covers
            </h2>
            <p className="text-base leading-relaxed mb-4" style={{ color: '#4A6860' }}>
              Dr. Anjani reviews your symptoms, periods and medical history — including family history of breast cancer or clotting disorders — and talks through what matters most to you, whether that's hot flashes, sleep, sexual health, or long-term bone protection.
            </p>
            <p className="text-base leading-relaxed" style={{ color: '#4A6860' }}>
              Treatment, once started, isn't left on autopilot — it's reviewed at regular intervals against how you're doing and how your risk profile is changing with age.
            </p>
          </div>
          <div className="rounded-3xl p-6" style={{ backgroundColor: '#F5F0E8' }}>
            <h3 className="font-semibold text-base mb-4" style={{ fontFamily: 'Playfair Display, serif', color: '#1A2E28' }}>What to bring</h3>
            <ul className="space-y-2.5">
              {[
                'A note of your symptoms and how long you’ve had them',
                'Your recent period pattern, or when they stopped',
                'Any personal or family history of breast cancer, blood clots, or heart disease',
                'A list of current medications',
                'A recent bone density scan or mammogram, if you have one',
              ].map(item => (
                <li key={item} className="flex gap-2.5 text-sm leading-relaxed" style={{ color: '#5A7870' }}>
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: '#2C5249' }} />
                  {item}
                </li>
              ))}
            </ul>
            <a onClick={() => trackWhatsApp()} href={waHref('menopause', 'consultation')}
              target="_blank" rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full mt-5 py-3.5 rounded-full text-sm font-semibold text-white"
              style={{ backgroundColor: '#25D366' }}>
              <IconWhatsApp /> Message on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section className="py-10 lg:py-20 px-5" style={{ backgroundColor: '#F5F0E8' }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8 lg:mb-12">
            <p className="text-xs font-semibold tracking-widest uppercase mb-3" style={{ color: '#7A9C90' }}>Patient stories</p>
            <h2 className="text-3xl font-bold" style={{ fontFamily: 'Playfair Display, serif', color: '#1A2E28' }}>
              What patients say
            </h2>
            <p className="text-sm mt-3" style={{ color: '#7A9C90' }}>
              Unedited patient reviews · Google cards link to the original review
            </p>
          </div>
          <ReviewGrid reviews={MENOPAUSE_REVIEWS} columns="md:grid-cols-2 lg:grid-cols-3" />
        </div>
      </section>

      {/* FAQ */}
      <section className="py-10 lg:py-20 px-5 bg-white">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-8 lg:mb-12">
            <p className="text-xs font-semibold tracking-widest uppercase mb-3" style={{ color: '#7A9C90' }}>Questions</p>
            <h2 className="text-3xl font-bold" style={{ fontFamily: 'Playfair Display, serif', color: '#1A2E28' }}>
              Menopause & HRT — your questions
            </h2>
          </div>
          <div className="space-y-2">
            {FAQS.map((faq, i) => (
              <div key={i} className="rounded-2xl overflow-hidden bg-white" style={{ border: '1px solid #E3EDE9' }}>
                <button className="w-full flex items-center justify-between p-5 text-left"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  aria-expanded={openFaq === i}>
                  <span className="font-medium text-sm pr-4" style={{ color: '#1A2E28' }}>{faq.q}</span>
                  <span className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center transition-transform duration-300"
                    style={{ backgroundColor: '#E3EDE9', color: '#2C5249', transform: openFaq === i ? 'rotate(45deg)' : 'none' }}>
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
                    </svg>
                  </span>
                </button>
                {openFaq === i && (
                  <p className="px-5 pb-5 text-sm leading-relaxed" style={{ color: '#5A7870' }}>{faq.a}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHERE SHE PRACTISES */}
      <PracticeLocations
        intro="Menopause care runs out of her Indiranagar clinic. If a bone scan, mammogram, or any related procedure is ever needed, it's arranged at one of these partner hospitals."
      />

      {/* FINAL CTA */}
      <section className="py-10 lg:py-20 px-5" style={{ backgroundColor: '#2C5249' }}>
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
            Find out what actually fits your symptoms
          </h2>
          <p className="mb-8 text-base" style={{ color: '#9ECEC0' }}>
            One consultation is enough to weigh HRT against the alternatives against your own history — not a generic answer.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href={CFG.booking} onClick={() => trackBooking('ads_conversion_Contact_Us_1')} target="_blank" rel="noopener noreferrer"
              className="px-8 py-4 rounded-full font-semibold text-center bg-white hover:bg-gray-50 transition-colors"
              style={{ color: '#2C5249' }}>
              Book a Consultation
            </a>
            <a href={`tel:${CFG.phone}`} onClick={() => trackCall()}
              className="flex items-center justify-center gap-2 px-8 py-4 rounded-full font-semibold border-2 text-white hover:bg-white/10 transition-colors"
              style={{ borderColor: 'rgba(255,255,255,0.4)' }}>
              <IconPhone /> {CFG.phoneDisplay}
            </a>
          </div>
          <p className="text-xs mt-6" style={{ color: '#7FB3A3' }}>
            Kasper Multi-Speciality Clinic · 31, 80 Feet Rd, Indiranagar, Bengaluru 560038 · Video consultations available
          </p>
        </div>
      </section>

      {/* RELATED — contextual internal links */}
      <RelatedServices links={NAV_LINKS} extra={['/pcos', '/hysterectomy', '/about-us']} />

      <footer className="py-8 px-5 text-center text-xs" style={{ backgroundColor: '#1A2E28', color: '#3D6A5C' }}>
        <p>© 2026 Dr. Anjani Dixit · Kasper Multi-Speciality Clinic · 31, 80 Feet Rd, Indiranagar, Bengaluru 560038</p>
        <a href="/privacy-policy" className="mt-2 inline-block hover:text-white transition-colors">Privacy Policy</a>
        <a href="/" className="mt-2 ml-4 inline-block hover:text-white transition-colors">← Back to main site</a>
      </footer>

      <a onClick={() => trackWhatsApp()} href={waHref('menopause', 'float')}
        target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp"
        className="hidden lg:flex fixed z-50 items-center justify-center rounded-full shadow-xl"
        style={{ bottom: '5.5rem', right: '1.5rem', width: '56px', height: '56px', backgroundColor: '#25D366' }}>
        <IconWhatsApp />
      </a>

      <StickyActionBar waHref={waHref('menopause', 'sticky')} bookHref={CFG.booking} />
    </div>
  )
}
