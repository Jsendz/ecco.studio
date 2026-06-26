"use client";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

type Step = { number: string; title: string; description: string };

export function WhyEcco() {
  const t = useTranslations("WhyEcco");
  const steps = t.raw("steps") as Step[];

  return (
    <section className="px-6 md:px-10 lg:px-14 py-24 md:py-32 border-t border-border bg-surface">
      <div className="mb-16 md:mb-20">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="text-xs uppercase tracking-widest text-muted mb-5"
        >
          {t("sectionLabel")}
        </motion.p>
        <div className="overflow-hidden">
          <motion.h2
            initial={{ y: "100%" }}
            whileInView={{ y: "0%" }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease }}
            className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[0.9]"
          >
            {t("heading")}
          </motion.h2>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-0 divide-y sm:divide-y-0 sm:divide-x divide-border border border-border">
        {steps.map(({ number, title, description }, i) => (
          <motion.div
            key={number}
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, ease, delay: i * 0.1 }}
            className="p-8 md:p-10 flex flex-col gap-6 bg-background"
          >
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono text-muted">{number}</span>
              <span className="flex-1 h-px bg-border" />
            </div>
            <h3 className="text-lg font-bold leading-snug">{title}</h3>
            <p className="text-sm text-muted leading-relaxed">{description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
