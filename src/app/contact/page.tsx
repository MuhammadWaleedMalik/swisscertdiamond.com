import type { Metadata } from "next";
import { FiPhone, FiMail, FiMapPin, FiClock } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import ContactForm from "@/components/forms/ContactForm";

export const metadata: Metadata = {
  title: "Contact – Swiss Cert Diamond | Showroom Zürich",
  description: "Contact Swiss Cert Diamond. Showroom in Zürich, Switzerland. Call, WhatsApp or email us.",
};

export default function ContactPage() {
  return (
    <div className="min-h-screen">
      {/* Header Banner */}
      <section className="py-20 text-center" style={{ background: "#1a1a1a" }}>
        <h1
          className="text-white text-4xl md:text-5xl"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Contact
        </h1>
        <p
          className="text-gray-400 mt-3 text-[14px] tracking-widest uppercase"
          style={{ fontFamily: "'Lato', sans-serif" }}
        >
          Book Your Appointment – Showroom Zürich, Switzerland
        </p>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

            {/* Contact Info */}
            <div>
              <div className="section-divider mx-0" style={{ margin: "0 0 1.5rem" }} />
              <h2
                className="text-3xl mb-6"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Get In Touch
              </h2>
              <div
                className="space-y-5 text-[14px] text-gray-600"
                style={{ fontFamily: "'Lato', sans-serif" }}
              >
                <div className="flex items-start gap-3">
                  <FiPhone className="text-green-600 mt-1 flex-shrink-0" size={16} />
                  <div>
                    <p className="font-semibold text-gray-900">Phone / WhatsApp</p>
                    <a href="tel:12345678" className="hover:text-green-600 transition-colors">
                      🇨🇭 12345678
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <FaWhatsapp className="text-green-600 mt-1 flex-shrink-0" size={16} />
                  <div>
                    <p className="font-semibold text-gray-900">WhatsApp</p>
                    <a
                      href="https://wa.me/+41763608888"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-green-600 transition-colors"
                    >
                      Message us on WhatsApp
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <FiMail className="text-green-600 mt-1 flex-shrink-0" size={16} />
                  <div>
                    <p className="font-semibold text-gray-900">Email</p>
                    <a
                      href="mailto:contact@swisscertdiamond.invalid"
                      className="hover:text-green-600 transition-colors"
                    >
                      contact@swisscertdiamond.invalid
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <FiMapPin className="text-green-600 mt-1 flex-shrink-0" size={16} />
                  <div>
                    <p className="font-semibold text-gray-900 mb-1">Showroom Locations</p>
                    <p>Scheitergasse 12<br />8001 Zürich</p>
                    <p className="mt-2">Zollikerstrasse 203d<br />8008 Zürich</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <FiClock className="text-green-600 mt-1 flex-shrink-0" size={16} />
                  <div>
                    <p className="font-semibold text-gray-900">Opening Hours</p>
                    <p>By Appointment Only</p>
                    <p className="text-gray-500 text-[13px] mt-1">Worldwide Shipping Available</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form – client component */}
            <div>
              <div className="section-divider mx-0" style={{ margin: "0 0 1.5rem" }} />
              <h2
                className="text-3xl mb-6"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Send a Message
              </h2>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
