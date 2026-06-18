import Hero from "@/components/home/Hero";
import Link from "next/link";
import {
  FiAward,
  FiDollarSign,
  FiStar,
  FiShield,
  FiGlobe,
} from "react-icons/fi";

/* ── Why Lab Diamonds section data ── */
const whyData = [
  {
    icon: <FiAward size={28} />,
    title: "Beauty & Quality",
    points: [
      "100% real diamonds – pure crystallised carbon",
      "Chemically, physically & optically identical to mined diamonds",
      "Official IGI & GIA certificates",
      "Fancy color diamonds: Yellow, Blue, Pink, Black, Green",
      "SWISS MADE – exquisite craftsmanship",
    ],
  },
  {
    icon: <FiDollarSign size={28} />,
    title: "Cheaper & More Value",
    points: [
      "Up to 95% cheaper than mined diamonds",
      "More diamond for your money: bigger stones, better quality",
      "Affordable fancy color diamonds",
    ],
  },
  {
    icon: <FiGlobe size={28} />,
    title: "Sustainability / ESG",
    points: [
      "Recycled metals – Gold & Platinum (RJC certified)",
      "Eco-friendly lab grown diamonds",
      "No blood diamonds – conflict-free",
      "Better CO₂ footprint",
      "Sustainable packaging – wooden jewelry boxes",
    ],
  },
];

/* ── Featured products data ── */
const featuredProducts = [
  {
    name: "4BUBBLE Earstuds Lab Grown Diamond",
    price: "From CHF 1,600",
    tag: "Earrings",
    slug: "earrings-4bubble",
  },
  {
    name: "EDEN 3TIGER Necklace Pendant",
    price: "From CHF 2,000",
    tag: "Necklaces",
    slug: "necklace-eden-3tiger",
  },
  {
    name: "FAIRY TULIPLOVE Engagement Ring",
    price: "From CHF 2,200",
    tag: "Engagement Rings",
    slug: "ring-fairy-tuliplove",
  },
  {
    name: "1001 NIGHT Pavé Eternity Ring",
    price: "From CHF 1,700",
    tag: "Eternity Rings",
    slug: "ring-1001-night",
  },
];

/* ── Expertise pillars ── */
const expertise = [
  {
    icon: "🎓",
    title: "Experience & Expertise",
    points: [
      "Direct from the lab – no intermediaries",
      "Expert knowledge of the best producers worldwide",
      "Optimal growing methods for every diamond size, color & cut",
    ],
  },
  {
    icon: "🇨🇭",
    title: "SWISS MADE",
    points: [
      "Swiss quality jewelry – highest precision",
      "Made in Switzerland",
      "Designers, goldsmiths & stone setters based in Switzerland",
    ],
  },
  {
    icon: "🤝",
    title: "Advice & Service",
    points: [
      "Diamonds are our passion",
      "Detailed analysis for the perfect diamond & quality checks",
      "Personal consultation – your satisfaction is our goal",
    ],
  },
];

/* ── FAQ data ── */
const faqs = [
  {
    q: "What are Lab Grown Diamonds?",
    a: 'A lab grown diamond is a man-made diamond grown in a controlled laboratory environment using HPHT or CVD technology. They are 100% real diamonds – same chemical composition (crystallised carbon), same physical properties, and optically identical to mined diamonds. Certified by GIA and IGI.',
  },
  {
    q: "How much cheaper are Lab Diamonds vs. Mined Diamonds?",
    a: "Lab grown diamonds are up to 95% cheaper than mined diamonds of the same quality. Fancy color lab diamonds (yellow, blue, pink) offer even greater savings compared to their natural equivalents.",
  },
  {
    q: "Are Lab Diamonds real diamonds?",
    a: "Yes. Lab grown diamonds are 100% real diamonds. The US FTC confirmed in 2018: 'A diamond is a diamond regardless of its origin.' They carry official certificates from IGI, GIA, and GCAL.",
  },
  {
    q: "Can you tell the difference between Lab and Mined Diamonds?",
    a: "No. Even experts using traditional gemological instruments and diamond detectors cannot distinguish them. Even certified gemological institutions use highly specialized, expensive equipment to identify them, and even then it is extremely difficult.",
  },
  {
    q: "What is the difference between CVD and HPHT lab diamonds?",
    a: "CVD (Chemical Vapor Deposition) grows diamonds layer by layer and produces color-stable stones. HPHT (High Pressure High Temperature) simulates natural conditions deep underground and often produces higher clarity and richer fancy colors.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* ── Hero ── */}
      <Hero />

      {/* ── Why Lab Diamonds ── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <div className="section-divider" />
            <h2
              className="text-3xl md:text-4xl text-gray-900"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              WHY Lab Grown Diamonds?
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {whyData.map((item) => (
              <div
                key={item.title}
                className="bg-stone-50 border border-stone-100 p-8"
              >
                <div className="text-green-600 mb-4">{item.icon}</div>
                <h3
                  className="text-xl font-semibold mb-4 text-gray-900"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {item.title}
                </h3>
                <ul
                  className="space-y-2"
                  style={{ fontFamily: "'Lato', sans-serif" }}
                >
                  {item.points.map((p) => (
                    <li
                      key={p}
                      className="flex items-start gap-2 text-[13px] text-gray-600"
                    >
                      <span className="text-green-500 font-bold mt-0.5">✓</span>
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Hero Image Banner ── */}
      <section
        className="py-24 relative"
        style={{
          background:
            "linear-gradient(to right, #1a1a1a 40%, #2d3a2d 100%)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p
            className="text-green-400 text-sm tracking-widest uppercase mb-3"
            style={{ fontFamily: "'Lato', sans-serif" }}
          >
            SWISS MADE Fine Jewelry · Zürich, Switzerland
          </p>
          <h2
            className="text-white text-3xl md:text-5xl mb-6 leading-tight"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Your #1 for Engagement Rings,<br />
            Eternity Rings &amp; Wedding Bands
          </h2>
          <p
            className="text-gray-300 text-lg md:text-xl mb-8 italic"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Shine greener, brighter, and bigger. Get the bigger and better Diamond you always dreamed of…
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/shop/rings/engagement" className="btn-primary">
              Engagement Rings
            </Link>
            <Link href="/shop/rings/eternity" className="btn-outline-white">
              Eternity Rings
            </Link>
            <Link href="/shop" className="btn-outline-white">
              All Jewelry
            </Link>
          </div>
        </div>
      </section>

      {/* ── Pioneer section ── */}
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <div className="section-divider" />
          <h2
            className="text-3xl md:text-4xl mb-4"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Pioneer &amp; Expert in Lab Grown Diamonds (since 2020)
          </h2>
          <p
            className="text-gray-600 leading-relaxed text-[15px] mb-4"
            style={{ fontFamily: "'Lato', sans-serif" }}
          >
            <strong>1st Lab Grown Diamond Jewelry Brand in Switzerland, since 2020.</strong> 100% real diamonds – same material (crystallised carbon), same atomic lattice structure (cubic) as mined diamonds. Sustainable, ESG-compliant, ethical. Up to 95% cheaper than mined diamonds. Recycled gold and platinum.
          </p>
          <Link href="/about" className="btn-outline inline-block mt-4">
            About Swiss Cert Diamond
          </Link>
        </div>
      </section>

      {/* ── Featured Products ── */}
      <section className="py-20 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <div className="section-divider" />
            <h2
              className="text-3xl md:text-4xl text-gray-900"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Featured Pieces
            </h2>
            <p
              className="text-gray-500 mt-3 text-sm"
              style={{ fontFamily: "'Lato', sans-serif" }}
            >
              By Appointment – Showroom Zürich Kreis 1, Switzerland
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <div key={product.slug} className="product-card bg-white">
                {/* Placeholder image area */}
                <div
                  className="w-full aspect-square bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center"
                >
                  <span className="text-5xl">💎</span>
                </div>
                <div className="p-5">
                  <span
                    className="text-[10px] text-green-600 font-bold uppercase tracking-widest"
                    style={{ fontFamily: "'Lato', sans-serif" }}
                  >
                    {product.tag}
                  </span>
                  <h3
                    className="text-[14px] font-semibold mt-1 mb-2 text-gray-900 leading-snug"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    {product.name}
                  </h3>
                  <p
                    className="text-[13px] text-gray-700 font-semibold mb-3"
                    style={{ fontFamily: "'Lato', sans-serif" }}
                  >
                    {product.price}
                  </p>
                  <Link
                    href={`/shop/${product.slug}`}
                    className="btn-primary text-[11px] py-2 px-4 inline-block"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link href="/shop" className="btn-outline inline-block">
              View All Jewelry
            </Link>
          </div>
        </div>
      </section>

      {/* ── Expertise ── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {expertise.map((item) => (
              <div key={item.title} className="text-center px-4">
                <div className="text-5xl mb-4">{item.icon}</div>
                <h3
                  className="text-xl font-semibold mb-4 text-gray-900"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {item.title}
                </h3>
                <ul
                  className="text-[13px] text-gray-600 space-y-2"
                  style={{ fontFamily: "'Lato', sans-serif" }}
                >
                  {item.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="py-20 bg-stone-50">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-12">
            <div className="section-divider" />
            <h2
              className="text-3xl md:text-4xl text-gray-900"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              FAQ – Frequently Asked Questions
            </h2>
          </div>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <details
                key={faq.q}
                className="bg-white border border-gray-100 group"
              >
                <summary
                  className="flex items-center justify-between px-6 py-4 cursor-pointer list-none select-none"
                  style={{ fontFamily: "'Lato', sans-serif" }}
                >
                  <span className="font-semibold text-[14px] text-gray-900 pr-4">
                    {faq.q}
                  </span>
                  <span className="text-green-600 text-xl font-light flex-shrink-0 group-open:rotate-45 transition-transform">
                    +
                  </span>
                </summary>
                <div
                  className="px-6 pb-5 text-[13.5px] text-gray-600 leading-relaxed border-t border-gray-50"
                  style={{ fontFamily: "'Lato', sans-serif" }}
                >
                  <p className="pt-4">{faq.a}</p>
                </div>
              </details>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link href="/faq" className="btn-outline inline-block">
              All FAQs
            </Link>
          </div>
        </div>
      </section>

      {/* ── Inspirations Banner ── */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-10">
            <div className="section-divider" />
            <h2
              className="text-3xl md:text-4xl text-gray-900"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Inspirations
            </h2>
            <p
              className="text-gray-500 mt-3 text-sm max-w-2xl mx-auto"
              style={{ fontFamily: "'Lato', sans-serif" }}
            >
              Lab Grown Diamonds with IGI, GIA certificates. Sustainable, ESG, ethical. Up to 80% cheaper than mined diamonds. Jewelry. Recycled Gold &amp; Platinum. Showroom Zürich, Switzerland.
            </p>
          </div>

          {/* Placeholder Instagram grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[...Array(8)].map((_, i) => (
              <div
                key={i}
                className="aspect-square bg-gradient-to-br from-stone-100 to-stone-200 flex items-center justify-center hover:opacity-80 transition-opacity cursor-pointer"
              >
                <span className="text-4xl">💍</span>
              </div>
            ))}
          </div>

          <div className="text-center mt-8">
            <a
              href="https://instagram.com/swisscertdiamond"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline inline-block"
            >
              Follow on Instagram
            </a>
          </div>
        </div>
      </section>

      {/* ── Certificates ── */}
      <section className="py-16 bg-stone-50">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <div className="section-divider" />
          <h2
            className="text-3xl md:text-4xl mb-4 text-gray-900"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Top Certificates
          </h2>
          <p
            className="text-gray-600 text-[14px] max-w-3xl mx-auto mb-8 leading-relaxed"
            style={{ fontFamily: "'Lato', sans-serif" }}
          >
            Lab grown diamonds are real diamonds grown in a laboratory. They are made of the same material (crystallised carbon). We provide an official certificate with every diamond, issued by top gemological institutions.
          </p>
          <div className="flex justify-center items-center gap-10 flex-wrap">
            {["IGI", "GIA", "GCAL"].map((cert) => (
              <div
                key={cert}
                className="border-2 border-gray-300 px-8 py-4 text-2xl font-bold tracking-widest text-gray-700"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {cert}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Trust Badges ── */}
      <section
        className="py-12"
        style={{ background: "#1a1a1a" }}
      >
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-3 md:grid-cols-6 gap-6 text-center">
            {[
              { icon: <FiShield size={24} />, label: "Certified\nIGI & GIA" },
              { icon: <FiStar size={24} />, label: "Pioneer\n& Expert" },
              { icon: <FiDollarSign size={24} />, label: "Value\nfor Money" },
              { icon: <FiGlobe size={24} />, label: "ESG /\nSustainable" },
              { icon: "🇨🇭", label: "Swiss Made\nJewelry" },
              { icon: <FiAward size={24} />, label: "Top\nQuality" },
            ].map((badge, i) => (
              <div key={i} className="flex flex-col items-center gap-2">
                <div className="text-green-400">
                  {typeof badge.icon === "string" ? (
                    <span className="text-2xl">{badge.icon}</span>
                  ) : (
                    badge.icon
                  )}
                </div>
                <span
                  className="text-gray-400 text-[11px] leading-tight whitespace-pre-line"
                  style={{ fontFamily: "'Lato', sans-serif" }}
                >
                  {badge.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Contact CTA ── */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="section-divider" />
          <h2
            className="text-3xl md:text-4xl mb-4 text-gray-900"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Contact Us
          </h2>
          <p
            className="text-gray-600 mb-6 text-[14px]"
            style={{ fontFamily: "'Lato', sans-serif" }}
          >
            Book your appointment at our Showroom in Zürich Kreis 1, Switzerland.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-xl mx-auto mb-8">
            <div className="text-center">
              <p className="text-sm text-gray-500 mb-1" style={{ fontFamily: "'Lato', sans-serif" }}>Scheitergasse 12</p>
              <p className="text-sm text-gray-700 font-semibold" style={{ fontFamily: "'Lato', sans-serif" }}>8001 Zürich</p>
            </div>
            <div className="text-center">
              <p className="text-sm text-gray-500 mb-1" style={{ fontFamily: "'Lato', sans-serif" }}>Zollikerstrasse 203d</p>
              <p className="text-sm text-gray-700 font-semibold" style={{ fontFamily: "'Lato', sans-serif" }}>8008 Zürich</p>
            </div>
          </div>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/contact" className="btn-primary">
              Book Appointment
            </Link>
            <a
              href="tel:+41763608888"
              className="btn-outline inline-block"
            >
              🇨🇭 +41 76 360 88 88
            </a>
            <a
              href="https://wa.me/+41763608888"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline inline-block"
            >
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
