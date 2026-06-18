'use client';

import { useState, useEffect, FormEvent, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { FiCreditCard, FiUser, FiCalendar, FiLock, FiArrowLeft, FiCheck, FiShield } from 'react-icons/fi';
import { useAuth } from '@/context/AuthContext';

const PLAN_DETAILS: Record<string, { name: string; price: number; features: string[] }> = {
  basic: {
    name: 'Basic',
    price: 29,
    features: ['Diamond catalog access', 'Basic price comparisons', 'Monthly newsletter'],
  },
  standard: {
    name: 'Standard',
    price: 79,
    features: ['Priority sourcing', 'Detailed certification', 'Phone & email support'],
  },
  premium: {
    name: 'Premium',
    price: 199,
    features: ['Unlimited quotes', 'Dedicated manager', 'VIP early access'],
  },
};

function CheckoutForm() {
  const searchParams = useSearchParams();
  const planId = searchParams.get('plan') || 'basic';
  const plan = PLAN_DETAILS[planId] || PLAN_DETAILS.basic;
  const { user } = useAuth();
  const router = useRouter();

  const [form, setForm] = useState({ cardName: '', cardNumber: '', expiry: '', cvv: '' });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (!user) {
      router.push('/login');
    }
  }, [user, router]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let { name, value } = e.target;

    // Auto-format card number with spaces
    if (name === 'cardNumber') {
      value = value.replace(/\D/g, '').slice(0, 16);
      value = value.replace(/(.{4})/g, '$1 ').trim();
    }
    // Auto-format expiry MM/YY
    if (name === 'expiry') {
      value = value.replace(/\D/g, '').slice(0, 4);
      if (value.length >= 3) value = value.slice(0, 2) + '/' + value.slice(2);
    }
    // CVV max 4 digits
    if (name === 'cvv') {
      value = value.replace(/\D/g, '').slice(0, 4);
    }

    setForm({ ...form, [name]: value });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          package: planId,
          cardName: form.cardName,
          cardNumber: form.cardNumber.replace(/\s/g, ''),
          expiry: form.expiry,
          cvv: form.cvv,
        }),
      });
      const data = await res.json();
      if (res.ok) {
        setSuccess(true);
      } else {
        alert(data.error || 'Checkout failed');
      }
    } catch {
      alert('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (!user) return null;

  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-green-50/30 py-12 px-4">
        <div className="max-w-md w-full bg-white p-10 rounded-2xl shadow-2xl text-center border border-gray-100">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-6">
            <FiCheck className="text-green-700" size={40} />
          </div>
          <h1 className="text-3xl font-extrabold text-gray-900 mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
            Payment Successful!
          </h1>
          <p className="text-gray-600 mb-2 text-sm" style={{ fontFamily: "'Lato', sans-serif" }}>
            You are now subscribed to the <strong className="text-green-700">{plan.name}</strong> plan.
          </p>
          <p className="text-gray-400 text-xs mb-8" style={{ fontFamily: "'Lato', sans-serif" }}>
            CHF {plan.price}/month • Confirmation sent to {user.email}
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-green-800 text-white px-6 py-3 rounded-xl text-sm font-bold uppercase tracking-wider hover:bg-green-900 transition-all shadow-md"
            style={{ fontFamily: "'Lato', sans-serif" }}
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-green-50/30 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Back link */}
        <Link
          href="/pricing"
          className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-green-700 transition-colors mb-8"
          style={{ fontFamily: "'Lato', sans-serif" }}
        >
          <FiArrowLeft size={16} /> Back to pricing
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Order Summary */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8 sticky top-24">
              <h2 className="text-lg font-bold text-gray-900 mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
                Order Summary
              </h2>
              <div className="bg-gray-50 rounded-xl p-5 mb-6">
                <p className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-1" style={{ fontFamily: "'Lato', sans-serif" }}>
                  Selected Plan
                </p>
                <p className="text-xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>
                  {plan.name}
                </p>
                <ul className="mt-3 space-y-2">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-xs text-gray-600" style={{ fontFamily: "'Lato', sans-serif" }}>
                      <FiCheck className="text-green-600" size={12} />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex items-end justify-between border-t border-gray-200 pt-4">
                <span className="text-sm font-bold text-gray-600" style={{ fontFamily: "'Lato', sans-serif" }}>
                  Total
                </span>
                <div className="text-right">
                  <span className="text-3xl font-extrabold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>
                    CHF {plan.price}
                  </span>
                  <span className="text-xs text-gray-400 ml-1">/month</span>
                </div>
              </div>

              <div className="mt-6 flex items-center gap-2 text-xs text-gray-400" style={{ fontFamily: "'Lato', sans-serif" }}>
                <FiShield size={14} className="text-green-600" />
                <span>Secure payment • SSL encrypted</span>
              </div>
            </div>
          </div>

          {/* Payment Form */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8">
              <h2 className="text-lg font-bold text-gray-900 mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>
                Payment Details
              </h2>
              <p className="text-xs text-gray-400 mb-6" style={{ fontFamily: "'Lato', sans-serif" }}>
                Test mode – no real charges
              </p>

              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Cardholder Name */}
                <div>
                  <label htmlFor="cardName" className="block text-xs font-bold uppercase tracking-wider text-gray-600 mb-1.5" style={{ fontFamily: "'Lato', sans-serif" }}>
                    Cardholder Name
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                      <FiUser className="h-4 w-4 text-gray-400" />
                    </div>
                    <input
                      id="cardName"
                      name="cardName"
                      type="text"
                      required
                      value={form.cardName}
                      onChange={handleChange}
                      className="block w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-600 focus:border-transparent text-sm bg-gray-50/50"
                      placeholder="John Doe"
                    />
                  </div>
                </div>

                {/* Card Number */}
                <div>
                  <label htmlFor="cardNumber" className="block text-xs font-bold uppercase tracking-wider text-gray-600 mb-1.5" style={{ fontFamily: "'Lato', sans-serif" }}>
                    Card Number
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                      <FiCreditCard className="h-4 w-4 text-gray-400" />
                    </div>
                    <input
                      id="cardNumber"
                      name="cardNumber"
                      type="text"
                      required
                      value={form.cardNumber}
                      onChange={handleChange}
                      className="block w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-600 focus:border-transparent text-sm bg-gray-50/50 tracking-widest"
                      placeholder="4242 4242 4242 4242"
                    />
                  </div>
                </div>

                {/* Expiry + CVV */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="expiry" className="block text-xs font-bold uppercase tracking-wider text-gray-600 mb-1.5" style={{ fontFamily: "'Lato', sans-serif" }}>
                      Expiry Date
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                        <FiCalendar className="h-4 w-4 text-gray-400" />
                      </div>
                      <input
                        id="expiry"
                        name="expiry"
                        type="text"
                        required
                        value={form.expiry}
                        onChange={handleChange}
                        className="block w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-600 focus:border-transparent text-sm bg-gray-50/50"
                        placeholder="MM/YY"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="cvv" className="block text-xs font-bold uppercase tracking-wider text-gray-600 mb-1.5" style={{ fontFamily: "'Lato', sans-serif" }}>
                      CVV
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                        <FiLock className="h-4 w-4 text-gray-400" />
                      </div>
                      <input
                        id="cvv"
                        name="cvv"
                        type="text"
                        required
                        value={form.cvv}
                        onChange={handleChange}
                        className="block w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-600 focus:border-transparent text-sm bg-gray-50/50"
                        placeholder="123"
                      />
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full flex justify-center items-center gap-2 py-4 px-4 border border-transparent text-sm font-bold rounded-xl text-white bg-green-800 hover:bg-green-900 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-700 uppercase tracking-wider transition-all shadow-lg hover:shadow-xl disabled:opacity-60 disabled:cursor-not-allowed mt-2"
                  style={{ fontFamily: "'Lato', sans-serif" }}
                >
                  {loading ? (
                    <>
                      <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                      </svg>
                      Processing...
                    </>
                  ) : (
                    <>
                      <FiLock size={15} />
                      Pay CHF {plan.price}
                    </>
                  )}
                </button>

                <p className="text-center text-[11px] text-gray-400 mt-3" style={{ fontFamily: "'Lato', sans-serif" }}>
                  By confirming, you agree to our Terms of Service. This is a test payment — no real charges will occur.
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin h-8 w-8 border-4 border-green-600 border-t-transparent rounded-full" />
      </div>
    }>
      <CheckoutForm />
    </Suspense>
  );
}
