import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Us – Swiss Cert Diamond",
  description: "Learn about Swiss Cert Diamond – pioneers in lab grown diamonds in Switzerland since 2020.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Header Banner */}
      <section
        className="py-20 text-center"
        style={{ background: "#1a1a1a" }}
      >
        <h1
          className="text-white text-4xl md:text-5xl"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          About Us
        </h1>
        <p
          className="text-gray-400 mt-3 text-[14px] tracking-widest uppercase"
          style={{ fontFamily: "'Lato', sans-serif" }}
        >
          Swiss Cert Diamond – Pioneer & Expert
        </p>
      </section>

      {/* Content */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <div className="section-divider" />
          <h2
            className="text-3xl text-center mb-8"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            CEO &amp; Founder
          </h2>
          <div
            className="text-gray-700 text-[15px] leading-relaxed space-y-5"
            style={{ fontFamily: "'Lato', sans-serif" }}
          >
            <p>
              <strong>Swiss Cert Diamond</strong> is Switzerland's premier lab grown diamond jewelry brand, founded in 2020 as the first lab grown diamond specialist in the Swiss market. We are pioneers and experts in certified, sustainable, and ethical fine jewelry.
            </p>
            <p>
              Our mission is simple: to offer you 100% real, certified diamonds at a fraction of the cost of traditionally mined diamonds — without compromising on quality, beauty, or craftsmanship.
            </p>
            <p>
              All our lab grown diamonds come with official certificates from <strong>IGI</strong>, <strong>GIA</strong>, and <strong>GCAL</strong> — the world's most trusted gemological laboratories. Each piece of jewelry is Swiss Made, crafted by our top designers, goldsmiths, and stone setters in Zürich.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            {[
              { label: "Founded", value: "2020" },
              { label: "Location", value: "Zürich, Switzerland" },
              { label: "Speciality", value: "Lab Grown Diamonds" },
            ].map((item) => (
              <div
                key={item.label}
                className="text-center border border-gray-100 p-6"
              >
                <p
                  className="text-3xl font-bold text-green-600 mb-1"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {item.value}
                </p>
                <p
                  className="text-gray-500 text-sm uppercase tracking-widest"
                  style={{ fontFamily: "'Lato', sans-serif" }}
                >
                  {item.label}
                </p>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link href="/contact" className="btn-primary inline-block">
              Book an Appointment
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
