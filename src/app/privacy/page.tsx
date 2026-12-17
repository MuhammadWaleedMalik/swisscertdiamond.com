import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy – Swiss Cert Diamond",
  description: "Privacy policy and data protection information for Swiss Cert Diamond.",
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen">
      <section className="py-20 text-center" style={{ background: "#1a1a1a" }}>
        <h1
          className="text-white text-4xl md:text-5xl"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Privacy Policy
        </h1>
        <p
          className="text-gray-400 mt-3 text-[14px] tracking-widest uppercase"
          style={{ fontFamily: "'Lato', sans-serif" }}
        >
          Data Protection &amp; Privacy
        </p>
      </section>

      <section className="py-20 bg-white">
        <div
          className="max-w-3xl mx-auto px-4 prose prose-gray text-[14px] leading-relaxed"
          style={{ fontFamily: "'Lato', sans-serif" }}
        >
          <h2 style={{ fontFamily: "'Playfair Display', serif" }}>1. Data Controller</h2>
          <p>Swiss Cert Diamond AG<br />Scheitergasse 12<br />8001 Zürich, Switzerland<br />contact@swisscertdiamond.invalid</p>

          <h2 style={{ fontFamily: "'Playfair Display', serif" }}>2. Data We Collect</h2>
          <p>We collect data you provide directly (name, email, phone, messages via contact form, newsletter subscriptions) and data collected automatically (analytics, cookies).</p>

          <h2 style={{ fontFamily: "'Playfair Display', serif" }}>3. Purpose of Processing</h2>
          <p>We process your data to respond to inquiries, process orders, send newsletters (with your consent), and improve our website using analytics.</p>

          <h2 style={{ fontFamily: "'Playfair Display', serif" }}>4. Analytics</h2>
          <p>This website uses analytics tools to understand user behavior and improve the user experience. Analytics are only activated with your consent.</p>

          <h2 style={{ fontFamily: "'Playfair Display', serif" }}>5. Data Sharing</h2>
          <p>We do not sell your personal data. We may share data with trusted service providers (e.g. email platforms, payment processors) strictly for operational purposes.</p>

          <h2 style={{ fontFamily: "'Playfair Display', serif" }}>6. Your Rights</h2>
          <p>You have the right to access, correct, delete, or restrict the processing of your personal data. Contact us at contact@swisscertdiamond.invalid to exercise your rights.</p>

          <h2 style={{ fontFamily: "'Playfair Display', serif" }}>7. Cookies</h2>
          <p>We use cookies to ensure the basic functionality of our website and to analyze site usage. You may disable cookies in your browser settings.</p>

          <h2 style={{ fontFamily: "'Playfair Display', serif" }}>8. Contact</h2>
          <p>For any privacy-related questions, please contact: contact@swisscertdiamond.invalid</p>

          <p className="text-gray-400 text-xs mt-8">Last updated: January 2025</p>
        </div>
      </section>
    </div>
  );
}
