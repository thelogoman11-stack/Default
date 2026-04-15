"use client";

import { useRef } from "react";
import Link from "next/link";
import { useTranslations, useLocale } from "next-intl";
import { motion, useScroll, useTransform } from "motion/react";

const words1 = ["Your", "Smile,"];
const words1Ar = ["ابتسامتك،"];
const words2 = ["Our", "Masterpiece"];
const words2Ar = ["تحفتنا", "الفنية"];

function FingerprintSVG({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Fingerprint rings */}
      <circle cx="100" cy="100" r="88" stroke="#c4a96d" strokeWidth="1.5" strokeOpacity="0.2" />
      <circle cx="100" cy="100" r="72" stroke="#c4a96d" strokeWidth="1.5" strokeOpacity="0.25" />
      <circle cx="100" cy="100" r="56" stroke="#c4a96d" strokeWidth="1.5" strokeOpacity="0.3" />
      <circle cx="100" cy="100" r="40" stroke="#c4a96d" strokeWidth="2" strokeOpacity="0.35" />
      <circle cx="100" cy="100" r="26" stroke="#c4a96d" strokeWidth="2" strokeOpacity="0.45" />
      <circle cx="100" cy="100" r="14" stroke="#c4a96d" strokeWidth="2" strokeOpacity="0.55" />
      <circle cx="100" cy="100" r="5" fill="#c4a96d" fillOpacity="0.8" />
      {/* Small gaps to simulate fingerprint */}
      <path d="M100 12 A88 88 0 0 1 188 100" stroke="#122518" strokeWidth="3" />
      <path d="M100 28 A72 72 0 0 0 28 100" stroke="#122518" strokeWidth="3" />
      <path d="M100 44 A56 56 0 0 1 156 100" stroke="#122518" strokeWidth="3" />
    </svg>
  );
}

export default function HeroSection() {
  const t = useTranslations("hero");
  const locale = useLocale();
  const isAr = locale === "ar";
  const heroRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  const h1Words = isAr ? words1Ar : words1;
  const h2Words = isAr ? words2Ar : words2;

  const containerVariants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.12, delayChildren: 0.4 },
    },
  };

  const wordVariants = {
    hidden: { y: 60, opacity: 0, filter: "blur(8px)" },
    visible: {
      y: 0,
      opacity: 1,
      filter: "blur(0px)",
      transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] },
    },
  };

  const fadeUp = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] },
    },
  };

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#1a3a2a]"
    >
      {/* Parallax background pattern */}
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 z-0"
      >
        {/* Radial gradient */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_40%,#2d5240_0%,#1a3a2a_50%,#122518_100%)]" />

        {/* Grid lines */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: `
              linear-gradient(to right, #ede0c8 1px, transparent 1px),
              linear-gradient(to bottom, #ede0c8 1px, transparent 1px)
            `,
            backgroundSize: "80px 80px",
          }}
        />

        {/* Large fingerprint watermark */}
        <div className="absolute -bottom-20 -end-20 w-[600px] h-[600px] opacity-[0.06]">
          <FingerprintSVG className="w-full h-full" />
        </div>
      </motion.div>

      {/* Content */}
      <motion.div
        style={{ y: contentY, opacity }}
        className="relative z-10 mx-auto max-w-6xl px-6 lg:px-12 text-center"
      >
        {/* Tagline chip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="inline-flex items-center gap-2 mb-8"
        >
          <div className="w-8 h-px bg-[#c4a96d]" />
          <span className="text-[#c4a96d] text-xs tracking-[0.3em] uppercase font-medium">
            {t("tagline")}
          </span>
          <div className="w-8 h-px bg-[#c4a96d]" />
        </motion.div>

        {/* Main headline */}
        <div className="overflow-hidden mb-2">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-wrap justify-center gap-x-4 gap-y-0"
          >
            {h1Words.map((word, i) => (
              <motion.span
                key={i}
                variants={wordVariants}
                className="font-serif text-[clamp(3.5rem,10vw,8rem)] font-light leading-none text-[#ede0c8] tracking-tight"
              >
                {word}
              </motion.span>
            ))}
          </motion.div>
        </div>

        <div className="overflow-hidden mb-10">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-wrap justify-center gap-x-4 gap-y-0"
          >
            {h2Words.map((word, i) => (
              <motion.span
                key={i}
                variants={wordVariants}
                className={`font-serif text-[clamp(3.5rem,10vw,8rem)] font-light leading-none tracking-tight ${
                  i === h2Words.length - 1 ? "text-gradient" : "text-[#ede0c8]"
                }`}
              >
                {word}
              </motion.span>
            ))}
          </motion.div>
        </div>

        {/* Subheadline */}
        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.9 }}
          className="max-w-xl mx-auto text-[#ede0c8]/60 text-lg leading-relaxed mb-12"
        >
          {t("subheadline")}
        </motion.p>

        {/* CTAs */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{ delay: 1.1 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link
            href="#contact"
            className="group px-8 py-4 bg-[#c4a96d] hover:bg-[#d4bc8a] text-[#1a3a2a] text-sm font-medium tracking-wide rounded-full transition-all duration-300 hover:shadow-2xl hover:shadow-[#c4a96d]/20 hover:-translate-y-1 flex items-center gap-2"
          >
            {t("cta_book")}
            <motion.span
              animate={{ x: [0, 4, 0] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
            >
              →
            </motion.span>
          </Link>
          <Link
            href="#services"
            className="px-8 py-4 border border-[#ede0c8]/30 hover:border-[#ede0c8]/60 text-[#ede0c8]/80 hover:text-[#ede0c8] text-sm font-medium tracking-wide rounded-full transition-all duration-300 hover:-translate-y-1 backdrop-blur-sm"
          >
            {t("cta_services")}
          </Link>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4, duration: 0.7 }}
          className="mt-20 flex flex-col sm:flex-row items-center justify-center gap-8 sm:gap-16"
        >
          {[
            { num: "5,000+", label: isAr ? "مريض سعيد" : "Happy Patients" },
            { num: "15+", label: isAr ? "سنة خبرة" : "Years Experience" },
            { num: "99%", label: isAr ? "رضا المرضى" : "Satisfaction Rate" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-serif text-4xl font-light text-[#c4a96d]">{stat.num}</div>
              <div className="text-[#ede0c8]/50 text-xs tracking-wider uppercase mt-1">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
      >
        <span className="text-[#ede0c8]/30 text-[10px] tracking-[0.25em] uppercase">{t("scroll")}</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          className="w-px h-12 bg-gradient-to-b from-[#ede0c8]/30 to-transparent"
        />
      </motion.div>
    </section>
  );
}
