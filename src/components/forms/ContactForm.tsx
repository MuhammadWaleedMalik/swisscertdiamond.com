"use client";

export default function ContactForm() {
  return (
    <form
      className="space-y-4"
      style={{ fontFamily: "'Lato', sans-serif" }}
      onSubmit={(e) => e.preventDefault()}
    >
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-[12px] font-bold uppercase tracking-wider text-gray-700 mb-1.5">
            First Name *
          </label>
          <input
            type="text"
            required
            className="w-full border border-gray-300 px-4 py-3 text-[13px] focus:outline-none focus:border-green-500 transition-colors"
          />
        </div>
        <div>
          <label className="block text-[12px] font-bold uppercase tracking-wider text-gray-700 mb-1.5">
            Last Name
          </label>
          <input
            type="text"
            className="w-full border border-gray-300 px-4 py-3 text-[13px] focus:outline-none focus:border-green-500 transition-colors"
          />
        </div>
      </div>
      <div>
        <label className="block text-[12px] font-bold uppercase tracking-wider text-gray-700 mb-1.5">
          Email *
        </label>
        <input
          type="email"
          required
          className="w-full border border-gray-300 px-4 py-3 text-[13px] focus:outline-none focus:border-green-500 transition-colors"
        />
      </div>
      <div>
        <label className="block text-[12px] font-bold uppercase tracking-wider text-gray-700 mb-1.5">
          Phone / WhatsApp
        </label>
        <input
          type="tel"
          className="w-full border border-gray-300 px-4 py-3 text-[13px] focus:outline-none focus:border-green-500 transition-colors"
        />
      </div>
      <div>
        <label className="block text-[12px] font-bold uppercase tracking-wider text-gray-700 mb-1.5">
          Message *
        </label>
        <textarea
          required
          rows={5}
          className="w-full border border-gray-300 px-4 py-3 text-[13px] focus:outline-none focus:border-green-500 transition-colors resize-none"
          placeholder="Tell us about the jewelry you're looking for..."
        />
      </div>
      <button type="submit" className="btn-primary w-full text-center">
        Send Message
      </button>
    </form>
  );
}
