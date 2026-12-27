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
    <section className="w-full py-10 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-6">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">
            Meri Panchayat - Bhikharighat
          </h2>
          <p className="text-base md:text-lg text-slate-600">
            Hamari Gram Panchayat ki jhalak, vikas karya aur mahatvapurna jankariyan.
          </p>
        </div>

        {/* White Background Slider (Koi black background nahi, photo poori dikhegi) */}
        <div className="relative w-full h-[320px] sm:h-[450px] md:h-[580px] rounded-2xl overflow-hidden bg-white">
          {slides.map((src, index) => (
            <img
              key={src}
              src={src}
              alt={`Bhikharighat Slide ${index + 1}`}
              className={`absolute inset-0 w-full h-full object-contain transition-opacity duration-1000 ${
                index === current ? 'opacity-100' : 'opacity-0'
              }`}
            />
          ))}
        </div>

        {/* Slide Dots Indicator */}
        <div className="flex justify-center gap-2.5 mt-5">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrent(idx)}
              aria-label={`Slide ${idx + 1}`}
              className={`h-3 rounded-full transition-all ${
                idx === current ? 'w-10 bg-emerald-600' : 'w-3 bg-slate-300'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
