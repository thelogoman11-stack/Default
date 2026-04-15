import type { Metadata } from "next";
import { Cormorant_Garamond, Inter, Noto_Sans_Arabic } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import "../globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/ui/WhatsAppButton";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const notoArabic = Noto_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-arabic",
  display: "swap",
});

const locales = ["en", "ar"];

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "hero" });

  return {
    title: {
      default: "Athr Dental Clinic | أثر لطب الأسنان",
      template: "%s | Athr Dental Clinic",
    },
    description:
      locale === "ar"
        ? "عيادة أثر لطب الأسنان — حيث يلتقي الفن بالدقة. تصميم الابتسامة، القشور، زراعة الأسنان، والتقويم في الرياض."
        : "Athr Dental Clinic — where artistry meets precision. Smile design, veneers, implants, and orthodontics in Riyadh.",
    keywords: ["dental clinic", "veneers", "smile design", "implants", "Riyadh", "أثر", "طب أسنان"],
    openGraph: {
      title: "Athr Dental Clinic",
      description: t("subheadline"),
      type: "website",
      locale: locale === "ar" ? "ar_SA" : "en_US",
      siteName: "Athr Dental Clinic",
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!locales.includes(locale)) {
    notFound();
  }

  const messages = await getMessages();
  const dir = locale === "ar" ? "rtl" : "ltr";

  const fontVars = `${cormorant.variable} ${inter.variable} ${notoArabic.variable}`;
  const bodyFont = locale === "ar" ? "font-[var(--font-arabic)]" : "font-[var(--font-inter)]";

  return (
    <html lang={locale} dir={dir} className={fontVars}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Dentist",
              name: "Athr Dental Clinic",
              url: "https://athrdental.com",
              telephone: "+96611000000",
              address: {
                "@type": "PostalAddress",
                addressLocality: "Riyadh",
                addressCountry: "SA",
              },
              openingHours: "Su-Th 09:00-21:00",
              priceRange: "$$$$",
            }),
          }}
        />
      </head>
      <body className={`${bodyFont} min-h-screen flex flex-col bg-[#f8f4ee] antialiased`}>
        <NextIntlClientProvider messages={messages}>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <WhatsAppButton />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
