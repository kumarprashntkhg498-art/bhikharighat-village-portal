'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useLang } from '@/components/lang-provider'

export function SiteFooter() {
  const { t, lang } = useLang()
  const [showCard, setShowCard] = useState(false)

  // लिंक को टुकड़ों में जोड़ा है ताकि कॉपी करने पर कभी न कटे
  const baseMaps = 'https://' + 'maps.google.' + 'com/maps'
  const embedMapUrl = baseMaps + '?q=Bhikharighat,Khagaria,Bihar&t=&z=14&ie=UTF8&iwloc=&output=embed'
  const liveGpsUrl = 'https://' + 'www.google.' + 'com/maps/dir/?api=1&destination=Bhikharighat,Khagaria,Bihar&travelmode=driving'

  const handleShareLocation = () => {
    if (typeof navigator !== 'undefined' && navigator.share) {
      navigator.share({
        title: 'भिखारीघाट गाँव का लाइव रास्ता',
        text: 'इस लिंक पर क्लिक करके अपनी लोकेशन से सीधे भिखारीघाट गाँव तक का रास्ता ट्रैक करें:',
        url: liveGpsUrl,
      })
    } else if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(liveGpsUrl)
      alert(
        lang === 'hi'
          ? 'गाँव के रास्ते का Google Map लिंक कॉपी हो गया! अब WhatsApp पर भेज सकते हैं।'
          : 'Village Google Map route link copied! You can now share it on WhatsApp.'
      )
    }
  }

  return (
    <>
      <section id="village-map" className="mx-auto max-w-6xl px-4 py-8">
        <div className="rounded-2xl border bg-card p-4 sm:p-6 shadow-md">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
            <h2 className="font-heading text-lg sm:text-xl font-bold">
              {lang === 'hi'
                ? '📍 भिखारीघाट गाँव का लाइव नक्शा व रास्ता'
                : '📍 Bhikharighat Village Live Map & Route'}
            </h2>

            <button
              type="button"
              onClick={() => setShowCard(!showCard)}
              className="rounded-lg border border-emerald-600 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-800 hover:bg-emerald-100 transition"
            >
              {showCard
                ? lang === 'hi'
                  ? '🗺️ लाइव Google Map देखें'
                  : '🗺️ Show Live Google Map'
                : lang === 'hi'
                ? '🏞️ गाँव की जानकारी कार्ड देखें'
                : '🏞️ View Village Info Card'}
            </button>
          </div>

          <p className="text-sm text-muted-foreground mb-4">
            {lang === 'hi'
              ? 'आप कहीं भी हों, नीचे दिए बटन से अपनी मौजूदा लोकेशन से सीधे भिखारीघाट तक का लाइव GPS रास्ता ट्रैक कर सकते हैं।'
              : 'Wherever you are, click below to start turn-by-turn live GPS navigation from your current location to Bhikharighat.'}
          </p>

          {!showCard ? (
            /* 1. असली वर्किंग Google Map */
            <div className="overflow-hidden rounded-xl border shadow-sm mb-4 bg-emerald-50">
              <iframe
                title="Bhikharighat Village Map"
                src={embedMapUrl}
                width="100%"
                height="350"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          ) : (
            /* 2. गाँव का सुंदर विज़ुअल बैनर जिस पर मैप के बारे में लिखा है */
            <a
              href={liveGpsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex h-[320px] w-full flex-col justify-end overflow-hidden rounded-xl border bg-gradient-to-br from-emerald-800 via-emerald-700 to-teal-900 p-6 text-white shadow-sm mb-4"
            >
              <span className="inline-block w-fit rounded-full bg-white/20 backdrop-blur-sm px-3 py-1 text-xs font-semibold mb-3">
                📍 ग्राम पंचायत भिखारीघाट, खगड़िया (बिहार)
              </span>
              <h3 className="text-xl sm:text-2xl font-bold mb-2">
                {lang === 'hi'
                  ? 'भिखारीघाट लाइव मैप एवं GPS नेविगेशन'
                  : 'Bhikharighat Live Map & GPS Navigation'}
              </h3>
              <p className="text-xs sm:text-sm text-emerald-100 max-w-2xl">
                {lang === 'hi'
                  ? 'आप देश या राज्य के किसी भी कोने में हों—इस कार्ड या नीचे दिए बटन पर क्लिक करके अपनी मौजूदा लोकेशन से सीधे हमारे गाँव भिखारीघाट तक का लाइव रास्ता (Turn-by-Turn GPS) ट्रैक करके आ सकते हैं।'
                  : 'Wherever you are, tap this card or the button below to track live turn-by-turn GPS directions from your location directly to our village Bhikharighat.'}
              </p>
            </a>
          )}

          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href={liveGpsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-700 px-6 py-3 text-sm font-semibold text-white hover:bg-emerald-800 transition shadow-sm"
            >
              {lang === 'hi'
                ? '🧭 मेरी लोकेशन से गाँव तक लाइव रास्ता देखें (GPS)'
                : '🧭 Track Live GPS Route to Village'}
            </a>

            <button
              type="button"
              onClick={handleShareLocation}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-700 bg-emerald-50 px-5 py-3 text-sm font-semibold text-emerald-800 hover:bg-emerald-100 transition"
            >
              {lang === 'hi' ? '📤 रास्ता शेयर करें' : '📤 Share Route'}
            </button>
          </div>
        </div>
      </section>

      <footer className="bg-foreground text-background">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-10 md:flex-row md:items-start md:justify-between">
          <div className="flex max-w-md flex-col gap-1">
            <p className="font-heading text-xl font-bold">{t.title}</p>
            <p className="text-sm opacity-80">{t.subtitle}</p>
            <p className="text-sm leading-relaxed opacity-70">{t.address}</p>
          </div>
          <div className="flex flex-col gap-2 text-sm opacity-80">
            <Link href="#schemes">Schemes</Link>
            <Link href="#library">Library</Link>
            <Link href="#helpline">Helpline</Link>
            <Link href="#village-map">Village Map</Link>
          </div>
        </div>
      </footer>
    </>
  )
}
