import React from 'react';
import Link from 'next/link';

export default function CartPage() {
  return (
    <div className="min-h-screen bg-stone-50 py-16">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-3xl text-gray-900 mb-8" style={{ fontFamily: "'Playfair Display', serif" }}>
          Shopping Cart
        </h1>
        
        <div className="bg-white p-16 rounded-xl shadow-sm border border-stone-100 text-center">
          <div className="text-6xl mb-6">🛒</div>
          <h2 className="text-xl font-bold text-gray-900 mb-4" style={{ fontFamily: "'Lato', sans-serif" }}>Your cart is currently empty</h2>
          <p className="text-gray-500 mb-8 max-w-md mx-auto">
            Discover our collection of exquisite lab-grown diamond jewelry and find the perfect piece for you or a loved one.
          </p>
          <Link href="/shop" className="inline-block bg-green-800 text-white px-8 py-3 text-sm font-bold uppercase tracking-widest hover:bg-green-900 transition-colors shadow-md hover:shadow-lg rounded-sm">
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
