"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  FiPhone,
  FiMail,
  FiSearch,
  FiShoppingCart,
  FiMenu,
  FiX,
  FiChevronDown,
  FiUser,
  FiLogOut,
  FiSettings,
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { useAuth } from "@/context/AuthContext";

const navItems = [
  {
    label: "Shop",
    href: "/shop",
    children: [
      { label: "Shop All Diamond Jewelry", href: "/shop" },
      { label: "Lab Diamonds (Loose Stones)", href: "/shop/diamonds" },
      {
        label: "Rings",
        href: "/shop/rings",
        sub: [
          { label: "Engagement Rings | Solitaire", href: "/shop/rings/engagement" },
          { label: "Eternity Rings | Alliance | Wedding", href: "/shop/rings/eternity" },
          { label: "Wedding Bands (For Her & Him)", href: "/shop/rings/wedding" },
          { label: "Nature & Cocktail Rings", href: "/shop/rings/cocktail" },
        ],
      },
      { label: "Earrings | Earstuds | Piercings", href: "/shop/earrings" },
      { label: "Necklaces & Pendants & Collier", href: "/shop/necklaces" },
      { label: "Bracelets | Tennis Bracelet", href: "/shop/bracelets" },
      { label: "High Jewelry | Haute Joaillerie", href: "/shop/high-jewelry" },
      { label: "Men | For Him", href: "/shop/men" },
      { label: "Children (Girls & Boys)", href: "/shop/children" },
      { label: "Ready-to-Ship", href: "/shop/ready-to-ship" },
      { label: "Gift Ideas", href: "/shop/gifts" },
      { label: "New Arrivals", href: "/shop/new-arrivals" },
    ],
  },
  { label: "Bespoke", href: "/bespoke" },
  { label: "B2B", href: "/b2b" },
  {
    label: "Diamonds",
    href: "/diamonds",
    children: [
      { label: "Lab Grown Diamonds (LGDs)", href: "/diamonds" },
      { label: "Diamond Materials", href: "/diamonds/material" },
      { label: "Advantages of Lab Diamonds", href: "/diamonds/advantages" },
      { label: "Natural Diamonds: Mining", href: "/diamonds/mining" },
      { label: "Production Methods (HPHT & CVD)", href: "/diamonds/production" },
      { label: "Lab vs. Mined Diamonds", href: "/diamonds/comparison" },
    ],
  },
  {
    label: "Tips",
    href: "/tips",
    children: [
      { label: "Trends", href: "/tips/trends" },
      { label: "Jewelry Tips", href: "/tips/jewelry-guide" },
      { label: "Proposal & Engagement Rings", href: "/tips/proposal" },
      { label: "Our Metals – Gold & Platinum", href: "/tips/metals" },
      {
        label: "Diamond Tips & Guide",
        href: "/tips/diamond-guide",
        sub: [
          { label: "Cleaning", href: "/tips/diamond-guide/cleaning" },
          { label: "Diamond Shapes", href: "/tips/diamond-guide/shapes" },
          { label: "White Diamonds", href: "/tips/diamond-guide/white" },
          { label: "Fancy Color Diamonds", href: "/tips/diamond-guide/color" },
        ],
      },
    ],
  },
  { label: "Sustainability", href: "/sustainability" },
  {
    label: "About Us",
    href: "/about",
    children: [
      { label: "CEO & Founder", href: "/about" },
      { label: "Company & Philosophy", href: "/about/philosophy" },
      { label: "Atelier – Switzerland", href: "/about/atelier" },
      { label: "Our Focus", href: "/about/focus" },
      { label: "Inspirations & Social Media", href: "/about/inspirations" },
      { label: "Videos", href: "/about/videos" },
      { label: "Photo Gallery", href: "/about/gallery" },
      { label: "News & Press", href: "/about/news" },
      { label: "Blog", href: "/blog" },
    ],
  },
  { label: "Pricing", href: "/pricing" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
  { label: "FAQs", href: "/faq" },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [openMobileItem, setOpenMobileItem] = useState<string | null>(null);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const { user, loading, logout } = useAuth();
  const router = useRouter();

  const handleLogout = async () => {
    setUserMenuOpen(false);
    await logout();
    router.push("/");
  };

  return (
    <>
      {/* ── Announcement Bar ── */}
      <div className="announcement-bar py-2 text-center px-4">
        <span>
          Contact{" "}
          <Link href="/contact" className="underline font-semibold">
            us
          </Link>{" "}
          for personal recommendations and offers.
        </span>
      </div>

      {/* ── Top Contact Bar ── */}
      <div className="header-topbar py-2 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-5">
            <a
              href="tel:12345678"
              className="flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <FiPhone size={13} />
              <span>🇨🇭 +41 76 360 88 88</span>
            </a>
            <span className="text-gray-600 text-xs">(Call or WhatsApp)</span>
            <a
              href="mailto:contact@swisscertdiamond.invalid"
              className="flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <FiMail size={13} />
              <span>contact@swisscertdiamond.invalid</span>
            </a>
          </div>
          {/* Login/Signup links in top bar */}
          {!loading && !user && (
            <div className="hidden md:flex items-center gap-4 text-xs">
              <Link href="/login" className="hover:text-white transition-colors">
                Login
              </Link>
              <Link href="/signup" className="hover:text-white transition-colors font-semibold">
                Sign Up
              </Link>
            </div>
          )}
          {!loading && user && (
            <div className="hidden md:flex items-center gap-2 text-xs text-gray-300">
              {user.role === "admin" ? (
                <span className="bg-green-700 text-white text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider">
                  Admin
                </span>
              ) : null}
              <span className="text-gray-400">
                {user.role === "admin" ? "Welcome, Admin" : `Hi, ${user.name}`}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* ── Main Header ── */}
      <header className="bg-white sticky top-0 z-50 shadow-sm border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-[70px]">

            {/* Logo */}
            <Link href="/" className="flex-shrink-0">
              <div className="flex flex-col leading-none">
                <span
                  className="text-[11px] tracking-[0.3em] uppercase font-body text-gray-500"
                  style={{ fontFamily: "'Lato', sans-serif" }}
                >
                  Swiss
                </span>
                <span
                  className="text-[22px] font-bold tracking-[0.05em] uppercase"
                  style={{ fontFamily: "'Playfair Display', serif", color: "#1a1a1a" }}
                >
                  Cert<span style={{ color: "#7bc45e" }}>Diamond</span>
                </span>
                <span
                  className="text-[9px] tracking-[0.25em] uppercase text-gray-400"
                  style={{ fontFamily: "'Lato', sans-serif" }}
                >
                  Lab Grown Diamonds
                </span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="desktop-nav hidden lg:flex items-center gap-0">
              {navItems.map((item) => (
                <div
                  key={item.label}
                  className="relative group"
                  onMouseEnter={() => setOpenDropdown(item.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <Link
                    href={item.href}
                    className="nav-link flex items-center gap-0.5 px-3 py-6 text-[12.5px] font-bold uppercase tracking-wider text-gray-800 hover:text-green-700 transition-colors whitespace-nowrap"
                    style={{ fontFamily: "'Lato', sans-serif" }}
                  >
                    {item.label}
                    {item.children && <FiChevronDown size={12} className="mt-0.5 ml-0.5" />}
                  </Link>

                  {/* Dropdown */}
                  {item.children && openDropdown === item.label && (
                    <div className="dropdown-menu absolute top-full left-0 min-w-[240px] py-2 z-50">
                      {item.children.map((child) => (
                        <Link
                          key={child.label}
                          href={child.href}
                          className="block px-5 py-2.5 text-[12px] text-gray-700 hover:text-green-700 hover:bg-green-50 transition-colors"
                          style={{ fontFamily: "'Lato', sans-serif" }}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </nav>

            {/* Right Icons */}
            <div className="flex items-center gap-3">
              <button
                aria-label="Search"
                className="text-gray-700 hover:text-green-700 transition-colors"
              >
                <FiSearch size={20} />
              </button>

              {/* Auth Area */}
              {!loading && (
                <>
                  {!user ? (
                    // Logged out state
                    <div className="hidden lg:flex items-center gap-2">
                      <Link
                        href="/login"
                        className="text-[12px] font-bold uppercase tracking-wider text-gray-800 hover:text-green-700 transition-colors"
                        style={{ fontFamily: "'Lato', sans-serif" }}
                      >
                        Login
                      </Link>
                      <Link
                        href="/signup"
                        className="text-[12px] font-bold uppercase tracking-wider bg-green-700 text-white px-4 py-2 rounded-full hover:bg-green-800 transition-colors"
                        style={{ fontFamily: "'Lato', sans-serif" }}
                      >
                        Sign Up
                      </Link>
                    </div>
                  ) : user.role === "admin" ? (
                    // Admin logged in
                    <div className="hidden lg:flex items-center gap-2 relative">
                      <Link
                        href="/admin/dashboard"
                        className="flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-wider text-green-700 hover:text-green-800 transition-colors"
                        style={{ fontFamily: "'Lato', sans-serif" }}
                      >
                        <FiSettings size={15} />
                        Dashboard
                      </Link>
                      <button
                        onClick={handleLogout}
                        className="flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-wider bg-red-600 text-white px-3 py-2 rounded-full hover:bg-red-700 transition-colors"
                        style={{ fontFamily: "'Lato', sans-serif" }}
                      >
                        <FiLogOut size={13} />
                        Logout
                      </button>
                    </div>
                  ) : (
                    // Regular user logged in
                    <div className="hidden lg:flex items-center gap-2 relative">
                      <button
                        onClick={() => setUserMenuOpen(!userMenuOpen)}
                        className="flex items-center gap-2 text-[12px] font-bold uppercase tracking-wider text-gray-800 hover:text-green-700 transition-colors"
                        style={{ fontFamily: "'Lato', sans-serif" }}
                      >
                        <div className="w-8 h-8 rounded-full bg-green-700 text-white flex items-center justify-center text-[13px] font-bold flex-shrink-0">
                          {user.name.charAt(0).toUpperCase()}
                        </div>
                        <span>{user.name}</span>
                        <FiChevronDown size={12} />
                      </button>
                      {userMenuOpen && (
                        <div className="absolute top-full right-0 mt-2 w-44 bg-white shadow-xl border border-gray-100 rounded-xl overflow-hidden z-50">
                          <div className="px-4 py-3 border-b border-gray-100">
                            <p className="text-xs text-gray-500 font-medium" style={{ fontFamily: "'Lato', sans-serif" }}>
                              Signed in as
                            </p>
                            <p className="text-sm font-bold text-gray-800 truncate" style={{ fontFamily: "'Lato', sans-serif" }}>
                              {user.email}
                            </p>
                          </div>
                          <Link
                            href="/pricing"
                            onClick={() => setUserMenuOpen(false)}
                            className="flex items-center gap-2 px-4 py-3 text-[12px] font-semibold text-gray-700 hover:bg-green-50 hover:text-green-700 transition-colors"
                            style={{ fontFamily: "'Lato', sans-serif" }}
                          >
                            My Plan
                            {user.package && user.package !== "none" && (
                              <span className="ml-auto text-[10px] bg-green-100 text-green-700 px-1.5 py-0.5 rounded font-bold uppercase">
                                {user.package}
                              </span>
                            )}
                          </Link>
                          <button
                            onClick={handleLogout}
                            className="w-full flex items-center gap-2 px-4 py-3 text-[12px] font-semibold text-red-600 hover:bg-red-50 transition-colors border-t border-gray-100"
                            style={{ fontFamily: "'Lato', sans-serif" }}
                          >
                            <FiLogOut size={13} />
                            Logout
                          </button>
                        </div>
                      )}
                    </div>
                  )}
                </>
              )}

              <Link
                href="/cart"
                aria-label="Shopping cart"
                className="text-gray-700 hover:text-green-700 transition-colors flex items-center gap-1 ml-1"
              >
                <FiShoppingCart size={20} />
                <span className="text-[11px] font-bold" style={{ fontFamily: "'Lato', sans-serif" }}>0</span>
              </Link>

              {/* Mobile menu toggle */}
              <button
                className="lg:hidden text-gray-700 hover:text-green-700 transition-colors"
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-label="Toggle menu"
              >
                {mobileOpen ? <FiX size={24} /> : <FiMenu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* ── Mobile Menu ── */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-gray-100 bg-white shadow-lg max-h-[80vh] overflow-y-auto">
            <nav className="px-4 py-3">
              {navItems.map((item) => (
                <div key={item.label} className="border-b border-gray-100 last:border-0">
                  <button
                    className="w-full flex items-center justify-between py-3 text-[13px] font-bold uppercase tracking-wider text-gray-800"
                    style={{ fontFamily: "'Lato', sans-serif" }}
                    onClick={() =>
                      setOpenMobileItem(openMobileItem === item.label ? null : item.label)
                    }
                  >
                    <Link href={item.href} onClick={() => setMobileOpen(false)}>
                      {item.label}
                    </Link>
                    {item.children && (
                      <FiChevronDown
                        size={14}
                        className={`transition-transform ${openMobileItem === item.label ? "rotate-180" : ""}`}
                      />
                    )}
                  </button>
                  {item.children && openMobileItem === item.label && (
                    <div className="pl-4 pb-2">
                      {item.children.map((child) => (
                        <Link
                          key={child.label}
                          href={child.href}
                          className="block py-2 text-[12px] text-gray-600 hover:text-green-700 transition-colors"
                          style={{ fontFamily: "'Lato', sans-serif" }}
                          onClick={() => setMobileOpen(false)}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}

              {/* Mobile Auth Buttons */}
              <div className="pt-4 pb-2 flex flex-col gap-3 border-t border-gray-100 mt-2">
                {!loading && !user ? (
                  <div className="flex gap-3">
                    <Link
                      href="/login"
                      onClick={() => setMobileOpen(false)}
                      className="flex-1 text-center py-2.5 border border-green-700 text-green-700 font-bold text-[12px] uppercase tracking-wider rounded-lg"
                      style={{ fontFamily: "'Lato', sans-serif" }}
                    >
                      Login
                    </Link>
                    <Link
                      href="/signup"
                      onClick={() => setMobileOpen(false)}
                      className="flex-1 text-center py-2.5 bg-green-700 text-white font-bold text-[12px] uppercase tracking-wider rounded-lg"
                      style={{ fontFamily: "'Lato', sans-serif" }}
                    >
                      Sign Up
                    </Link>
                  </div>
                ) : user ? (
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-2 py-2">
                      <div className="w-8 h-8 rounded-full bg-green-700 text-white flex items-center justify-center font-bold">
                        {user.name.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <p className="text-[13px] font-bold text-gray-800">{user.name}</p>
                        <p className="text-[11px] text-gray-500">{user.email}</p>
                      </div>
                    </div>
                    {user.role === "admin" && (
                      <Link
                        href="/admin/dashboard"
                        onClick={() => setMobileOpen(false)}
                        className="flex items-center gap-2 py-2.5 px-3 bg-green-50 text-green-700 font-bold text-[12px] uppercase tracking-wider rounded-lg"
                        style={{ fontFamily: "'Lato', sans-serif" }}
                      >
                        <FiSettings size={14} />
                        Admin Dashboard
                      </Link>
                    )}
                    <button
                      onClick={() => { setMobileOpen(false); handleLogout(); }}
                      className="flex items-center justify-center gap-2 py-2.5 px-3 bg-red-50 text-red-600 font-bold text-[12px] uppercase tracking-wider rounded-lg"
                      style={{ fontFamily: "'Lato', sans-serif" }}
                    >
                      <FiLogOut size={14} />
                      Logout
                    </button>
                  </div>
                ) : null}

                {/* Mobile contact */}
                <a
                  href="tel:12345678"
                  className="flex items-center gap-2 text-[13px] text-gray-700 font-semibold"
                >
                  <FiPhone size={15} />
                  🇨🇭 +41 76 360 88 88
                </a>
                <a
                  href="https://wa.me/+41763608888"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-[13px] text-green-700 font-semibold"
                >
                  <FaWhatsapp size={18} />
                  WhatsApp
                </a>
              </div>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
