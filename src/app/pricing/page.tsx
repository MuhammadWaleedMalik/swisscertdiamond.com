'use client';

import { useRouter } from 'next/navigation';
import { FiCheck, FiArrowRight, FiStar, FiZap, FiAward } from 'react-icons/fi';
import { useAuth } from '@/context/AuthContext';

const plans = [
  {
    id: 'basic',
    name: 'Basic',
    price: 29,
    period: '/month',
    description: 'Perfect for individuals getting started with lab diamonds.',
    icon: FiZap,
    color: 'from-green-500 to-green-600',
    features: [
      'Access to diamond catalog',
      'Basic price comparisons',
      'Monthly newsletter',
      'Email support',
      '1 custom quote per month',
    ],
    popular: false,
  },
  {
    id: 'standard',
    name: 'Standard',
    price: 79,
    period: '/month',
    description: 'Ideal for serious buyers and small businesses.',
    icon: FiStar,
    color: 'from-emerald-500 to-teal-600',
    features: [
      'Everything in Basic',
      'Priority diamond sourcing',
      'Detailed certification reports',
      'Phone & email support',
      '5 custom quotes per month',
      'B2B wholesale pricing',
      'Bespoke design consultation',
    ],
    popular: true,
  },
  {
    id: 'premium',
    name: 'Premium',
    price: 199,
    period: '/month',
    description: 'For professionals and luxury clientele.',
    icon: FiAward,
    color: 'from-yellow-500 to-amber-600',
    features: [
      'Everything in Standard',
      'Unlimited custom quotes',
      'Dedicated account manager',
      'VIP early access to new arrivals',
      'Free worldwide shipping',
      'Exclusive haute joaillerie access',
      'Personal atelier visit in Switzerland',
      'Priority bespoke manufacturing',
    ],
    popular: false,
  },
];

export default function PricingPage() {
  const { user } = useAuth();
  const router = useRouter();

  const handleSelectPlan = (planId: string) => {
    if (!user) {
      router.push('/login');
      return;
    }
    if (user.role === 'admin') return;
    router.push(`/checkout?plan=${planId}`);
  };

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative py-24 text-center overflow-hidden" style={{ background: 'linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 50%, #1a1a1a 100%)' }}>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(123,196,94,0.1)_0%,transparent_70%)]" />
        <div className="relative z-10">
          <h1 className="text-white text-4xl md:text-5xl lg:text-6xl font-extrabold" style={{ fontFamily: "'Playfair Display', serif" }}>
            Choose Your Plan
          </h1>
          <p className="text-gray-400 mt-4 text-sm md:text-base tracking-widest uppercase max-w-xl mx-auto" style={{ fontFamily: "'Lato', sans-serif" }}>
            Unlock exclusive access to certified lab grown diamonds
          </p>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {plans.map((plan) => (
              <div
                key={plan.id}
                className={`relative bg-white rounded-2xl border transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl group ${
                  plan.popular
                    ? 'border-green-400 shadow-xl shadow-green-100 scale-[1.03]'
                    : 'border-gray-200 shadow-lg'
                }`}
              >
                {/* Popular badge */}
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="bg-gradient-to-r from-green-600 to-emerald-600 text-white text-[11px] font-bold uppercase tracking-widest px-5 py-1.5 rounded-full shadow-lg" style={{ fontFamily: "'Lato', sans-serif" }}>
                      Most Popular
                    </span>
                  </div>
                )}

                <div className="p-8">
                  {/* Icon + Title */}
                  <div className={`inline-flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-to-br ${plan.color} shadow-lg mb-5`}>
                    <plan.icon className="text-white" size={24} />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>
                    {plan.name}
                  </h3>
                  <p className="text-sm text-gray-500 mb-6" style={{ fontFamily: "'Lato', sans-serif" }}>
                    {plan.description}
                  </p>

                  {/* Price */}
                  <div className="flex items-end gap-1 mb-8">
                    <span className="text-sm font-bold text-gray-400" style={{ fontFamily: "'Lato', sans-serif" }}>CHF</span>
                    <span className="text-5xl font-extrabold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>
                      {plan.price}
                    </span>
                    <span className="text-sm text-gray-400 mb-1" style={{ fontFamily: "'Lato', sans-serif" }}>
                      {plan.period}
                    </span>
                  </div>

                  {/* Features */}
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-start gap-3 text-sm text-gray-700" style={{ fontFamily: "'Lato', sans-serif" }}>
                        <FiCheck className="text-green-600 flex-shrink-0 mt-0.5" size={16} />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <button
                    onClick={() => handleSelectPlan(plan.id)}
                    className={`w-full flex items-center justify-center gap-2 py-3.5 rounded-xl text-sm font-bold uppercase tracking-wider transition-all shadow-md hover:shadow-lg ${
                      plan.popular
                        ? 'bg-green-700 text-white hover:bg-green-800'
                        : 'bg-gray-900 text-white hover:bg-gray-800'
                    }`}
                    style={{ fontFamily: "'Lato', sans-serif" }}
                  >
                    Select Plan <FiArrowRight size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Trust Section */}
          <div className="text-center mt-16">
            <div className="section-divider" />
            <p className="text-gray-500 text-sm max-w-2xl mx-auto" style={{ fontFamily: "'Lato', sans-serif" }}>
              All plans include access to IGI & GIA certified lab grown diamonds. Prices are in CHF and include Swiss VAT.
              Cancel or switch anytime. For enterprise pricing,{' '}
              <a href="/contact" className="text-green-700 font-semibold hover:underline">contact us</a>.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
