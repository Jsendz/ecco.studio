"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Marquee } from "@/components/ui/Marquee";

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

const ticker = ["ECCO® STUDIO", "Video Editing", "Photo Editing", "Content Creation", "Graphic Design"];

export function Footer() {
  const t = useTranslations("Footer");
  const tLinks = useTranslations("NavLinks");

  const navLinks = [
    { label: tLinks("home"), href: "/" as const },
    { label: tLinks("projects"), href: "/projects" as const },
    { label: tLinks("contact"), href: "/contact" as const },
  ];

  const services = [
    t("videoEditing"),
    t("photoEditing"),
    t("contentCreation"),
    t("graphicDesign"),
  ];

  const legalLinks = [
    { label: t("terms"), href: "#" },
    { label: t("privacy"), href: "#" },
  ];

  return (
    <footer className="border-t border-border bg-background">
      {/* CTA row */}
      <div className="px-6 md:px-10 lg:px-14 py-20 md:py-28 border-b border-border">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-10">
          <div className="max-w-2xl">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease }}
              className="text-xs uppercase tracking-widest text-muted mb-5"
            >
              {t("cta")}
            </motion.p>
            <div className="overflow-hidden">
              <motion.h2
                initial={{ y: "100%" }}
                whileInView={{ y: "0%" }}
                viewport={{ once: true }}
                transition={{ duration: 0.75, ease, delay: 0.05 }}
                className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[0.9] whitespace-pre-line"
              >
                {t("heading")}
              </motion.h2>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease, delay: 0.15 }}
            className="flex flex-col gap-4"
          >
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 bg-foreground text-background px-8 py-4 text-sm font-semibold hover:opacity-80 transition-opacity group"
            >
              {t("startConversation")}
              <span className="transform group-hover:translate-x-1 transition-transform">→</span>
            </Link>
            <a href="mailto:info@ecco.studio" className="text-sm text-muted hover:text-foreground transition-colors text-center">
              info@ecco.studio
            </a>
          </motion.div>
        </div>
      </div>

      {/* Links grid */}
      <div className="px-6 md:px-10 lg:px-14 py-14 grid grid-cols-2 md:grid-cols-4 gap-10 border-b border-border">
        <div className="col-span-2 md:col-span-1">
          <Image src="/logo.png" alt="Ecco Studio" width={100} height={34} className="h-7 w-auto object-contain invert mb-3" />
          <p className="text-sm text-muted leading-relaxed max-w-48">
            {t("tagline")}
          </p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-widest text-muted mb-4">{t("navigation")}</p>
          <ul className="flex flex-col gap-2">
            {navLinks.map(({ label, href }) => (
              <li key={href}>
                <Link href={href} className="text-sm font-medium hover:text-muted transition-colors">{label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-xs uppercase tracking-widest text-muted mb-4">{t("services")}</p>
          <ul className="flex flex-col gap-2">
            {services.map((s) => (
              <li key={s}><span className="text-sm font-medium">{s}</span></li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-xs uppercase tracking-widest text-muted mb-4">{t("contact")}</p>
          <ul className="flex flex-col gap-2">
            <li><a href="mailto:info@ecco.studio" className="text-sm font-medium hover:text-muted transition-colors">info@ecco.studio</a></li>
            {["Instagram", "Behance", "LinkedIn"].map((s) => (
              <li key={s}><a href="#" className="text-sm font-medium hover:text-muted transition-colors">{s}</a></li>
            ))}
          </ul>
        </div>
      </div>

      {/* Legal */}
      <div className="px-6 md:px-10 lg:px-14 py-5 flex flex-col md:flex-row items-center justify-between gap-4 border-b border-border">
        <p className="text-xs text-muted">
          {t("copyright", { year: new Date().getFullYear() })}
        </p>
        <div className="flex gap-6">
          {legalLinks.map(({ label, href }) => (
            <a key={label} href={href} className="text-xs text-muted hover:text-foreground transition-colors">{label}</a>
          ))}
        </div>
      </div>

      {/* Ticker */}
      <div className="bg-foreground text-background py-4 overflow-hidden">
        <Marquee items={ticker} separator="/" itemClassName="text-sm font-bold uppercase tracking-widest" speed="normal" />
      </div>
    </footer>
  );
}
