import React from 'react';
import Link from 'next/link';
import { FiChevronRight, FiBookOpen } from 'react-icons/fi';

export default function TipsPage({ params }: { params: { slug?: string[] } }) {
  // Determine title based on slug
  let title = "Jewelry & Diamond Tips";
  let description = "Expert advice, styling tips, and comprehensive guides for your fine jewelry.";
  
  if (params.slug) {
    const lastSlug = params.slug[params.slug.length - 1];
    title = lastSlug.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
    
    if (lastSlug === 'diamond-guide') title = "Comprehensive Diamond Guide";
    if (lastSlug === 'jewelry-guide') title = "Fine Jewelry Guide";
  }

  return (
    <div className="min-h-screen bg-stone-50">
      {/* Hero Section */}
      <div className="bg-stone-900 py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="inline-flex items-center justify-center p-3 bg-stone-800 rounded-full mb-6">
            <FiBookOpen className="text-stone-300 w-6 h-6" />
          </div>
          <h1 className="text-4xl md:text-5xl text-white mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
            {title}
          </h1>
          <p className="text-stone-400 text-lg max-w-2xl mx-auto" style={{ fontFamily: "'Lato', sans-serif" }}>
            {description}
          </p>
        </div>
      </div>

      {/* Breadcrumbs */}
      <div className="max-w-7xl mx-auto px-4 py-4 text-xs text-stone-500 uppercase tracking-widest flex items-center" style={{ fontFamily: "'Lato', sans-serif" }}>
        <Link href="/" className="hover:text-stone-900">Home</Link>
        <FiChevronRight className="mx-2" />
        <Link href="/tips" className="hover:text-stone-900">Tips</Link>
        {params.slug && params.slug.map((s, index) => (
          <React.Fragment key={s}>
            <FiChevronRight className="mx-2" />
            <span className={index === params.slug!.length - 1 ? "text-stone-900 font-bold" : ""}>
              {s.replace(/-/g, ' ')}
            </span>
          </React.Fragment>
        ))}
      </div>

      {/* Content Grid */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white p-8 rounded-xl shadow-sm border border-stone-100 sticky top-24">
              <h3 className="text-lg font-bold text-stone-900 mb-6 uppercase tracking-wider" style={{ fontFamily: "'Lato', sans-serif" }}>
                Related Guides
              </h3>
              <ul className="space-y-4 text-stone-600" style={{ fontFamily: "'Lato', sans-serif" }}>
                <li><Link href="/tips/trends" className="hover:text-green-700 transition-colors">Latest Trends</Link></li>
                <li><Link href="/tips/proposal" className="hover:text-green-700 transition-colors">Proposal Guide</Link></li>
                <li><Link href="/tips/metals" className="hover:text-green-700 transition-colors">Metals Guide (Gold & Platinum)</Link></li>
                <li><Link href="/tips/diamond-guide/cleaning" className="hover:text-green-700 transition-colors">Cleaning & Care</Link></li>
                <li><Link href="/tips/diamond-guide/shapes" className="hover:text-green-700 transition-colors">Diamond Shapes</Link></li>
              </ul>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-2">
            <article className="prose prose-stone lg:prose-lg max-w-none bg-white p-8 md:p-12 rounded-xl shadow-sm border border-stone-100" style={{ fontFamily: "'Lato', sans-serif" }}>
              <h2 style={{ fontFamily: "'Playfair Display', serif" }} className="text-3xl mb-6 text-stone-900">Expert Insights on {title}</h2>
              <p>
                Our comprehensive guide helps you understand the intricate details of {title.toLowerCase()}. Whether you are preparing for a proposal, expanding your collection, or maintaining your existing jewelry, we have the expert advice you need.
              </p>
              
              <h3 style={{ fontFamily: "'Playfair Display', serif" }} className="text-2xl mt-10 mb-4 text-stone-900">Key Considerations</h3>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
              </p>

              <div className="my-8 aspect-video bg-stone-100 rounded-lg flex items-center justify-center">
                <span className="text-stone-400 font-medium">Illustration / Video Placeholder</span>
              </div>

              <p>
                Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
              </p>
            </article>
          </div>

        </div>
      </div>
    </div>
  );
}
