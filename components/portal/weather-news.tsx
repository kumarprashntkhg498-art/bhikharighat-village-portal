'use client'

import { useState, useEffect } from 'react'
import {
  CloudSun,
  Wind,
  Droplets,
  Newspaper,
  ExternalLink,
  ChevronDown,
  ChevronUp,
  RefreshCw,
} from 'lucide-react'
import { useLang } from '@/components/lang-provider'

interface WeatherData {
  temp: number
  windspeed: number
  humidity: number
  weathercode: number
  maxTemp: number
  minTemp: number
}

interface NewsItem {
  title: string
  link: string
  pubDate: string
  source?: string
}

function getWeatherLabel(code: number, lang: 'hi' | 'en') {
  if (code === 0) return lang === 'hi' ? '☀️ साफ़ आसमान (धूप)' : '☀️ Clear Sky'
  if (code <= 3) return lang === 'hi' ? '⛅ हल्के बादल' : '⛅ Partly Cloudy'
  if (code <= 48) return lang === 'hi' ? '🌫️ कोहरा / धुंध' : '🌫️ Foggy'
  if (code <= 67) return lang === 'hi' ? '🌧️ हल्की से मध्यम बारिश' : '🌧️ Rain'
  if (code <= 77) return lang === 'hi' ? '❄️ ठंड व ओस' : '❄️ Cold / Mist'
  if (code <= 82) return lang === 'hi' ? '🌦️ तेज़ बौछारें' : '🌦️ Rain Showers'
  return lang === 'hi' ? '⛈️ गरज के साथ बारिश' : '⛈️ Thunderstorm'
}

export function WeatherAndNewsSection() {
  const { lang } = useLang()
  const [weather, setWeather] = useState<WeatherData | null>(null)
  const [news, setNews] = useState<NewsItem[]>([])
  const [loadingNews, setLoadingNews] = useState(true)
  const [showAllNews, setShowAllNews] = useState(false)

  // 1. भिखारीघाट, खगड़िया (Lat: 25.63, Lon: 86.38) का ऑटो लाइव मौसम
  useEffect(() => {
    async function fetchWeather() {
      try {
        const weatherUrl =
          'https://' +
          'api.open-meteo.' +
          'com/v1/forecast?latitude=25.63&longitude=86.38&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&daily=temperature_2m_max,temperature_2m_min&timezone=Asia%2FKolkata'
        const res = await fetch(weatherUrl)
        const data = await res.json()
        if (data?.current) {
          setWeather({
            temp: Math.round(data.current.temperature_2m),
            windspeed: Math.round(data.current.wind_speed_10m),
            humidity: Math.round(data.current.relative_humidity_2m),
            weathercode: data.current.weather_code,
            maxTemp: Math.round(data.daily?.temperature_2m_max?.[0] ?? data.current.temperature_2m),
            minTemp: Math.round(data.daily?.temperature_2m_min?.[0] ?? data.current.temperature_2m),
          })
        }
      } catch (e) {
        console.error('Weather fetch error:', e)
      }
    }
    fetchWeather()
  }, [])

  // 2. बिहार व खगड़िया की ताज़ा दैनिक खबरें (Auto Daily News)
  useEffect(() => {
    async function fetchBiharNews() {
      setLoadingNews(true)
      try {
        const rssBase = 'https://' + 'news.google.' + 'com/rss/search'
        const rssUrl =
          lang === 'hi'
            ? `${rssBase}?q=Bihar+Khagaria+news&hl=hi&gl=IN&ceid=IN:hi`
            : `${rssBase}?q=Bihar+Khagaria+news&hl=en-IN&gl=IN&ceid=IN:en`

        const apiUrl =
          'https://' +
          'api.rss2json.' +
          'com/v1/api.json?rss_url=' +
          encodeURIComponent(rssUrl)

        const res = await fetch(apiUrl)
        const data = await res.json()

        if (data?.status === 'ok' && Array.isArray(data.items)) {
          const cleaned: NewsItem[] = data.items.slice(0, 10).map((item: Record<string, string>) => {
            const parts = (item.title || '').split(' - ')
            const sourceName = parts.length > 1 ? parts.pop() : 'Bihar News'
            return {
              title: parts.join(' - '),
              link: item.link,
              pubDate: item.pubDate,
              source: sourceName,
            }
          })
          setNews(cleaned)
        }
      } catch (e) {
        console.error('News fetch error:', e)
      } finally {
        setLoadingNews(false)
      }
    }
    fetchBiharNews()
  }, [lang])

  // मोबाइल पर लंबा न लगे इसलिए शुरू में 4 खबरें दिखेंगी
  const visibleNews = showAllNews ? news : news.slice(0, 4)

  return (
    <section id="bihar-news" className="border-b border-emerald-100 bg-[#F4F7F5] py-8">
      <div className="mx-auto max-w-6xl px-4 space-y-6">
        {/* 1. लाइव मौसम कार्ड */}
        <div className="rounded-2xl bg-gradient-to-r from-emerald-800 via-emerald-700 to-teal-700 p-4 sm:p-6 text-white shadow-md">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold mb-1.5">
                <CloudSun className="size-3.5" />
                <span>
                  {lang === 'hi'
                    ? 'लाइव मौसम अपडेट • भिखारीघाट, खगड़िया'
                    : 'Live Weather • Bhikharighat, Khagaria'}
                </span>
              </div>

              {weather ? (
                <div className="flex items-baseline gap-3">
                  <span className="text-3xl sm:text-4xl font-extrabold">{weather.temp}°C</span>
                  <span className="text-sm sm:text-base font-medium text-emerald-100">
                    {getWeatherLabel(weather.weathercode, lang)}
                  </span>
                </div>
              ) : (
                <p className="text-sm text-emerald-100">
                  {lang === 'hi' ? 'ताज़ा मौसम लोड हो रहा है...' : 'Loading live weather...'}
                </p>
              )}
            </div>

            {weather && (
              <div className="grid grid-cols-3 gap-2 sm:gap-4 rounded-xl bg-black/15 p-3 text-center text-xs">
                <div>
                  <p className="text-emerald-200">{lang === 'hi' ? 'अधिकतम / न्यूनतम' : 'Max / Min'}</p>
                  <p className="font-bold text-sm mt-0.5">
                    {weather.maxTemp}° / {weather.minTemp}°
                  </p>
                </div>
                <div>
                  <p className="text-emerald-200 flex items-center justify-center gap-1">
                    <Droplets className="size-3" /> {lang === 'hi' ? 'नमी' : 'Humidity'}
                  </p>
                  <p className="font-bold text-sm mt-0.5">{weather.humidity}%</p>
                </div>
                <div>
                  <p className="text-emerald-200 flex items-center justify-center gap-1">
                    <Wind className="size-3" /> {lang === 'hi' ? 'हवा' : 'Wind'}
                  </p>
                  <p className="font-bold text-sm mt-0.5">{weather.windspeed} km/h</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* 2. बिहार व खगड़िया की ताज़ा दैनिक खबरें */}
        <div className="rounded-2xl border border-emerald-100 bg-white p-4 sm:p-6 shadow-sm">
          <div className="flex items-center justify-between gap-2 mb-4">
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800 mb-1">
                <Newspaper className="size-3.5" />
                <span>{lang === 'hi' ? 'ऑटोमैटिक दैनिक समाचार' : 'Auto Daily News Feed'}</span>
              </div>
              <h2 className="font-heading text-lg sm:text-2xl font-bold text-slate-900">
                {lang === 'hi'
                  ? '📰 बिहार एवं खगड़िया की आज की ताज़ा खबरें'
                  : '📰 Today’s Top Bihar & Khagaria News'}
              </h2>
            </div>
            <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
              <RefreshCw className="size-3" /> Live
            </span>
          </div>

          {loadingNews ? (
            <div className="py-8 text-center text-xs sm:text-sm text-slate-500">
              {lang === 'hi' ? 'बिहार की ताज़ा खबरें लोड हो रही हैं...' : 'Fetching latest Bihar news...'}
            </div>
          ) : news.length === 0 ? (
            <div className="py-6 text-center text-xs text-slate-500">
              {lang === 'hi'
                ? 'अभी ताज़ा खबरें उपलब्ध नहीं हैं, कृपया थोड़ी देर बाद देखें।'
                : 'News feed temporarily unavailable.'}
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {visibleNews.map((item, idx) => (
                  <a
                    key={idx}
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-[#F8FAF9] p-3.5 hover:border-emerald-400 hover:bg-emerald-50/40 transition"
                  >
                    <h3 className="text-xs sm:text-sm font-bold text-slate-900 group-hover:text-emerald-800 line-clamp-2 leading-snug">
                      {item.title}
                    </h3>
                    <div className="mt-2.5 flex items-center justify-between text-[11px] text-slate-500">
                      <span className="font-semibold text-emerald-700">{item.source}</span>
                      <span className="inline-flex items-center gap-1 text-slate-600 group-hover:text-emerald-800">
                        {lang === 'hi' ? 'पूरी खबर पढ़ें' : 'Read Full'}
                        <ExternalLink className="size-3" />
                      </span>
                    </div>
                  </a>
                ))}
              </div>

              {news.length > 4 && (
                <button
                  type="button"
                  onClick={() => setShowAllNews(!showAllNews)}
                  className="mt-4 w-full flex items-center justify-center gap-1.5 rounded-xl border border-dashed border-emerald-600 bg-emerald-50 py-2.5 text-xs sm:text-sm font-semibold text-emerald-800 hover:bg-emerald-100 transition"
                >
                  {showAllNews ? (
                    <>
                      <ChevronUp className="size-4" />
                      {lang === 'hi' ? 'कम खबरें दिखाएँ (Show Less)' : 'Show Less News'}
                    </>
                  ) : (
                    <>
                      <ChevronDown className="size-4" />
                      {lang === 'hi'
                        ? `और ताज़ा खबरें देखें (+${news.length - 4} More)`
                        : `View More News (+${news.length - 4} More)`}
                    </>
                  )}
                </button>
              )}
            </>
          )}
        </div>
      </div>
    </section>
  )
}
