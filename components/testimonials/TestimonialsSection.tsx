"use client";

import { useRef, useEffect } from "react";
import { useTranslations, useLocale } from "next-intl";
import { motion } from "motion/react";

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {[...Array(5)].map((_, i) => (
        <svg
          key={i}
          viewBox="0 0 16 16"
          fill={i < rating ? "#c4a96d" : "none"}
          stroke="#c4a96d"
          className="w-3.5 h-3.5"
        >
          <path d="M8 1l1.8 3.6L14 5.3l-3 2.9.7 4.1L8 10.4l-3.7 1.9.7-4.1-3-2.9 4.2-.7L8 1z" />
        </svg>
      ))}
    </div>
  );
}

export default function TestimonialsSection() {
  const t = useTranslations("testimonials");
  const locale = useLocale();
  const trackRef = useRef<HTMLDivElement>(null);

  const items = t.raw("items") as Array<{
    name: string;
    role: string;
    quote: string;
    rating: number;
  }>;

  // Duplicate for seamless loop
  const doubled = [...items, ...items];

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let raf: number;
    let offset = 0;
    const speed = 0.4;

    const animate = () => {
      offset += speed;
      const singleWidth = track.scrollWidth / 2;
      if (offset >= singleWidth) offset = 0;
      track.style.transform = `translateX(-${offset}px)`;
      raf = requestAnimationFrame(animate);
    };

    raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <section className="py-32 bg-[#f8f4ee] overflow-hidden relative">
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#c4a96d]/30 to-transparent" />

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7 }}
        className="text-center mb-16 px-6"
      >
        <div className="inline-flex items-center gap-2 mb-5">
          <div className="w-8 h-px bg-[#c4a96d]" />
          <span className="text-[#c4a96d] text-xs tracking-[0.3em] uppercase font-medium">
            {locale === "ar" ? "آراء مرضانا" : "Patient Stories"}
          </span>
          <div className="w-8 h-px bg-[#c4a96d]" />
        </div>
        <h2 className="font-serif text-5xl lg:text-6xl font-light text-[#1a3a2a] mb-5">
          {t("title")}
        </h2>
        <p className="text-[#1a3a2a]/60 text-lg">{t("subtitle")}</p>
      </motion.div>

      {/* Scrolling track */}
      <div className="relative">
        {/* Fade edges */}
        <div className="absolute inset-y-0 start-0 w-32 bg-gradient-to-e from-[#f8f4ee] to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 end-0 w-32 bg-gradient-to-s from-[#f8f4ee] to-transparent z-10 pointer-events-none" />

        <div className="overflow-hidden">
          <div ref={trackRef} className="flex gap-6 w-max">
            {doubled.map((item, i) => (
              <div
                key={i}
                className="w-80 flex-shrink-0 bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow duration-300"
              >
                <StarRating rating={item.rating} />
                <p className="text-[#1a3a2a]/70 text-sm leading-relaxed mt-4 mb-6 line-clamp-4">
                  &ldquo;{item.quote}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  {/* Avatar placeholder */}
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#1a3a2a] to-[#2d5240] flex items-center justify-center text-[#ede0c8] text-sm font-medium">
                    {item.name[0]}
                  </div>
                  <div>
                    <div className="text-[#1a3a2a] text-sm font-medium">{item.name}</div>
                    <div className="text-[#1a3a2a]/40 text-xs">{item.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
