import { getTranslations } from "next-intl/server";
import HeroSection from "@/components/hero/HeroSection";
import ServicesSection from "@/components/services/ServicesSection";
import BeforeAfterSlider from "@/components/gallery/BeforeAfterSlider";
import TestimonialsSection from "@/components/testimonials/TestimonialsSection";
import TeamSection from "@/components/team/TeamSection";
import BookingSection from "@/components/booking/BookingSection";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "hero" });

  return (
    <>
      <HeroSection />
      <ServicesSection />
      <BeforeAfterSlider />
      <TestimonialsSection />
      <TeamSection />
      <BookingSection />
    </>
  );
}
