"use client";

import { useRef, useState, useCallback } from "react";
import { useTranslations, useLocale } from "next-intl";
import { motion } from "motion/react";

interface SlideData {
  before: string;
  after: string;
  label: string;
}

const slides: SlideData[] = [
  {
    before: "linear-gradient(135deg, #8B7355 0%, #A08060 100%)",
    after: "linear-gradient(135deg, #F5E6D3 0%, #FFFFFF 100%)",
    label: "Porcelain Veneers",
  },
  {
    before: "linear-gradient(135deg, #7A6545 0%, #9A7A55 100%)",
    after: "linear-gradient(135deg, #FFFAF5 0%, #FFFFFF 100%)",
    label: "Teeth Whitening",
  },
  {
    before: "linear-gradient(135deg, #6B5A40 0%, #8A7050 100%)",
    after: "linear-gradient(135deg, #F8F0E8 0%, #FFFFFF 100%)",
    label: "Smile Design",
  },
];

function SliderItem({ slide, isAr }: { slide: SlideData; isAr: boolean }) {
  const t = useTranslations("gallery");
  const containerRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(50);
  const [dragging, setDragging] = useState(false);

  const updatePosition = useCallback(
    (clientX: number) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      let pct = ((clientX - rect.left) / rect.width) * 100;
      if (isAr) pct = 100 - pct;
      pct = Math.max(5, Math.min(95, pct));
      setPosition(pct);
    },
    [isAr]
  );

  return (
    <div
      ref={containerRef}
      className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden cursor-ew-resize select-none touch-none"
      onMouseMove={(e) => dragging && updatePosition(e.clientX)}
      onMouseDown={() => setDragging(true)}
      onMouseUp={() => setDragging(false)}
      onMouseLeave={() => setDragging(false)}
      onTouchMove={(e) => updatePosition(e.touches[0].clientX)}
      onTouchStart={() => setDragging(true)}
      onTouchEnd={() => setDragging(false)}
    >
      {/* After (right side) */}
      <div
        className="absolute inset-0 flex items-center justify-center"
        style={{ background: slide.after }}
      >
        {/* Simulated teeth - after */}
        <div className="flex gap-1">
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className="bg-white rounded-t-full shadow-sm"
              style={{
                width: i === 0 || i === 7 ? 18 : i === 1 || i === 6 ? 22 : 26,
                height: i === 0 || i === 7 ? 36 : i === 1 || i === 6 ? 44 : 50,
              }}
            />
          ))}
        </div>
        <div className="absolute bottom-4 end-4 bg-white/80 backdrop-blur-sm text-[#1a3a2a] text-xs px-3 py-1 rounded-full font-medium">
          {t("after")}
        </div>
      </div>

      {/* Before (clipped left side) */}
      <div
        className="absolute inset-0 flex items-center justify-center overflow-hidden"
        style={{
          clipPath: isAr
            ? `inset(0 0 0 ${100 - position}%)`
            : `inset(0 ${100 - position}% 0 0)`,
        }}
      >
        <div className="absolute inset-0" style={{ background: slide.before }} />
        {/* Simulated teeth - before (yellowed) */}
        <div className="flex gap-1 relative z-10">
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className="rounded-t-full shadow-sm"
              style={{
                width: i === 0 || i === 7 ? 18 : i === 1 || i === 6 ? 22 : 26,
                height: i === 0 || i === 7 ? 36 : i === 1 || i === 6 ? 44 : 50,
                background: "#D4B896",
              }}
            />
          ))}
        </div>
        <div className="absolute bottom-4 start-4 bg-[#1a3a2a]/70 backdrop-blur-sm text-[#ede0c8] text-xs px-3 py-1 rounded-full font-medium">
          {t("before")}
        </div>
      </div>

      {/* Divider handle */}
      <div
        className="absolute top-0 bottom-0 w-px bg-white shadow-lg z-20 flex items-center justify-center pointer-events-none"
        style={{ left: `${position}%` }}
      >
        {/* Handle circle */}
        <div className="w-10 h-10 rounded-full bg-white shadow-xl flex items-center justify-center">
          <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#1a3a2a]">
            <path
              d="M8 5l-4 7 4 7M16 5l4 7-4 7"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}

export default function BeforeAfterSlider() {
  const t = useTranslations("gallery");
  const locale = useLocale();
  const isAr = locale === "ar";

  return (
    <section id="gallery" className="py-32 bg-[#1a3a2a] relative overflow-hidden">
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#c4a96d]/30 to-transparent" />

      {/* Background pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `radial-gradient(circle, #ede0c8 1px, transparent 1px)`,
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 mb-5">
            <div className="w-8 h-px bg-[#c4a96d]" />
            <span className="text-[#c4a96d] text-xs tracking-[0.3em] uppercase font-medium">
              {isAr ? "المعرض" : "Gallery"}
            </span>
            <div className="w-8 h-px bg-[#c4a96d]" />
          </div>
          <h2 className="font-serif text-5xl lg:text-6xl font-light text-[#ede0c8] mb-5">
            {t("title")}
          </h2>
          <p className="text-[#ede0c8]/50 text-lg">{t("subtitle")}</p>
        </motion.div>

        {/* Sliders grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {slides.map((slide, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
            >
              <SliderItem slide={slide} isAr={isAr} />
              <p className="text-center text-[#ede0c8]/50 text-sm mt-3 tracking-wide">
                {isAr
                  ? slide.label === "Porcelain Veneers"
                    ? "قشور البورسلين"
                    : slide.label === "Teeth Whitening"
                    ? "تبييض الأسنان"
                    : "تصميم الابتسامة"
                  : slide.label}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Drag hint */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center text-[#ede0c8]/30 text-xs tracking-[0.2em] uppercase mt-8"
        >
          {isAr ? "اسحب للمقارنة" : "Drag to compare"}
        </motion.p>
      </div>
    </section>
  );
}
