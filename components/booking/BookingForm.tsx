"use client";

import { useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import { motion, AnimatePresence } from "motion/react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const schema = z.object({
  service: z.string().min(1),
  date: z.string().min(1),
  time: z.string().min(1),
  name: z.string().min(2),
  phone: z.string().min(8),
  email: z.string().email(),
  notes: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

const SERVICES = [
  "smile_design",
  "veneers",
  "whitening",
  "implants",
  "crowns",
  "orthodontics",
] as const;

const TIME_SLOTS = [
  "09:00", "10:00", "11:00",
  "13:00", "14:00", "15:00", "16:00",
  "17:00", "18:00",
];

function StepIndicator({ current, total }: { current: number; total: number }) {
  return (
    <div className="flex items-center justify-center gap-2 mb-10">
      {[...Array(total)].map((_, i) => (
        <div key={i} className="flex items-center gap-2">
          <motion.div
            animate={
              i < current
                ? { backgroundColor: "#c4a96d", scale: 1 }
                : i === current
                ? { backgroundColor: "#1a3a2a", scale: 1.1 }
                : { backgroundColor: "#e5e7eb", scale: 1 }
            }
            className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium"
          >
            {i < current ? (
              <svg viewBox="0 0 16 16" className="w-4 h-4 text-[#1a3a2a]">
                <path d="M3 8l3.5 3.5L13 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none"/>
              </svg>
            ) : (
              <span className={i === current ? "text-[#ede0c8]" : "text-gray-400"}>
                {i + 1}
              </span>
            )}
          </motion.div>
          {i < total - 1 && (
            <motion.div
              animate={{ backgroundColor: i < current ? "#c4a96d" : "#e5e7eb" }}
              className="w-12 h-px"
            />
          )}
        </div>
      ))}
    </div>
  );
}

export default function BookingForm() {
  const t = useTranslations("booking");
  const servicesT = useTranslations("services.items");
  const locale = useLocale();
  const [step, setStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const { register, handleSubmit, watch, setValue, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const selectedService = watch("service");
  const selectedDate = watch("date");
  const selectedTime = watch("time");

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setLoading(false);
    setSubmitted(true);
  };

  // Generate available dates (next 14 days)
  const dates = Array.from({ length: 14 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i + 1);
    // Skip Fridays (5) and Saturdays (6) for Gulf market
    if (d.getDay() === 5 || d.getDay() === 6) return null;
    return d;
  }).filter(Boolean) as Date[];

  const steps = [
    { label: t("step1"), icon: "◆" },
    { label: t("step2"), icon: "◈" },
    { label: t("step3"), icon: "◉" },
  ];

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center py-12"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", delay: 0.2 }}
          className="w-20 h-20 rounded-full bg-[#c4a96d]/20 flex items-center justify-center mx-auto mb-6"
        >
          <svg viewBox="0 0 32 32" className="w-10 h-10 text-[#c4a96d]">
            <path d="M6 16l6 6L26 8" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
          </svg>
        </motion.div>
        <h3 className="font-serif text-2xl text-[#1a3a2a] mb-3">{t("success_title")}</h3>
        <p className="text-[#1a3a2a]/60">{t("success_message")}</p>
      </motion.div>
    );
  }

  return (
    <div>
      <StepIndicator current={step} total={3} />

      <form onSubmit={handleSubmit(onSubmit)}>
        <AnimatePresence mode="wait">
          {/* Step 1: Service */}
          {step === 0 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.3 }}
            >
              <p className="text-[#1a3a2a]/60 text-sm mb-6 text-center">{t("step1")}</p>
              <div className="grid grid-cols-2 gap-3">
                {SERVICES.map((svc) => (
                  <button
                    key={svc}
                    type="button"
                    onClick={() => setValue("service", svc)}
                    className={`p-4 rounded-xl border-2 text-sm text-start transition-all duration-200 ${
                      selectedService === svc
                        ? "border-[#1a3a2a] bg-[#1a3a2a] text-[#ede0c8]"
                        : "border-[#e5e7eb] hover:border-[#1a3a2a]/30 text-[#1a3a2a]"
                    }`}
                  >
                    {servicesT(`${svc}.name`)}
                  </button>
                ))}
              </div>
              <button
                type="button"
                disabled={!selectedService}
                onClick={() => setStep(1)}
                className="w-full mt-8 py-3.5 bg-[#1a3a2a] hover:bg-[#2d5240] disabled:bg-gray-200 disabled:text-gray-400 text-[#ede0c8] rounded-full text-sm font-medium transition-all duration-200"
              >
                {locale === "ar" ? "التالي ←" : "Next →"}
              </button>
            </motion.div>
          )}

          {/* Step 2: Date & Time */}
          {step === 1 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.3 }}
            >
              <p className="text-[#1a3a2a]/60 text-sm mb-4 text-center">{t("step2")}</p>

              {/* Date picker */}
              <div className="mb-6">
                <label className="block text-[#1a3a2a] text-xs tracking-wider uppercase mb-3 font-medium">
                  {t("select_date")}
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {dates.map((d) => {
                    const iso = d.toISOString().split("T")[0];
                    const day = d.toLocaleDateString(locale === "ar" ? "ar-SA" : "en-US", { weekday: "short" });
                    const num = d.getDate();
                    return (
                      <button
                        key={iso}
                        type="button"
                        onClick={() => setValue("date", iso)}
                        className={`p-2 rounded-lg text-center transition-all text-xs ${
                          selectedDate === iso
                            ? "bg-[#1a3a2a] text-[#ede0c8]"
                            : "bg-gray-50 hover:bg-gray-100 text-[#1a3a2a]"
                        }`}
                      >
                        <div className="font-medium">{num}</div>
                        <div className="opacity-60">{day}</div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Time slots */}
              {selectedDate && (
                <div className="mb-6">
                  <label className="block text-[#1a3a2a] text-xs tracking-wider uppercase mb-3 font-medium">
                    {t("select_time")}
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {TIME_SLOTS.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setValue("time", slot)}
                        className={`py-2.5 rounded-lg text-sm transition-all ${
                          selectedTime === slot
                            ? "bg-[#1a3a2a] text-[#ede0c8]"
                            : "bg-gray-50 hover:bg-gray-100 text-[#1a3a2a]"
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setStep(0)}
                  className="flex-1 py-3.5 border border-gray-200 hover:border-gray-300 text-[#1a3a2a] rounded-full text-sm transition-all"
                >
                  {locale === "ar" ? "→ السابق" : "← Back"}
                </button>
                <button
                  type="button"
                  disabled={!selectedDate || !selectedTime}
                  onClick={() => setStep(2)}
                  className="flex-1 py-3.5 bg-[#1a3a2a] hover:bg-[#2d5240] disabled:bg-gray-200 disabled:text-gray-400 text-[#ede0c8] rounded-full text-sm font-medium transition-all"
                >
                  {locale === "ar" ? "التالي ←" : "Next →"}
                </button>
              </div>
            </motion.div>
          )}

          {/* Step 3: Details */}
          {step === 2 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.3 }}
            >
              <p className="text-[#1a3a2a]/60 text-sm mb-6 text-center">{t("step3")}</p>

              <div className="space-y-4">
                {(
                  [
                    { field: "name", label: t("name"), type: "text" },
                    { field: "phone", label: t("phone"), type: "tel" },
                    { field: "email", label: t("email"), type: "email" },
                  ] as const
                ).map(({ field, label, type }) => (
                  <div key={field}>
                    <label className="block text-[#1a3a2a] text-xs tracking-wider uppercase mb-1.5 font-medium">
                      {label}
                    </label>
                    <input
                      {...register(field)}
                      type={type}
                      className={`w-full px-4 py-3 rounded-xl border text-[#1a3a2a] text-sm outline-none transition-all focus:ring-2 focus:ring-[#1a3a2a]/20 ${
                        errors[field]
                          ? "border-red-300 bg-red-50"
                          : "border-gray-200 bg-gray-50 focus:border-[#1a3a2a]"
                      }`}
                    />
                  </div>
                ))}

                <div>
                  <label className="block text-[#1a3a2a] text-xs tracking-wider uppercase mb-1.5 font-medium">
                    {t("notes")}
                  </label>
                  <textarea
                    {...register("notes")}
                    rows={3}
                    placeholder={t("notes_placeholder")}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-[#1a3a2a] text-sm outline-none focus:border-[#1a3a2a] focus:ring-2 focus:ring-[#1a3a2a]/20 transition-all resize-none"
                  />
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="flex-1 py-3.5 border border-gray-200 hover:border-gray-300 text-[#1a3a2a] rounded-full text-sm transition-all"
                >
                  {locale === "ar" ? "→ السابق" : "← Back"}
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 py-3.5 bg-[#c4a96d] hover:bg-[#d4bc8a] disabled:bg-gray-200 text-[#1a3a2a] rounded-full text-sm font-medium transition-all flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                      className="w-4 h-4 border-2 border-[#1a3a2a]/30 border-t-[#1a3a2a] rounded-full"
                    />
                  ) : (
                    t("submit")
                  )}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </form>
    </div>
  );
}
