import React from 'react';
import Link from 'next/link';
import { FiChevronRight } from 'react-icons/fi';

export default function DiamondsPage({ params }: { params: { slug?: string[] } }) {
  // Determine title based on slug
  let title = "Lab Grown Diamonds";
  let description = "Everything you need to know about our ethical, sustainable, and beautiful lab-grown diamonds.";
  
  if (params.slug) {
    const lastSlug = params.slug[params.slug.length - 1];
    title = lastSlug.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
    
    if (lastSlug === 'advantages') title = "Advantages of Lab Diamonds";
    if (lastSlug === 'comparison') title = "Lab vs Mined Diamonds";
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="relative bg-stone-900 h-96 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-transparent z-10" />
        <div className="absolute inset-0 bg-stone-900 z-0 opacity-50" />
        
        <div className="relative z-20 text-center px-4 max-w-4xl mx-auto mt-16">
          <h1 className="text-4xl md:text-6xl text-white mb-6 tracking-wide" style={{ fontFamily: "'Playfair Display', serif" }}>
            {title}
          </h1>
          <p className="text-gray-300 text-lg" style={{ fontFamily: "'Lato', sans-serif" }}>
            {description}
          </p>
        </div>
      </div>

      {/* Breadcrumbs */}
      <div className="bg-stone-50 border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 py-3 text-xs text-stone-500 uppercase tracking-widest flex items-center" style={{ fontFamily: "'Lato', sans-serif" }}>
          <Link href="/" className="hover:text-stone-900">Home</Link>
          <FiChevronRight className="mx-2" />
          <Link href="/diamonds" className="hover:text-stone-900">Diamonds</Link>
          {params.slug && params.slug.map((s, index) => (
            <React.Fragment key={s}>
              <FiChevronRight className="mx-2" />
              <span className={index === params.slug!.length - 1 ? "text-stone-900 font-bold" : ""}>
                {s.replace(/-/g, ' ')}
              </span>
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Content Area */}
      <div className="max-w-4xl mx-auto px-4 py-20">
        <article className="prose prose-stone lg:prose-lg max-w-none" style={{ fontFamily: "'Lato', sans-serif" }}>
          <p className="lead text-xl text-stone-600 mb-8 leading-relaxed">
            Welcome to the ultimate resource on {title.toLowerCase()}. At Swiss Cert Diamond, we believe in complete transparency and empowering our clients with knowledge.
          </p>
          
          <h2 style={{ fontFamily: "'Playfair Display', serif" }} className="text-3xl mt-12 mb-6">The Future of Fine Jewelry</h2>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
          </p>
          
          <div className="bg-stone-100 p-8 my-10 rounded-xl border-l-4 border-green-700">
            <h3 style={{ fontFamily: "'Playfair Display', serif" }} className="text-2xl mb-4 text-stone-900">Why Choose Lab Grown?</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-3"><span className="text-green-700">✓</span> 100% Identical to mined diamonds (Chemically & Optically)</li>
              <li className="flex items-center gap-3"><span className="text-green-700">✓</span> Up to 80% more affordable</li>
              <li className="flex items-center gap-3"><span className="text-green-700">✓</span> Ethically sourced with zero conflict</li>
              <li className="flex items-center gap-3"><span className="text-green-700">✓</span> Environmentally sustainable</li>
            </ul>
          </div>

          <p>
            Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
          </p>
        </article>
      </div>
    </div>
  );
}
