import React from 'react';
import Link from 'next/link';

export default function B2BPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="relative bg-gray-900 py-24 flex items-center justify-center">
        <div className="relative z-20 text-center px-4 max-w-4xl">
          <span className="text-green-500 font-bold uppercase tracking-widest text-sm mb-4 block" style={{ fontFamily: "'Lato', sans-serif" }}>Wholesale & Partnerships</span>
          <h1 className="text-4xl md:text-5xl text-white mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
            B2B Services
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto" style={{ fontFamily: "'Lato', sans-serif" }}>
            Partner with Swiss Cert Diamond to access premium lab-grown diamonds at wholesale prices for your business.
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          <div>
            <h2 className="text-3xl text-gray-900 mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>Why Partner With Us?</h2>
            <ul className="space-y-4 text-gray-600" style={{ fontFamily: "'Lato', sans-serif" }}>
              <li className="flex gap-4"><span className="text-green-700 font-bold">✓</span> Exclusive B2B pricing on loose stones and jewelry.</li>
              <li className="flex gap-4"><span className="text-green-700 font-bold">✓</span> Certified IGI & GIA lab diamonds with traceable origins.</li>
              <li className="flex gap-4"><span className="text-green-700 font-bold">✓</span> Reliable Swiss-standard quality control.</li>
              <li className="flex gap-4"><span className="text-green-700 font-bold">✓</span> White-label manufacturing options available.</li>
            </ul>
            
            <div className="mt-10">
              <Link href="/contact" className="inline-block bg-gray-900 text-white px-8 py-4 text-sm font-bold uppercase tracking-widest hover:bg-green-800 transition-colors">
                Apply for a B2B Account
              </Link>
            </div>
          </div>
          <div className="bg-gray-50 p-10 rounded-lg flex items-center justify-center text-gray-400 border border-gray-100">
            [ Placeholder Image: Professional Diamond Inspection ]
          </div>
        </div>
      </div>
    </div>
  );
}
