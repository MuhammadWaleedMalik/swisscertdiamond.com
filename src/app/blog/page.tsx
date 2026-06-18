import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Blog – Swiss Cert Diamond",
  description: "News, tips, and insights about lab grown diamonds, sustainable jewelry, and Swiss fine jewelry.",
};

const posts = [
  {
    title: "Why Lab Grown Diamonds Are the Future of Fine Jewelry",
    excerpt: "Lab grown diamonds are chemically identical to mined diamonds, yet up to 95% cheaper and far more sustainable. Here's why they're transforming the jewelry industry.",
    date: "March 15, 2025",
    category: "Lab Diamonds",
    slug: "why-lab-grown-diamonds-are-the-future",
  },
  {
    title: "How to Choose the Perfect Engagement Ring",
    excerpt: "Choosing an engagement ring is one of the most important decisions you'll make. We guide you through the 4Cs, ring settings, and how to find the perfect stone.",
    date: "February 8, 2025",
    category: "Engagement Rings",
    slug: "how-to-choose-perfect-engagement-ring",
  },
  {
    title: "IGI vs GIA: Which Diamond Certificate Should You Choose?",
    excerpt: "Both IGI and GIA are world-leading gemological institutes, but there are key differences. We break down what each certificate means and which is right for you.",
    date: "January 22, 2025",
    category: "Certificates",
    slug: "igi-vs-gia-diamond-certificate",
  },
  {
    title: "HPHT vs CVD: The Two Methods of Growing Lab Diamonds",
    excerpt: "Understanding how lab diamonds are made helps you choose the right stone. We explain the differences between HPHT and CVD methods and their impact on quality.",
    date: "December 10, 2024",
    category: "Lab Diamonds",
    slug: "hpht-vs-cvd-lab-diamond-methods",
  },
  {
    title: "Fancy Color Lab Diamonds: Yellow, Blue & Pink Diamonds",
    excerpt: "Fancy color diamonds are among the rarest and most beautiful gems in the world. As lab grown versions, they are now finally affordable. Explore our range.",
    date: "November 3, 2024",
    category: "Fancy Color",
    slug: "fancy-color-lab-diamonds",
  },
  {
    title: "Sustainable Fine Jewelry: How Swiss Cert Diamond Approaches ESG",
    excerpt: "Our commitment to sustainability goes beyond the diamonds. From recycled metals to sustainable packaging, here's how we live our ESG values every day.",
    date: "October 18, 2024",
    category: "Sustainability",
    slug: "sustainable-fine-jewelry-esg",
  },
];

export default function BlogPage() {
  return (
    <div className="min-h-screen">
      {/* Header Banner */}
      <section className="py-20 text-center" style={{ background: "#1a1a1a" }}>
        <h1
          className="text-white text-4xl md:text-5xl"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Blog &amp; News
        </h1>
        <p
          className="text-gray-400 mt-3 text-[14px] tracking-widest uppercase"
          style={{ fontFamily: "'Lato', sans-serif" }}
        >
          Lab Diamond Tips, Trends &amp; Insights
        </p>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post) => (
              <article
                key={post.slug}
                className="product-card border border-gray-100 bg-white"
              >
                {/* Placeholder image */}
                <div className="w-full h-48 bg-gradient-to-br from-stone-100 to-stone-200 flex items-center justify-center">
                  <span className="text-4xl">💎</span>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <span
                      className="text-[10px] text-green-600 font-bold uppercase tracking-widest"
                      style={{ fontFamily: "'Lato', sans-serif" }}
                    >
                      {post.category}
                    </span>
                    <span className="text-gray-300">•</span>
                    <span
                      className="text-[11px] text-gray-400"
                      style={{ fontFamily: "'Lato', sans-serif" }}
                    >
                      {post.date}
                    </span>
                  </div>
                  <h2
                    className="text-[18px] font-semibold mb-3 text-gray-900 leading-snug"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    {post.title}
                  </h2>
                  <p
                    className="text-[13px] text-gray-600 leading-relaxed mb-4"
                    style={{ fontFamily: "'Lato', sans-serif" }}
                  >
                    {post.excerpt}
                  </p>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="text-[12px] font-bold text-green-600 hover:text-green-800 uppercase tracking-wider transition-colors"
                    style={{ fontFamily: "'Lato', sans-serif" }}
                  >
                    Read More →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
