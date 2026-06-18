"use client";

export default function BookingForm() {
  return (
    <form
      className="space-y-4 bg-stone-50 p-8 border border-gray-100"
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
            className="w-full border border-gray-300 px-4 py-3 text-[13px] focus:outline-none focus:border-green-500 transition-colors bg-white"
          />
        </div>
        <div>
          <label className="block text-[12px] font-bold uppercase tracking-wider text-gray-700 mb-1.5">
            Last Name *
          </label>
          <input
            type="text"
            required
            className="w-full border border-gray-300 px-4 py-3 text-[13px] focus:outline-none focus:border-green-500 transition-colors bg-white"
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
          className="w-full border border-gray-300 px-4 py-3 text-[13px] focus:outline-none focus:border-green-500 transition-colors bg-white"
        />
      </div>
      <div>
        <label className="block text-[12px] font-bold uppercase tracking-wider text-gray-700 mb-1.5">
          Phone / WhatsApp *
        </label>
        <input
          type="tel"
          required
          className="w-full border border-gray-300 px-4 py-3 text-[13px] focus:outline-none focus:border-green-500 transition-colors bg-white"
        />
      </div>
      <div>
        <label className="block text-[12px] font-bold uppercase tracking-wider text-gray-700 mb-1.5">
          What Are You Looking For?
        </label>
        <select className="w-full border border-gray-300 px-4 py-3 text-[13px] focus:outline-none focus:border-green-500 transition-colors bg-white">
          <option value="">Select category...</option>
          <option>Engagement Ring / Solitaire</option>
          <option>Eternity Ring / Alliance</option>
          <option>Wedding Band</option>
          <option>Earrings / Earstuds</option>
          <option>Necklace / Pendant</option>
          <option>Bracelet / Tennis Bracelet</option>
          <option>Loose Lab Diamond</option>
          <option>Bespoke / Custom Jewelry</option>
          <option>Other</option>
        </select>
      </div>
      <div>
        <label className="block text-[12px] font-bold uppercase tracking-wider text-gray-700 mb-1.5">
          Preferred Showroom
        </label>
        <select className="w-full border border-gray-300 px-4 py-3 text-[13px] focus:outline-none focus:border-green-500 transition-colors bg-white">
          <option>Scheitergasse 12, 8001 Zürich</option>
          <option>Zollikerstrasse 203d, 8008 Zürich</option>
          <option>No preference</option>
        </select>
      </div>
      <div>
        <label className="block text-[12px] font-bold uppercase tracking-wider text-gray-700 mb-1.5">
          Message / Wishes
        </label>
        <textarea
          rows={4}
          className="w-full border border-gray-300 px-4 py-3 text-[13px] focus:outline-none focus:border-green-500 transition-colors bg-white resize-none"
          placeholder="Tell us what you have in mind..."
        />
      </div>
      <button type="submit" className="btn-primary w-full text-center">
        Request Appointment
      </button>
    </form>
  );
}
