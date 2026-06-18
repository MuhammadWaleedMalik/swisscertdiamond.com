import type { Metadata } from "next";
import BookingForm from "@/components/forms/BookingForm";

export const metadata: Metadata = {
  title: "Book Appointment – Swiss Cert Diamond | Showroom Zürich",
  description: "Book your personal appointment at our showroom in Zürich. Expert consultation on lab grown diamonds.",
};

export default function BookDemoPage() {
  return (
    <div className="min-h-screen">
      <section className="py-20 text-center" style={{ background: "#1a1a1a" }}>
        <h1
          className="text-white text-4xl md:text-5xl"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Book an Appointment
        </h1>
        <p
          className="text-gray-400 mt-3 text-[14px] tracking-widest uppercase"
          style={{ fontFamily: "'Lato', sans-serif" }}
        >
          Personal Consultation – Showroom Zürich, Switzerland
        </p>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-2xl mx-auto px-4">
          <div className="text-center mb-10">
            <div className="section-divider" />
            <p
              className="text-gray-600 text-[15px] leading-relaxed"
              style={{ fontFamily: "'Lato', sans-serif" }}
            >
              Visit us at our showroom in Zürich Kreis 1 for a personal diamond consultation. We help you find the perfect lab grown diamond jewelry – engagement rings, eternity rings, wedding bands, and more. Appointments are by arrangement.
            </p>
          </div>
          <BookingForm />
        </div>
      </section>
    </div>
  );
}
