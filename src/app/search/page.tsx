import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Search – Swiss Cert Diamond",
};

export default function SearchPage() {
  return (
    <div className="min-h-screen">
      <section className="py-20 text-center" style={{ background: "#1a1a1a" }}>
        <h1
          className="text-white text-4xl md:text-5xl"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Search
        </h1>
      </section>
      <section className="py-20 bg-white">
        <div className="max-w-2xl mx-auto px-4">
          <input
            type="text"
            placeholder="Search for jewelry, diamonds..."
            className="w-full border border-gray-300 px-6 py-4 text-[15px] focus:outline-none focus:border-green-500 transition-colors"
            style={{ fontFamily: "'Lato', sans-serif" }}
          />
          <p
            className="text-gray-400 text-sm mt-6 text-center"
            style={{ fontFamily: "'Lato', sans-serif" }}
          >
            Search results will appear here.
          </p>
        </div>
      </section>
    </div>
  );
}
