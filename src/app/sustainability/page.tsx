import React from 'react';

export default function SustainabilityPage() {
  return (
    <div className="min-h-screen bg-stone-50">
      <div className="relative bg-green-900 py-32 text-center text-white">
        <h1 className="text-4xl md:text-6xl mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
          Sustainability & ESG
        </h1>
        <p className="text-green-100 text-lg max-w-2xl mx-auto" style={{ fontFamily: "'Lato', sans-serif" }}>
          Our commitment to ethical practices, environmental preservation, and social responsibility.
        </p>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-20">
        <article className="prose prose-stone lg:prose-lg max-w-none" style={{ fontFamily: "'Lato', sans-serif" }}>
          <h2 style={{ fontFamily: "'Playfair Display', serif" }} className="text-3xl text-stone-900 mb-6">Redefining Luxury Safely</h2>
          <p>
            At Swiss Cert Diamond, sustainability is not an afterthought—it is the foundation of our business. By choosing lab-grown diamonds, you are actively participating in reducing the environmental impact associated with traditional diamond mining.
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 my-12 text-center">
            <div className="p-6 bg-white rounded-xl shadow-sm border border-stone-100">
              <div className="text-4xl mb-4">🌱</div>
              <h3 className="text-xl font-bold mb-2">Zero Mining</h3>
              <p className="text-sm text-stone-500">No earth displacement or habitat destruction.</p>
            </div>
            <div className="p-6 bg-white rounded-xl shadow-sm border border-stone-100">
              <div className="text-4xl mb-4">💧</div>
              <h3 className="text-xl font-bold mb-2">Water Conservation</h3>
              <p className="text-sm text-stone-500">Uses significantly less water than mined stones.</p>
            </div>
            <div className="p-6 bg-white rounded-xl shadow-sm border border-stone-100">
              <div className="text-4xl mb-4">🤝</div>
              <h3 className="text-xl font-bold mb-2">Ethical Labor</h3>
              <p className="text-sm text-stone-500">Guaranteed conflict-free and human rights compliant.</p>
            </div>
          </div>

          <h2 style={{ fontFamily: "'Playfair Display', serif" }} className="text-3xl text-stone-900 mt-12 mb-6">Our ESG Commitments</h2>
          <p>
            We adhere strictly to Environmental, Social, and Governance (ESG) criteria...
          </p>
        </article>
      </div>
    </div>
  );
}
