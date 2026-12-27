'use client';

import { useState, useEffect } from 'react';

const slides = [
  '/slide1.png.png',
  '/slide 2.png.png',
  '/slide 3.png.png',
  '/slide 4.png.png',
  '/slide 5.png.png',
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
    <section className="relative w-full py-12 px-4 overflow-hidden">
      <div className="absolute inset-0 -z-10">
        {slides.map((src, index) => (
          <div
            key={src}
            className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ${
              index === current ? 'opacity-100' : 'opacity-0'
            }`}
            style={{ backgroundImage: `url("${src}")` }}
          />
        ))}
        <div className="absolute inset-0 bg-black/50" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto text-center text-white py-10">
        <h2 className="text-3xl md:text-4xl font-bold mb-3">
          Meri Panchayat - Bhikharighat
        </h2>
        <p className="text-base md:text-lg text-gray-200 max-w-2xl mx-auto">
          Hamari Gram Panchayat ki jhalak, vikas karya aur mahatvapurna jankariyan.
        </p>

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
