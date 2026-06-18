import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "FAQs – Lab Grown Diamonds | Swiss Cert Diamond",
  description: "Frequently asked questions about lab grown diamonds – quality, price, certificates, sustainability and more.",
};

const faqCategories = [
  {
    category: "Diamond Properties",
    faqs: [
      {
        q: 'What are "Triple Ex" (3 Ex) diamonds?',
        a: '3x Excellent in Cut, Polish & Symmetry = "Triple Ex". This is the industry term for top-tier quality diamonds that receive the best grade (Excellent or Ideal) in all three categories. IGI\'s "Ideal" grade is even better than Excellent.',
      },
      {
        q: "Can a lab diamond lose its sparkle?",
        a: "No. Lab diamonds are made of pure crystallised carbon, identical to natural diamonds. They are extremely hard (10 on the Mohs scale) and retain their sparkle permanently. Dirt and oil can cloud the surface, but simple cleaning with warm soapy water and a soft brush restores full brilliance.",
      },
      {
        q: "How does a lab diamond differ from Moissanite?",
        a: "They are completely different materials. Moissanite has a different light refraction (stronger rainbow effect) and is significantly less valuable. A real lab diamond shows classic white fire and should always come with a GIA or IGI certificate.",
      },
    ],
  },
  {
    category: "Buying Lab Diamonds",
    faqs: [
      {
        q: "How is the price development of lab diamonds?",
        a: "We believe the massive ~70% price difference between mined and lab diamonds cannot be sustained long-term, as both are identical products. As lab diamond demand grows globally, prices may adjust. The risk of mined diamond prices falling is very high.",
      },
      {
        q: "What are the main reasons to buy a lab diamond?",
        a: "Real diamonds (official IGI, GCAL, GIA certificates) – chemically, physically & optically identical to mined diamonds. Up to 95% cheaper. Affordable fancy color diamonds. Sustainable, eco-friendly & ethical (ESG). No blood diamonds. The question isn't why buy a lab diamond – it's why NOT.",
      },
      {
        q: "Why is a reputable supplier important for lab diamonds?",
        a: "The lab diamond market is growing but unfortunately so are counterfeits. Some sellers pass off moissanite or other imitations as real lab diamonds – even with fake certificates. Always buy from a trusted jeweler with verifiable IGI or GIA certificates.",
      },
    ],
  },
  {
    category: "Origin of Diamonds",
    faqs: [
      {
        q: "Can you tell the difference between lab and mined diamonds?",
        a: "No. Even experts using traditional instruments and diamond detectors cannot distinguish them. Specialized gemological institutes have developed extremely expensive and complex equipment to identify growth morphology, and even then it is extremely difficult.",
      },
      {
        q: "What is a Lab Grown Diamond?",
        a: "A lab grown diamond is created in a laboratory using HPHT (High Pressure High Temperature) or CVD (Chemical Vapor Deposition) methods. The growing process imitates natural diamond formation. The result: chemically, physically and optically identical to mined diamonds. Available in all sizes, shapes and colors.",
      },
      {
        q: "What is the difference between CVD and HPHT?",
        a: "CVD grows diamonds layer by layer under controlled conditions – often producing more color-stable stones. HPHT uses high pressure and temperature to simulate natural growth conditions – often producing higher clarity and richer fancy colors.",
      },
    ],
  },
  {
    category: "Quality & Certificates",
    faqs: [
      {
        q: "Are there quality differences between lab diamonds?",
        a: "Yes. Quality varies by manufacturer: growth speed, technology, raw materials and quality control all influence clarity, color and overall quality. Reputable suppliers invest in research, modern technology and careful production processes.",
      },
      {
        q: "Is a GIA or IGI certificate important for lab diamonds?",
        a: "Absolutely. A GIA or IGI certificate confirms that the diamond meets real quality standards. It includes key information about color, clarity, cut and carat weight. Unscrupulous sellers sometimes sell lab diamonds without certificates or with falsified documentation.",
      },
      {
        q: "Does the certificate tell me everything?",
        a: "No. Many important aspects are not listed on the certificate: actual brilliance, growth patterns, treatment methods, subtle color tints (brown, grey, green), surface-reaching inclusions, or milky/hazy appearance ('graining'). A reputable expert can help evaluate true quality.",
      },
    ],
  },
];

export default function FaqPage() {
  return (
    <div className="min-h-screen">
      {/* Header Banner */}
      <section className="py-20 text-center" style={{ background: "#1a1a1a" }}>
        <h1
          className="text-white text-4xl md:text-5xl"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          FAQs – Lab Grown Diamonds
        </h1>
        <p
          className="text-gray-400 mt-3 text-[14px] tracking-widest uppercase"
          style={{ fontFamily: "'Lato', sans-serif" }}
        >
          Most Frequently Asked Questions
        </p>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          {faqCategories.map((cat) => (
            <div key={cat.category} className="mb-12">
              <div className="section-divider mx-0" style={{ margin: "0 0 1.5rem" }} />
              <h2
                className="text-2xl mb-6 text-gray-900"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {cat.category}
              </h2>
              <div className="space-y-3">
                {cat.faqs.map((faq) => (
                  <details
                    key={faq.q}
                    className="bg-stone-50 border border-gray-100 group"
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
                      className="px-6 pb-5 text-[13.5px] text-gray-600 leading-relaxed border-t border-gray-100"
                      style={{ fontFamily: "'Lato', sans-serif" }}
                    >
                      <p className="pt-4">{faq.a}</p>
                    </div>
                  </details>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
