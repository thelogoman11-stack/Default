"use client";

import { useTranslations, useLocale } from "next-intl";
import { motion } from "motion/react";

export default function TeamSection() {
  const t = useTranslations("team");
  const locale = useLocale();

  const members = t.raw("members") as Array<{
    name: string;
    specialty: string;
    credentials: string;
  }>;

  const avatarColors = [
    "from-[#1a3a2a] to-[#2d5240]",
    "from-[#2d5240] to-[#3d6b52]",
    "from-[#122518] to-[#1a3a2a]",
  ];

  return (
    <section id="team" className="py-32 bg-[#1a3a2a] relative overflow-hidden">
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#c4a96d]/30 to-transparent" />

      {/* Background circles */}
      <div className="absolute -bottom-40 -start-40 w-96 h-96 rounded-full bg-[#2d5240]/30 blur-3xl" />
      <div className="absolute -top-20 -end-20 w-64 h-64 rounded-full bg-[#c4a96d]/5 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-12">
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
              {locale === "ar" ? "فريقنا" : "Our Experts"}
            </span>
            <div className="w-8 h-px bg-[#c4a96d]" />
          </div>
          <h2 className="font-serif text-5xl lg:text-6xl font-light text-[#ede0c8] mb-5">
            {t("title")}
          </h2>
          <p className="text-[#ede0c8]/50 text-lg max-w-xl mx-auto">{t("subtitle")}</p>
        </motion.div>

        {/* Team grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {members.map((member, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="group relative bg-[#122518]/50 backdrop-blur-sm border border-[#ede0c8]/10 rounded-2xl p-8 hover:border-[#c4a96d]/30 transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl hover:shadow-[#c4a96d]/5"
            >
              {/* Avatar */}
              <div className={`w-20 h-20 rounded-full bg-gradient-to-br ${avatarColors[i]} flex items-center justify-center mb-6 text-[#ede0c8] text-2xl font-serif font-light`}>
                {member.name.split(" ").slice(-1)[0][0]}
              </div>

              {/* Gold accent line */}
              <div className="w-8 h-0.5 bg-[#c4a96d] mb-4 group-hover:w-12 transition-all duration-300" />

              <h3 className="font-serif text-xl text-[#ede0c8] font-light mb-2">{member.name}</h3>
              <p className="text-[#c4a96d] text-sm mb-4">{member.specialty}</p>
              <p className="text-[#ede0c8]/40 text-xs leading-relaxed">{member.credentials}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
