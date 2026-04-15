"use client";

import Link from "next/link";
import { useTranslations, useLocale } from "next-intl";
import { motion } from "motion/react";

export default function Footer() {
  const t = useTranslations("footer");
  const locale = useLocale();

  return (
    <footer className="bg-[#122518] text-[#ede0c8]">
      {/* Top border accent */}
      <div className="h-px bg-gradient-to-r from-transparent via-[#c4a96d]/40 to-transparent" />

      <div className="mx-auto max-w-7xl px-6 lg:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <Link href={`/${locale}`} className="inline-block mb-4">
              <span className="font-serif text-3xl font-light text-[#ede0c8]">athr</span>
              <span className="block text-[9px] tracking-[0.2em] uppercase text-[#ede0c8]/50 mt-0.5">
                dental clinic
              </span>
            </Link>
            <p className="text-[#ede0c8]/60 text-sm leading-relaxed max-w-xs">
              {t("tagline")}
            </p>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xs tracking-[0.2em] uppercase text-[#c4a96d] mb-5 font-medium">
              Contact
            </h3>
            <ul className="space-y-3 text-[#ede0c8]/70 text-sm">
              <li>{t("address")}</li>
              <li>
                <a href={`tel:${t("phone")}`} className="hover:text-[#c4a96d] transition-colors">
                  {t("phone")}
                </a>
              </li>
              <li>
                <a href={`mailto:${t("email")}`} className="hover:text-[#c4a96d] transition-colors">
                  {t("email")}
                </a>
              </li>
              <li>{t("hours")}</li>
            </ul>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-xs tracking-[0.2em] uppercase text-[#c4a96d] mb-5 font-medium">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {[
                { href: `/${locale}#services`, label: locale === "ar" ? "خدماتنا" : "Services" },
                { href: `/${locale}#gallery`, label: locale === "ar" ? "المعرض" : "Gallery" },
                { href: `/${locale}#team`, label: locale === "ar" ? "فريقنا" : "Our Team" },
                { href: `/${locale}#contact`, label: locale === "ar" ? "احجز موعد" : "Book Appointment" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[#ede0c8]/70 hover:text-[#c4a96d] text-sm transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-6 border-t border-[#ede0c8]/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[#ede0c8]/40 text-xs">
            &copy; {new Date().getFullYear()} Athr Dental Clinic. {t("rights")}
          </p>
          <div className="flex gap-6">
            <Link href="#" className="text-[#ede0c8]/40 hover:text-[#ede0c8]/70 text-xs transition-colors">
              {t("links.privacy")}
            </Link>
            <Link href="#" className="text-[#ede0c8]/40 hover:text-[#ede0c8]/70 text-xs transition-colors">
              {t("links.terms")}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
