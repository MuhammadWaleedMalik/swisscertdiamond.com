import React from 'react';
import Link from 'next/link';

export default function BespokePage() {
  return (
    <div className="min-h-screen bg-stone-50">
      <div className="relative bg-stone-900 py-32 flex items-center justify-center">
        <div className="absolute inset-0 bg-black/50 z-10" />
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-40 mix-blend-luminosity" />
        
        <div className="relative z-20 text-center px-4 max-w-3xl">
          <h1 className="text-4xl md:text-6xl text-white mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
            Bespoke Design
          </h1>
          <p className="text-stone-200 text-lg md:text-xl" style={{ fontFamily: "'Lato', sans-serif" }}>
            Bring your dream jewelry to life with our Swiss artisans and master jewelers.
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-24 text-center">
        <h2 className="text-3xl text-stone-900 mb-8" style={{ fontFamily: "'Playfair Display', serif" }}>
          The Bespoke Journey
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mt-16 text-left">
          {[
            { step: '01', title: 'Consultation', desc: 'Meet with our designers to discuss your vision, preferences, and budget.' },
            { step: '02', title: 'Design & CAD', desc: 'We create detailed 3D models and renderings for your approval.' },
            { step: '03', title: 'Creation', desc: 'Our Swiss craftsmen bring the design to life using the finest lab diamonds.' }
          ].map((item) => (
            <div key={item.step} className="bg-white p-8 rounded-xl shadow-sm border border-stone-100 relative overflow-hidden group">
              <div className="absolute -right-4 -top-6 text-9xl text-stone-50 font-bold opacity-50 group-hover:scale-110 transition-transform" style={{ fontFamily: "'Playfair Display', serif" }}>
                {item.step}
              </div>
              <h3 className="text-2xl text-stone-900 mb-4 relative z-10" style={{ fontFamily: "'Playfair Display', serif" }}>{item.title}</h3>
              <p className="text-stone-600 relative z-10" style={{ fontFamily: "'Lato', sans-serif" }}>{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-20">
          <Link href="/book-demo" className="inline-block bg-green-800 text-white px-10 py-4 text-sm font-bold uppercase tracking-widest hover:bg-green-900 transition-colors shadow-lg hover:shadow-xl rounded-sm">
            Book a Consultation
          </Link>
        </div>
      </div>
    </div>
  );
}
