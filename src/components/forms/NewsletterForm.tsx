"use client";

import Link from "next/link";

export default function NewsletterForm() {
  return (
    <form className="flex flex-col gap-3" onSubmit={(e) => e.preventDefault()}>
      <input
        type="text"
        placeholder="First Name"
        className="bg-gray-800 border border-gray-700 text-white text-[12px] px-3 py-2.5 focus:outline-none focus:border-green-500 transition-colors placeholder-gray-500"
        style={{ fontFamily: "'Lato', sans-serif" }}
      />
      <input
        type="email"
        placeholder="Email Address *"
        required
        className="bg-gray-800 border border-gray-700 text-white text-[12px] px-3 py-2.5 focus:outline-none focus:border-green-500 transition-colors placeholder-gray-500"
        style={{ fontFamily: "'Lato', sans-serif" }}
      />
      <select
        className="bg-gray-800 border border-gray-700 text-gray-300 text-[12px] px-3 py-2.5 focus:outline-none focus:border-green-500 transition-colors"
        style={{ fontFamily: "'Lato', sans-serif" }}
      >
        <option value="">Language preference</option>
        <option value="en">English</option>
        <option value="de">Deutsch</option>
      </select>
      <p
        className="text-gray-500 text-[11px]"
        style={{ fontFamily: "'Lato', sans-serif" }}
      >
        By subscribing you accept our{" "}
        <Link href="/privacy" className="text-gray-400 underline hover:text-white">
          Privacy Policy
        </Link>
        .
      </p>
      <button type="submit" className="btn-primary text-center w-full">
        Subscribe
      </button>
    </form>
  );
}
