"use client";

import { useTranslations, useLocale } from "next-intl";
import { motion } from "motion/react";
import { useState } from "react";

const serviceIcons = {
  smile_design: (
    <svg viewBox="0 0 48 48" fill="none" className="w-8 h-8">
      <circle cx="24" cy="24" r="18" stroke="currentColor" strokeWidth="1.5"/>
      <path d="M16 27s2 5 8 5 8-5 8-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      <circle cx="19" cy="21" r="2" fill="currentColor"/>
      <circle cx="29" cy="21" r="2" fill="currentColor"/>
    </svg>
  ),
  veneers: (
    <svg viewBox="0 0 48 48" fill="none" className="w-8 h-8">
      <rect x="10" y="12" width="28" height="24" rx="8" stroke="currentColor" strokeWidth="1.5"/>
      <path d="M18 12v6M24 12v8M30 12v6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  ),
  whitening: (
    <svg viewBox="0 0 48 48" fill="none" className="w-8 h-8">
      <path d="M24 6l2.5 8h8.5l-6.8 5 2.5 8L24 22l-6.7 5 2.5-8L13 14h8.5L24 6z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
      <circle cx="24" cy="38" r="3" stroke="currentColor" strokeWidth="1.5"/>
    </svg>
  ),
  implants: (
    <svg viewBox="0 0 48 48" fill="none" className="w-8 h-8">
      <path d="M24 8v32M17 15h14M17 22h14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      <circle cx="24" cy="38" r="5" stroke="currentColor" strokeWidth="1.5"/>
    </svg>
  ),
  crowns: (
    <svg viewBox="0 0 48 48" fill="none" className="w-8 h-8">
      <path d="M10 34V18l7 10 7-16 7 16 7-10v16H10z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
    </svg>
  ),
  orthodontics: (
    <svg viewBox="0 0 48 48" fill="none" className="w-8 h-8">
      <path d="M8 24h32" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      <circle cx="14" cy="24" r="4" stroke="currentColor" strokeWidth="1.5"/>
      <circle cx="24" cy="24" r="4" stroke="currentColor" strokeWidth="1.5"/>
      <circle cx="34" cy="24" r="4" stroke="currentColor" strokeWidth="1.5"/>
    </svg>
  ),
};

type ServiceKey = keyof typeof serviceIcons;
const serviceKeys: ServiceKey[] = ["smile_design", "veneers", "whitening", "implants", "crowns", "orthodontics"];

export default function ServicesSection() {
  const t = useTranslations("services");
  const locale = useLocale();
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.1 } },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] },
    },
  };

  return (
    <section id="services" className="py-32 bg-[#f8f4ee] relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#c4a96d]/30 to-transparent" />
      <div className="absolute -top-40 -start-40 w-80 h-80 rounded-full bg-[#1a3a2a]/5 blur-3xl" />

      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 mb-5">
            <div className="w-8 h-px bg-[#c4a96d]" />
            <span className="text-[#c4a96d] text-xs tracking-[0.3em] uppercase font-medium">
              {locale === "ar" ? "ما نقدمه" : "What We Offer"}
            </span>
            <div className="w-8 h-px bg-[#c4a96d]" />
          </div>
          <h2 className="font-serif text-5xl lg:text-6xl font-light text-[#1a3a2a] mb-5">
            {t("title")}
          </h2>
          <p className="text-[#1a3a2a]/60 max-w-xl mx-auto text-lg leading-relaxed">
            {t("subtitle")}
          </p>
        </motion.div>

        {/* Services grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {serviceKeys.map((key, index) => (
            <motion.div
              key={key}
              variants={cardVariants}
              onHoverStart={() => setHoveredIndex(index)}
              onHoverEnd={() => setHoveredIndex(null)}
              className="group relative bg-white rounded-2xl p-8 cursor-default overflow-hidden transition-all duration-500 hover:shadow-2xl hover:shadow-[#1a3a2a]/10 hover:-translate-y-1"
            >
              {/* Hover fill */}
              <motion.div
                animate={hoveredIndex === index ? { scaleX: 1 } : { scaleX: 0 }}
                initial={{ scaleX: 0 }}
                transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="absolute inset-0 bg-[#1a3a2a] origin-left rounded-2xl"
              />

              {/* Content */}
              <div className="relative z-10">
                <motion.div
                  animate={hoveredIndex === index ? { color: "#c4a96d" } : { color: "#1a3a2a" }}
                  className="mb-6"
                >
                  {serviceIcons[key]}
                </motion.div>

                <motion.h3
                  animate={hoveredIndex === index ? { color: "#ede0c8" } : { color: "#1a3a2a" }}
                  className="font-serif text-xl font-medium mb-3"
                >
                  {t(`items.${key}.name`)}
                </motion.h3>

                <motion.p
                  animate={hoveredIndex === index ? { color: "#ede0c8cc" } : { color: "#1a3a2a99" }}
                  className="text-sm leading-relaxed"
                >
                  {t(`items.${key}.desc`)}
                </motion.p>

                {/* Arrow */}
                <motion.div
                  animate={
                    hoveredIndex === index
                      ? { opacity: 1, x: 0, color: "#c4a96d" }
                      : { opacity: 0, x: -10, color: "#1a3a2a" }
                  }
                  transition={{ duration: 0.3 }}
                  className="mt-6 text-sm font-medium flex items-center gap-2"
                >
                  {locale === "ar" ? "اعرف المزيد" : "Learn more"} →
                </motion.div>
              </div>

              {/* Corner accent */}
              <div className="absolute top-6 end-6 w-8 h-8 border-t border-e border-[#c4a96d]/20 group-hover:border-[#c4a96d]/40 transition-colors rounded-sm" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
