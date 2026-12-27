'use client';

import { useState, useEffect } from 'react';

const slides = [
  '/slide1.png.png',
  '/slide%202.png.png',
  '/slide%203.png.png',
  '/slide%204.png.png',
  '/slide%205.png.png',
];

export function MeriPanchayatSection() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 3500);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative w-full min-h-[420px] flex items-center justify-center py-16 px-4 overflow-hidden bg-slate-900">
      {/* Background Slideshow */}
      {slides.map((src, index) => (
        <img
          key={src}
          src={src}
          alt={`Bhikharighat Slide ${index + 1}`}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
            index === current ? 'opacity-100' : 'opacity-0'
          }`}
        />
      ))}

      {/* Dark overlay taaki upar ka text saaf padha ja sake */}
      <div className="absolute inset-0 bg-black/50" />

      {/* Section Content */}
      <div className="relative z-10 max-w-5xl mx-auto text-center text-white">
        <h2 className="text-3xl md:text-4xl font-bold mb-3 drop-shadow">
          Meri Panchayat - Bhikharighat
        </h2>
        <p className="text-base md:text-lg text-gray-200 max-w-2xl mx-auto drop-shadow">
          Hamari Gram Panchayat ki jhalak, vikas karya aur mahatvapurna jankariyan.
        </p>

        {/* Slide Dots Indicator */}
        <div className="flex justify-center gap-2 mt-6">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrent(idx)}
              aria-label={`Slide ${idx + 1}`}
              className={`h-2.5 rounded-full transition-all ${
                idx === current ? 'w-8 bg-emerald-400' : 'w-2.5 bg-white/60'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
