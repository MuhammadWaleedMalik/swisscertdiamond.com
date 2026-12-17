import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Worldwide Shipping – Swiss Cert Diamond",
  description: "Swiss Cert Diamond ships worldwide. Order your certified lab grown diamond jewelry from anywhere.",
};

export default function CountriesPage() {
  return (
    <div className="min-h-screen">
      <section className="py-20 text-center" style={{ background: "#1a1a1a" }}>
        <h1
          className="text-white text-4xl md:text-5xl"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Worldwide Shipping
        </h1>
        <p
          className="text-gray-400 mt-3 text-[14px] tracking-widest uppercase"
          style={{ fontFamily: "'Lato', sans-serif" }}
        >
          We Deliver to You, Wherever You Are
        </p>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="section-divider" />
          <p
            className="text-gray-600 text-[15px] leading-relaxed mb-8"
            style={{ fontFamily: "'Lato', sans-serif" }}
          >
            Swiss Cert Diamond ships certified lab grown diamond jewelry worldwide. Whether you're in Europe, the Americas, Asia, or elsewhere – we deliver securely, insured, and fully tracked to your door.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-10">
            {["🇨🇭 Switzerland", "🇩🇪 Germany", "🇦🇹 Austria", "🇫🇷 France", "🇮🇹 Italy", "🇬🇧 United Kingdom", "🇺🇸 USA", "🇦🇪 UAE", "🇸🇬 Singapore", "🇯🇵 Japan", "🇦🇺 Australia", "🌍 + Many More"].map((country) => (
              <div
                key={country}
                className="border border-gray-100 bg-stone-50 px-4 py-3 text-[13px] text-gray-700"
                style={{ fontFamily: "'Lato', sans-serif" }}
              >
                {country}
              </div>
            ))}
          </div>
          <p
            className="text-gray-500 text-[13px] mt-8"
            style={{ fontFamily: "'Lato', sans-serif" }}
          >
            Contact us at{" "}
            <a href="mailto:contact@swisscertdiamond.invalid" className="text-green-600 underline">
              contact@swisscertdiamond.invalid
            </a>{" "}
            for shipping rates and details for your country.
          </p>
        </div>
      </section>
    </div>
  );
}
