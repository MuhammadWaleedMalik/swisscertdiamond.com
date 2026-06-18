import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Features – Why Lab Grown Diamonds | Swiss Cert Diamond",
  description: "Discover why lab grown diamonds are the smarter, more ethical, and more affordable choice for fine jewelry.",
};

export default function FeaturesPage() {
  return (
    <div className="min-h-screen">
      <section className="py-20 text-center" style={{ background: "#1a1a1a" }}>
        <h1
          className="text-white text-4xl md:text-5xl"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Why Lab Grown Diamonds?
        </h1>
        <p
          className="text-gray-400 mt-3 text-[14px] tracking-widest uppercase"
          style={{ fontFamily: "'Lato', sans-serif" }}
        >
          Advantages of Certified Lab Diamonds
        </p>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 space-y-16">
          {[
            {
              emoji: "💎",
              title: "100% Real Diamonds",
              body: "Lab grown diamonds are 100% real diamonds. They consist of pure crystallised carbon with an identical cubic lattice structure to mined diamonds. The US FTC confirmed in 2018: \"A diamond is a diamond regardless of its origin.\" All our lab diamonds carry official certificates from IGI, GIA, or GCAL.",
            },
            {
              emoji: "💰",
              title: "Up to 95% Cheaper",
              body: "Lab grown diamonds are up to 95% cheaper than mined diamonds of the same quality. This means you can get a significantly larger, better-quality diamond for your budget. Fancy color diamonds (yellow, blue, pink) are especially affordable in lab grown versions.",
            },
            {
              emoji: "🌿",
              title: "Sustainable & Ethical",
              body: "Our lab grown diamonds have a significantly smaller environmental footprint than mined diamonds. No open-pit mining, no displacement of communities, no blood diamonds. We use recycled gold and platinum (RJC certified), and our packaging is sustainably sourced.",
            },
            {
              emoji: "🇨🇭",
              title: "Swiss Made Fine Jewelry",
              body: "Every piece of jewelry is made in Switzerland by our experienced designers, goldsmiths, and stone setters. Swiss quality means the highest precision, craftsmanship, and attention to detail in every creation.",
            },
            {
              emoji: "🏆",
              title: "Pioneer & Expert Since 2020",
              body: "Swiss Cert Diamond was the first lab grown diamond jewelry brand in Switzerland. Since 2020, we've built deep expertise in sourcing the best lab diamonds directly from the world's leading laboratories, with no intermediaries.",
            },
          ].map((feature) => (
            <div
              key={feature.title}
              className="flex flex-col md:flex-row gap-8 items-start"
            >
              <div className="text-5xl flex-shrink-0">{feature.emoji}</div>
              <div>
                <h2
                  className="text-2xl font-semibold mb-3 text-gray-900"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {feature.title}
                </h2>
                <p
                  className="text-gray-600 text-[14.5px] leading-relaxed"
                  style={{ fontFamily: "'Lato', sans-serif" }}
                >
                  {feature.body}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <Link href="/shop" className="btn-primary inline-block">
            Shop Lab Diamond Jewelry
          </Link>
        </div>
      </section>
    </div>
  );
}
