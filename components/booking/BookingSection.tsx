import { getTranslations } from "next-intl/server";
import BookingForm from "./BookingForm";

export default async function BookingSection() {
  const t = await getTranslations("booking");

  return (
    <section id="contact" className="py-32 bg-[#f8f4ee] relative overflow-hidden">
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#c4a96d]/30 to-transparent" />
      <div className="absolute -bottom-40 -end-40 w-96 h-96 rounded-full bg-[#1a3a2a]/5 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Copy */}
          <div>
            <div className="inline-flex items-center gap-2 mb-5">
              <div className="w-8 h-px bg-[#c4a96d]" />
              <span className="text-[#c4a96d] text-xs tracking-[0.3em] uppercase font-medium">
                Appointment
              </span>
              <div className="w-8 h-px bg-[#c4a96d]" />
            </div>
            <h2 className="font-serif text-5xl lg:text-6xl font-light text-[#1a3a2a] mb-6 leading-tight">
              {t("title")}
            </h2>
            <p className="text-[#1a3a2a]/60 text-lg leading-relaxed mb-10">
              {t("subtitle")}
            </p>

            {/* Why choose us points */}
            <ul className="space-y-4">
              {[
                { en: "Free initial consultation", ar: "استشارة أولية مجانية" },
                { en: "Flexible appointment times", ar: "أوقات مرنة للمواعيد" },
                { en: "Certified specialists only", ar: "متخصصون معتمدون فقط" },
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#c4a96d]/20 flex items-center justify-center flex-shrink-0">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#c4a96d]" />
                  </div>
                  <span className="text-[#1a3a2a]/70 text-sm">{item.en}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: Form */}
          <div className="bg-white rounded-3xl shadow-xl shadow-[#1a3a2a]/5 p-8 lg:p-10">
            <BookingForm />
          </div>
        </div>
      </div>
    </section>
  );
}
