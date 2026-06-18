import React from 'react';
import Link from 'next/link';
import { FiArrowRight } from 'react-icons/fi';

export default function ShopCategoryPage({ params }: { params: { slug?: string[] } }) {
  // Determine title based on slug
  let title = "Our Collection";
  let description = "Discover our exquisite range of lab-grown diamond jewelry, crafted with precision and sustainability.";
  
  if (params.slug) {
    const lastSlug = params.slug[params.slug.length - 1];
    // Capitalize and format slug
    title = lastSlug.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
    
    // Add specific text based on category
    if (params.slug.includes('rings')) {
      title += " Rings";
      description = "Explore our stunning collection of lab-grown diamond rings, perfect for every occasion.";
    }
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="relative bg-gray-900 h-80 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-black/40 z-10" />
        {/* Placeholder for premium background image */}
        <div className="absolute inset-0 bg-gradient-to-r from-gray-800 to-green-900" />
        
        <div className="relative z-20 text-center px-4">
          <h1 className="text-4xl md:text-5xl text-white mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
            {title}
          </h1>
          <p className="text-gray-200 max-w-2xl mx-auto text-sm md:text-base" style={{ fontFamily: "'Lato', sans-serif" }}>
            {description}
          </p>
        </div>
      </div>

      {/* Breadcrumbs */}
      <div className="max-w-7xl mx-auto px-4 py-4 text-xs text-gray-500 uppercase tracking-widest" style={{ fontFamily: "'Lato', sans-serif" }}>
        <Link href="/" className="hover:text-green-700">Home</Link>
        <span className="mx-2">/</span>
        <Link href="/shop" className="hover:text-green-700">Shop</Link>
        {params.slug && params.slug.map((s, index) => (
          <React.Fragment key={s}>
            <span className="mx-2">/</span>
            <span className={index === params.slug!.length - 1 ? "text-gray-900 font-bold" : ""}>
              {s.replace(/-/g, ' ')}
            </span>
          </React.Fragment>
        ))}
      </div>

      {/* Content Area (Placeholder for Grid) */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="flex justify-between items-center mb-8">
          <p className="text-gray-500 text-sm" style={{ fontFamily: "'Lato', sans-serif" }}>Showing results for {title}</p>
          <div className="flex gap-4">
             <button className="text-sm font-bold uppercase tracking-wider text-gray-900 border-b border-black pb-1 hover:text-green-700 hover:border-green-700 transition-all">Filter</button>
             <button className="text-sm font-bold uppercase tracking-wider text-gray-900 border-b border-black pb-1 hover:text-green-700 hover:border-green-700 transition-all">Sort</button>
          </div>
        </div>

        {/* Dummy Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
            <div key={item} className="group cursor-pointer">
              <div className="aspect-square bg-gray-50 rounded-lg overflow-hidden relative mb-4 flex items-center justify-center">
                {/* Image Placeholder */}
                <span className="text-gray-300 text-6xl">💎</span>
                <div className="absolute inset-0 bg-black/5 group-hover:bg-black/10 transition-colors" />
              </div>
              <div className="text-center">
                <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-1" style={{ fontFamily: "'Lato', sans-serif" }}>
                  Product Name {item}
                </h3>
                <p className="text-gray-500 text-sm" style={{ fontFamily: "'Playfair Display', serif" }}>
                  CHF {(1500 + item * 200).toLocaleString()}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Load More */}
        <div className="mt-16 text-center">
          <button className="inline-flex items-center gap-2 px-8 py-3 bg-gray-900 text-white text-sm uppercase tracking-widest font-bold hover:bg-green-800 transition-colors">
            Load More <FiArrowRight />
          </button>
        </div>
      </div>
    </div>
  );
}
