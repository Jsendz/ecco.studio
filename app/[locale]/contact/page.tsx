import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ContactForm } from "@/components/contact/ContactForm";
import { AnimatedLine } from "@/components/ui/AnimatedText";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("ContactPage");
  return {
    title: "Contact",
    description: t("intro"),
  };
}

const details = [
  { label: "Email", value: "info@ecco.studio", href: "mailto:info@ecco.studio" },
  { label: "Instagram", value: "@eccostudio", href: "#" },
  { label: "Behance", value: "behance.net/eccostudio", href: "#" },
  { label: "LinkedIn", value: "linkedin.com/in/eccostudio", href: "#" },
];

export default async function ContactPage() {
  const t = await getTranslations("ContactPage");

  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <section className="px-6 md:px-10 lg:px-14 pt-36 pb-20 border-b border-border">
          <p className="text-xs uppercase tracking-widest text-muted mb-6">{t("getInTouch")}</p>
          <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-[9rem] font-bold tracking-tight leading-[0.85] mb-8">
            <AnimatedLine>{t("heading1")}</AnimatedLine>
            <AnimatedLine delay={0.08}>{t("heading2")}</AnimatedLine>
          </h1>
          <p className="text-base text-muted max-w-lg leading-relaxed">{t("intro")}</p>
        </section>

        {/* Form + details */}
        <section className="px-6 md:px-10 lg:px-14 py-20 md:py-28 grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-16 lg:gap-24">
          <div>
            <p className="text-xs uppercase tracking-widest text-muted mb-10">{t("sendMessage")}</p>
            <ContactForm />
          </div>

          <div>
            <p className="text-xs uppercase tracking-widest text-muted mb-8">{t("contactDetails")}</p>
            <div className="space-y-6">
              {details.map(({ label, value, href }) => (
                <div key={label}>
                  <p className="text-[10px] uppercase tracking-widest text-muted mb-1">{label}</p>
                  <a href={href} className="text-sm font-medium hover:text-muted transition-colors">
                    {value}
                  </a>
                </div>
              ))}
            </div>

            <div className="mt-14 pt-10 border-t border-border">
              <p className="text-xs uppercase tracking-widest text-muted mb-3">{t("responseTime")}</p>
              <p className="text-sm text-muted leading-relaxed">{t("responseTimeValue")}</p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
