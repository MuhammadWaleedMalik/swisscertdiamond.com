import React from 'react';

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-4xl mx-auto px-4 py-20">
        <h1 className="text-4xl mb-10 text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>
          Terms & Conditions
        </h1>
        <article className="prose prose-gray max-w-none text-sm text-gray-600" style={{ fontFamily: "'Lato', sans-serif" }}>
          <p>Last updated: {new Date().toLocaleDateString()}</p>
          
          <h2 className="text-2xl mt-8 mb-4 text-gray-900 font-bold">1. Introduction</h2>
          <p>Welcome to Swiss Cert Diamond. By accessing our website and purchasing our products, you agree to be bound by these terms and conditions...</p>
          
          <h2 className="text-2xl mt-8 mb-4 text-gray-900 font-bold">2. Products & Pricing</h2>
          <p>All prices are subject to change. Lab-grown diamonds are priced based on real-time market evaluations...</p>
          
          <h2 className="text-2xl mt-8 mb-4 text-gray-900 font-bold">3. Shipping & Returns</h2>
          <p>We offer secure, insured worldwide shipping. Please review our return policy for bespoke items...</p>
          
          <div className="mt-12 p-6 bg-gray-50 rounded-lg">
            <p>If you have any questions regarding these terms, please contact us at <a href="mailto:contact@swisscertdiamond.invalid" className="text-green-700 underline">contact@swisscertdiamond.invalid</a>.</p>
          </div>
        </article>
      </div>
    </div>
  );
}
