"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const BRAND = "#9B3133";

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  /* ================= SCROLL EFFECT ================= */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* ================= MENU ================= */
  const navLinks = [
    { href: "/", label: "Beranda" },
    { href: "/informasi", label: "Informasi" },
    { href: "/posisi", label: "Posisi" },
    { href: "/timeline", label: "Timeline" },
    { href: "/kerjasama", label: "Kerjasama" },
    { href: "/hubungi-kami", label: "Hubungi Kami" },
  ];

  /* ================= ACTIVE CHECK ================= */
  const isActive = (href) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white/80 backdrop-blur-xl border-b border-gray-200/50 shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 md:px-10 py-4">
        {/* ================= LOGO ================= */}
        <Link href="/" className="flex items-center gap-3">
          <motion.img
            src="/ambis-bareng.svg"
            alt="Ambis Bareng"
            className="w-9 h-9"
            whileHover={{ rotate: 6, scale: 1.05 }}
            transition={{ type: "spring", stiffness: 260 }}
          />
          <span className="font-semibold text-lg tracking-tight text-gray-800">
            Ambis Bareng
          </span>
        </Link>

        {/* ================= DESKTOP MENU ================= */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
          {navLinks.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative transition-colors duration-200 ${
                  active
                    ? "text-[#9B3133]"
                    : "text-gray-700 hover:text-[#9B3133]"
                }`}
              >
                {link.label}
                {active && (
                  <motion.span
                    layoutId="navActive"
                    className="absolute -bottom-1 left-0 w-full h-[2px] rounded-full"
                    style={{ backgroundColor: BRAND }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* ================= CTA (FORM PENDAFTARAN) ================= */}
        <Link
          href="/pendaftaran"
          className="
            hidden md:inline-flex
            px-5 py-2 rounded-xl font-semibold text-white
            transition hover:shadow-lg hover:scale-[1.03]
          "
          style={{ backgroundColor: BRAND }}
        >
          Form Pendaftaran
        </Link>

        {/* ================= MOBILE TOGGLE ================= */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden p-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition"
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* ================= MOBILE MENU ================= */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="
              md:hidden absolute top-full left-0 w-full
              bg-white/95 backdrop-blur-xl
              border-t border-gray-200/50 shadow-lg
            "
          >
            <div className="flex flex-col px-6 py-4 space-y-1">
              {navLinks.map((link) => {
                const active = isActive(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className={`py-2 px-3 rounded-lg text-sm font-medium transition ${
                      active
                        ? "text-[#9B3133] bg-[#9B3133]/10"
                        : "text-gray-700 hover:bg-gray-100"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}

              {/* MOBILE CTA */}
              <Link
                href="/pendaftaran"
                onClick={() => setMenuOpen(false)}
                className="
                  mt-2 w-full py-2 rounded-xl font-semibold
                  text-white text-center
                "
                style={{ backgroundColor: BRAND }}
              >
                Form Pendaftaran
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
