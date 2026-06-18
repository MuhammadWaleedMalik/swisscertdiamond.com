import React from 'react';
import Link from 'next/link';

export default function AboutSubPage({ params }: { params: { slug: string[] } }) {
  // Determine title based on slug
  let title = "About Us";
  let description = "Discover the philosophy, atelier, and focus of Swiss Cert Diamond.";
  
  if (params.slug) {
    const lastSlug = params.slug[params.slug.length - 1];
    title = lastSlug.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
    
    if (lastSlug === 'philosophy') title = "Our Company & Philosophy";
    if (lastSlug === 'atelier') title = "Our Atelier in Switzerland";
    if (lastSlug === 'focus') title = "Our Focus & Mission";
    if (lastSlug === 'inspirations') title = "Inspirations & Social Media";
    if (lastSlug === 'videos') title = "Video Gallery";
    if (lastSlug === 'gallery') title = "Photo Gallery";
    if (lastSlug === 'news') title = "News & Press";
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="relative bg-stone-100 h-[400px] flex items-center justify-center overflow-hidden">
        {/* Placeholder image */}
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1599643478524-fb66f70d00de?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-30 mix-blend-luminosity" />
        <div className="absolute inset-0 bg-gradient-to-t from-white to-transparent" />
        
        <div className="relative z-20 text-center px-4 max-w-3xl mx-auto mt-20">
          <span className="text-green-700 font-bold uppercase tracking-widest text-sm mb-4 block" style={{ fontFamily: "'Lato', sans-serif" }}>About Swiss Cert Diamond</span>
          <h1 className="text-4xl md:text-5xl text-gray-900 mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
            {title}
          </h1>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 py-16">
        <article className="prose prose-lg max-w-none prose-headings:font-serif prose-headings:font-normal prose-a:text-green-700" style={{ fontFamily: "'Lato', sans-serif" }}>
          <p className="lead text-2xl text-gray-600 mb-10 text-center font-serif italic">
            {description}
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center my-16">
            <div>
              <h2 className="text-3xl text-gray-900 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Crafting Perfection</h2>
              <p className="text-gray-600">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam in dui mauris. Vivamus hendrerit arcu sed erat molestie vehicula. Sed auctor neque eu tellus rhoncus ut eleifend nibh porttitor. 
              </p>
              <p className="text-gray-600 mt-4">
                Ut in nulla enim. Phasellus molestie magna non est bibendum non venenatis nisl tempor. Suspendisse dictum feugiat nisl ut dapibus.
              </p>
            </div>
            <div className="aspect-[4/5] bg-gray-100 rounded-lg shadow-md overflow-hidden relative">
               <div className="absolute inset-0 flex items-center justify-center text-gray-400">Image Placeholder</div>
            </div>
          </div>

          <p className="text-gray-600">
            Mauris ipsum. Nulla metus metus, ullamcorper vel, tincidunt sed, euismod in, nibh. Quisque volutpat condimentum velit. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. 
          </p>

          <div className="mt-16 text-center border-t border-gray-100 pt-10">
            <Link href="/contact" className="inline-block border border-gray-900 text-gray-900 px-8 py-3 uppercase tracking-widest text-sm font-bold hover:bg-gray-900 hover:text-white transition-colors">
              Contact Our Team
            </Link>
          </div>
        </article>
      </div>
    </div>
  );
}
