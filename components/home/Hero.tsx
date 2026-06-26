"use client";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function Hero() {
  const t = useTranslations("Hero");

  const services = [
    t("videoEditing"),
    t("photoEditing"),
    t("contentCreation"),
    t("graphicDesign"),
  ];

  return (
    <section className="relative w-full h-screen min-h-[600px] overflow-hidden bg-[#0c1623]">
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 bg-cover bg-center scale-105"
          style={{
            backgroundImage: 'url("/hero.jpg")',
          }}
        />
        <div className="absolute inset-0 bg-[#0c1623]/25" />
        <div className="absolute inset-0 mix-blend-multiply bg-blue-950/35" />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(7,15,27,0.72) 0%, rgba(7,15,27,0.25) 34%, rgba(7,15,27,0.38) 58%, rgba(7,15,27,0.78) 100%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 42% 70% at 28% 42%, rgba(60,112,190,0.34) 0%, transparent 70%), radial-gradient(ellipse 32% 60% at 70% 44%, rgba(28,74,144,0.34) 0%, transparent 72%)",
          }}
        />
        <div
          className="absolute bottom-0 left-0 right-0 h-56"
          style={{
            background: "linear-gradient(to top, rgba(8,14,26,0.92) 0%, transparent 100%)",
          }}
        />
      </div>

      <div className="absolute left-6 md:left-10 lg:left-14 top-[22%] pointer-events-none z-10">
        <motion.span
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease, delay: 0.25 }}
          className="block text-white font-black leading-none tracking-tight"
          style={{ fontSize: "clamp(72px, 13vw, 200px)" }}
        >
          Ecco®
        </motion.span>
      </div>

      <div className="absolute right-6 md:right-10 lg:right-14 top-[38%] pointer-events-none z-10">
        <motion.span
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease, delay: 0.4 }}
          className="block text-white font-black leading-none tracking-tight text-right"
          style={{ fontSize: "clamp(72px, 13vw, 200px)" }}
        >
          Studio
        </motion.span>
      </div>

      <div className="absolute bottom-0 left-0 right-0 z-10 flex items-end justify-between px-6 md:px-10 lg:px-14 pb-10 gap-6">
        <div className="flex flex-col gap-1">
          {services.map((svc, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, ease, delay: 0.6 + i * 0.07 }}
              className="text-white font-bold uppercase tracking-wide text-sm md:text-base leading-tight"
            >
              {svc}
            </motion.p>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease, delay: 0.9 }}
          className="flex flex-col items-end gap-4 max-w-xs text-right"
        >
          <p className="text-white/75 text-sm leading-relaxed hidden md:block">
            {t("tagline")}
          </p>
          <a
            href="#work"
            className="inline-flex items-center gap-2 bg-white text-foreground px-5 py-2.5 text-sm font-semibold hover:bg-white/90 transition-colors group"
          >
            {t("viewWork")}
            <span className="transform group-hover:translate-x-1 transition-transform">→</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
