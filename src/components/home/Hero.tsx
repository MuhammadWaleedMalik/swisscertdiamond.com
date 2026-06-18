import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";

const heroButtons = [
  { label: "Engagement Rings", href: "/shop/rings/engagement" },
  { label: "Eternity Rings", href: "/shop/rings/eternity" },
  { label: "Wedding Bands", href: "/shop/rings/wedding" },
  { label: "Diamond Jewelry", href: "/shop" },
  { label: "Why Lab Diamonds", href: "/diamonds/advantages" },
];

export default function Hero() {
  return (
    <section className="hero-section min-h-[90vh] flex items-center relative">
      {/* Background decorative diamond shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute top-10 right-20 w-64 h-64 opacity-5 shimmer"
          style={{
            background:
              "conic-gradient(from 0deg, #a6dd90, #fff, #a6dd90, #c8a96e, #a6dd90)",
            clipPath:
              "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)",
          }}
        />
        <div
          className="absolute bottom-20 left-10 w-40 h-40 opacity-5 shimmer"
          style={{
            animationDelay: "1.5s",
            background:
              "conic-gradient(from 90deg, #c8a96e, #fff, #c8a96e)",
            clipPath:
              "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)",
          }}
        />
        <div
          className="absolute top-1/2 left-1/4 w-24 h-24 opacity-5 shimmer"
          style={{
            animationDelay: "0.8s",
            background:
              "conic-gradient(from 45deg, #a6dd90, #fff)",
            clipPath:
              "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)",
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 py-20 z-10 relative w-full">
        <div className="max-w-3xl">
          {/* Tag */}
          <div
            className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 border border-green-500 rounded-none"
            style={{ borderColor: "#a6dd90" }}
          >
            <span
              className="text-[11px] tracking-[0.25em] uppercase font-bold"
              style={{
                fontFamily: "'Lato', sans-serif",
                color: "#a6dd90",
              }}
            >
              Sustainable &amp; Ethical
            </span>
          </div>

          {/* Headline */}
          <h1
            className="text-white mb-3 leading-tight"
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(2.4rem, 5vw, 4rem)",
              fontWeight: 700,
            }}
          >
            Shine Greener,{" "}
            <span style={{ color: "#a6dd90" }}>Brighter</span> &amp; Bigger
          </h1>
          <p
            className="text-gray-300 text-lg md:text-xl mb-2 italic"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            More for Less!
          </p>

          {/* Sub-headline */}
          <h2
            className="text-gray-200 text-2xl md:text-3xl mb-6 font-light"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Swiss Cert Diamond – Experts in Lab Grown Diamonds
          </h2>

          {/* USP List */}
          <ul
            className="text-gray-300 text-[13.5px] mb-8 space-y-2"
            style={{ fontFamily: "'Lato', sans-serif" }}
          >
            {[
              "🏆 Pioneer & Expert in Lab Grown Diamonds",
              "💎 100% REAL Diamonds – Official IGI, GIA Certificates",
              "💰 Up to 95% cheaper than mined diamonds",
              "🇨🇭 Showroom Zürich, Switzerland – By Appointment",
              "📞 Consultation via Phone or WhatsApp",
              "💍 #1 for Engagement Rings & Wedding Jewelry",
              "🤝 Lifetime Service Guarantee",
            ].map((point) => (
              <li key={point} className="flex items-start gap-2">
                <span>{point}</span>
              </li>
            ))}
          </ul>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-3">
            {heroButtons.map((btn, i) => (
              <Link
                key={btn.label}
                href={btn.href}
                className={i === 0 ? "btn-primary" : "btn-outline-white"}
              >
                {btn.label}
              </Link>
            ))}
          </div>

          {/* Certifications */}
          <div className="mt-10 flex items-center gap-4">
            <div
              className="text-[11px] uppercase tracking-widest text-gray-500"
              style={{ fontFamily: "'Lato', sans-serif" }}
            >
              Certified By
            </div>
            <div className="flex items-center gap-5">
              <div className="text-white font-bold text-sm tracking-widest border border-gray-600 px-3 py-1">
                IGI
              </div>
              <div className="text-white font-bold text-sm tracking-widest border border-gray-600 px-3 py-1">
                GIA
              </div>
              <div className="text-white font-bold text-sm tracking-widest border border-gray-600 px-3 py-1">
                GCAL
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent" />
    </section>
  );
}
