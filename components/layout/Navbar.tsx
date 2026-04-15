"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslations, useLocale } from "next-intl";
import { motion, AnimatePresence } from "motion/react";

export default function Navbar() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const otherLocale = locale === "en" ? "ar" : "en";
  const otherLocalePath = pathname.replace(`/${locale}`, `/${otherLocale}`);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: `/${locale}`, label: t("home") },
    { href: `/${locale}#services`, label: t("services") },
    { href: `/${locale}#gallery`, label: t("gallery") },
    { href: `/${locale}#team`, label: t("team") },
    { href: `/${locale}#contact`, label: t("contact") },
  ];

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#1a3a2a]/95 backdrop-blur-md shadow-lg shadow-black/10"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto max-w-7xl px-6 lg:px-12 flex items-center justify-between h-20">
        {/* Logo */}
        <Link href={`/${locale}`} className="flex items-center gap-3 group">
          <div className="relative w-10 h-10">
            <svg viewBox="0 0 100 100" className="w-full h-full">
              {/* Fingerprint circle */}
              <circle cx="50" cy="50" r="22" fill="none" stroke="#c4a96d" strokeWidth="2.5" opacity="0.6"/>
              <circle cx="50" cy="50" r="16" fill="none" stroke="#c4a96d" strokeWidth="2" opacity="0.4"/>
              <circle cx="50" cy="50" r="10" fill="none" stroke="#c4a96d" strokeWidth="1.5" opacity="0.3"/>
              <circle cx="50" cy="50" r="4" fill="#c4a96d" opacity="0.8"/>
            </svg>
          </div>
          <div>
            <span className="text-[#ede0c8] font-serif text-2xl font-light tracking-wide group-hover:text-[#c4a96d] transition-colors duration-300">
              athr
            </span>
            <span className="block text-[#ede0c8]/60 text-[9px] tracking-[0.2em] uppercase font-light">
              dental clinic
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <ul className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="text-[#ede0c8]/80 hover:text-[#ede0c8] text-sm tracking-wider transition-colors duration-200 underline-anim"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Right actions */}
        <div className="hidden lg:flex items-center gap-4">
          {/* Language switcher */}
          <Link
            href={otherLocalePath}
            className="text-[#ede0c8]/60 hover:text-[#c4a96d] text-sm tracking-widest uppercase transition-colors duration-200 font-light"
          >
            {otherLocale === "ar" ? "عربي" : "EN"}
          </Link>

          {/* CTA */}
          <Link
            href={`/${locale}#contact`}
            className="px-6 py-2.5 bg-[#c4a96d] hover:bg-[#d4bc8a] text-[#1a3a2a] text-sm font-medium tracking-wide rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-[#c4a96d]/20 hover:-translate-y-0.5"
          >
            {t("book")}
          </Link>
        </div>

        {/* Mobile menu toggle */}
        <button
          className="lg:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <motion.span
            animate={menuOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
            className="block w-6 h-0.5 bg-[#ede0c8] origin-center transition-all"
          />
          <motion.span
            animate={menuOpen ? { opacity: 0 } : { opacity: 1 }}
            className="block w-6 h-0.5 bg-[#ede0c8]"
          />
          <motion.span
            animate={menuOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
            className="block w-6 h-0.5 bg-[#ede0c8] origin-center transition-all"
          />
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-[#1a3a2a]/98 backdrop-blur-md border-t border-[#ede0c8]/10"
          >
            <ul className="px-6 py-6 flex flex-col gap-4">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="text-[#ede0c8]/80 hover:text-[#ede0c8] text-lg tracking-wide block py-1"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li className="pt-4 flex gap-4">
                <Link
                  href={`/${locale}#contact`}
                  onClick={() => setMenuOpen(false)}
                  className="flex-1 text-center px-6 py-3 bg-[#c4a96d] text-[#1a3a2a] text-sm font-medium rounded-full"
                >
                  {t("book")}
                </Link>
                <Link
                  href={otherLocalePath}
                  className="px-4 py-3 text-[#ede0c8]/60 text-sm uppercase tracking-widest"
                >
                  {otherLocale === "ar" ? "عربي" : "EN"}
                </Link>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
