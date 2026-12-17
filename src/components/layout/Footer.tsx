import Link from "next/link";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTiktok,
  FaWhatsapp,
} from "react-icons/fa";
import { FiTwitter, FiPhone, FiMail, FiMapPin } from "react-icons/fi";
import NewsletterForm from "@/components/forms/NewsletterForm";

const footerLinks = {
  learnMore: [
    { label: "Advantages of Lab Diamonds", href: "/diamonds/advantages" },
    { label: "Guides", href: "/tips" },
    { label: "ESG | Sustainability", href: "/sustainability" },
    { label: "Our Philosophy", href: "/about/philosophy" },
    { label: "Our Collection", href: "/shop" },
  ],
  helpContact: [
    { label: "Contact Form", href: "/contact" },
    { label: "FAQs Lab Diamonds", href: "/faq" },
    { label: "Terms & Conditions", href: "/terms" },
    { label: "Privacy Policy", href: "/privacy" },
  ],
  shop: [
    { label: "Engagement Rings", href: "/shop/rings/engagement" },
    { label: "Eternity Rings", href: "/shop/rings/eternity" },
    { label: "Wedding Bands", href: "/shop/rings/wedding" },
    { label: "Earrings & Earstuds", href: "/shop/earrings" },
    { label: "Necklaces & Pendants", href: "/shop/necklaces" },
    { label: "Tennis Bracelets", href: "/shop/bracelets" },
    { label: "New Arrivals", href: "/shop/new-arrivals" },
  ],
};

export default function Footer() {
  return (
    <footer className="footer-bg pt-16 pb-6">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">

          {/* Column 1 – Brand & Contact */}
          <div>
            {/* Logo */}
            <div className="mb-5">
              <div className="flex flex-col leading-none mb-4">
                <span
                  className="text-[10px] tracking-[0.3em] uppercase text-gray-500"
                  style={{ fontFamily: "'Lato', sans-serif" }}
                >
                  Swiss
                </span>
                <span
                  className="text-[20px] font-bold tracking-[0.05em] uppercase text-white"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  Cert<span style={{ color: "#7bc45e" }}>Diamond</span>
                </span>
                <span
                  className="text-[8px] tracking-[0.25em] uppercase text-gray-500"
                  style={{ fontFamily: "'Lato', sans-serif" }}
                >
                  Lab Grown Diamonds
                </span>
              </div>
            </div>

            <p
              className="text-gray-400 text-[12px] mb-4 leading-relaxed"
              style={{ fontFamily: "'Lato', sans-serif" }}
            >
              Contact Us
            </p>

            <div className="flex flex-col gap-3">
              <a
                href="tel:12345678"
                className="flex items-start gap-2 text-gray-300 hover:text-white transition-colors text-[12.5px]"
                style={{ fontFamily: "'Lato', sans-serif" }}
              >
                <FiPhone size={14} className="mt-0.5 flex-shrink-0" />
                <span>🇨🇭 12345678<br />(Call or WhatsApp)</span>
              </a>
              <a
                href="mailto:contact@swisscertdiamond.invalid"
                className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors text-[12.5px]"
                style={{ fontFamily: "'Lato', sans-serif" }}
              >
                <FiMail size={14} />
                contact@swisscertdiamond.invalid
              </a>
              <div
                className="flex items-start gap-2 text-gray-300 text-[12.5px]"
                style={{ fontFamily: "'Lato', sans-serif" }}
              >
                <FiMapPin size={14} className="mt-0.5 flex-shrink-0" />
                <div>
                  <p>Scheitergasse 12</p>
                  <p>8001 Zürich</p>
                  <p className="mt-1">Zollikerstrasse 203d</p>
                  <p>8008 Zürich</p>
                </div>
              </div>
              <p
                className="text-gray-400 text-[11px] mt-1"
                style={{ fontFamily: "'Lato', sans-serif" }}
              >
                By Appointment | Worldwide Shipping
              </p>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-3 mt-5">
              <a
                href="https://facebook.com/swisscertdiamond"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-8 h-8 rounded-full border border-gray-600 flex items-center justify-center text-gray-400 hover:text-white hover:border-white transition-colors"
              >
                <FaFacebookF size={13} />
              </a>
              <a
                href="https://twitter.com/swisscertdiamond"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter/X"
                className="w-8 h-8 rounded-full border border-gray-600 flex items-center justify-center text-gray-400 hover:text-white hover:border-white transition-colors"
              >
                <FiTwitter size={13} />
              </a>
              <a
                href="https://instagram.com/swisscertdiamond"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-8 h-8 rounded-full border border-gray-600 flex items-center justify-center text-gray-400 hover:text-white hover:border-white transition-colors"
              >
                <FaInstagram size={13} />
              </a>
              <a
                href="https://www.tiktok.com/@swisscertdiamond"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
                className="w-8 h-8 rounded-full border border-gray-600 flex items-center justify-center text-gray-400 hover:text-white hover:border-white transition-colors"
              >
                <FaTiktok size={13} />
              </a>
              <a
                href="https://wa.me/+41763608888"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-8 h-8 rounded-full border border-gray-600 flex items-center justify-center text-gray-400 hover:text-white hover:border-white transition-colors"
              >
                <FaWhatsapp size={14} />
              </a>
              <a
                href="https://www.linkedin.com/company/swiss-cert-diamond"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-8 h-8 rounded-full border border-gray-600 flex items-center justify-center text-gray-400 hover:text-white hover:border-white transition-colors"
              >
                <FaLinkedinIn size={13} />
              </a>
            </div>
          </div>

          {/* Column 2 – Learn More */}
          <div>
            <h4
              className="text-white text-[13px] font-bold uppercase tracking-widest mb-5"
              style={{ fontFamily: "'Lato', sans-serif" }}
            >
              Learn More
            </h4>
            <ul className="flex flex-col gap-2.5">
              {footerLinks.learnMore.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-white transition-colors text-[12.5px]"
                    style={{ fontFamily: "'Lato', sans-serif" }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 – Help & Contact */}
          <div>
            <h4
              className="text-white text-[13px] font-bold uppercase tracking-widest mb-5"
              style={{ fontFamily: "'Lato', sans-serif" }}
            >
              Help &amp; Contact
            </h4>
            <ul className="flex flex-col gap-2.5">
              {footerLinks.helpContact.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-white transition-colors text-[12.5px]"
                    style={{ fontFamily: "'Lato', sans-serif" }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Language */}
            <div className="mt-6">
              <h4
                className="text-white text-[13px] font-bold uppercase tracking-widest mb-3"
                style={{ fontFamily: "'Lato', sans-serif" }}
              >
                Language
              </h4>
              <div className="flex gap-3">
                <Link
                  href="/"
                  className="text-[12.5px] font-bold text-white underline"
                  style={{ fontFamily: "'Lato', sans-serif" }}
                >
                  EN
                </Link>
                <Link
                  href="/de"
                  className="text-[12.5px] text-gray-400 hover:text-white transition-colors"
                  style={{ fontFamily: "'Lato', sans-serif" }}
                >
                  DE
                </Link>
              </div>
            </div>
          </div>

          {/* Column 4 – Newsletter */}
          <div>
            <h4
              className="text-white text-[13px] font-bold uppercase tracking-widest mb-5"
              style={{ fontFamily: "'Lato', sans-serif" }}
            >
              Newsletter
            </h4>
            <p
              className="text-gray-400 text-[12px] mb-4 leading-relaxed"
              style={{ fontFamily: "'Lato', sans-serif" }}
            >
              Subscribe for exclusive offers, new arrivals, and lab diamond tips.
            </p>
            <NewsletterForm />
          </div>
        </div>

        {/* Trust Badges */}
        <div className="border-t border-gray-800 pt-8 mb-8">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 text-center">
            {[
              { icon: "💎", label: "Certified by IGI & GIA" },
              { icon: "🏆", label: "Pioneer & Expert" },
              { icon: "💰", label: "Value for Money" },
              { icon: "🌿", label: "ESG / Sustainable" },
              { icon: "🇨🇭", label: "Swiss Made Jewelry" },
              { icon: "⭐", label: "Top Quality" },
            ].map((badge) => (
              <div key={badge.label} className="flex flex-col items-center gap-2">
                <span className="text-2xl">{badge.icon}</span>
                <span
                  className="text-gray-400 text-[11px] leading-tight"
                  style={{ fontFamily: "'Lato', sans-serif" }}
                >
                  {badge.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-gray-800 pt-6 flex flex-col md:flex-row items-center justify-between gap-3">
          <p
            className="text-gray-500 text-[11.5px]"
            style={{ fontFamily: "'Lato', sans-serif" }}
          >
            © {new Date().getFullYear()} Swiss Cert Diamond AG. All rights reserved.
          </p>
          <Link
            href="/about"
            className="text-gray-500 hover:text-gray-300 text-[11.5px] transition-colors"
            style={{ fontFamily: "'Lato', sans-serif" }}
          >
            Imprint
          </Link>
        </div>
      </div>
    </footer>
  );
}
