"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslations } from "next-intl";

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

type ServiceItem = {
  number: string;
  title: string;
  tags: string[];
  description: string;
};

export function ServicesSection() {
  const [active, setActive] = useState<number | null>(null);
  const t = useTranslations("Services");
  const services = t.raw("items") as ServiceItem[];

  return (
    <section className="px-6 md:px-10 lg:px-14 py-24 md:py-32 border-t border-border bg-background">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
        <div>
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
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease }}
          className="text-sm text-muted max-w-xs leading-relaxed"
        >
          {t("subheading")}
        </motion.p>
      </div>

      <div className="divide-y divide-border border-y border-border">
        {services.map(({ number, title, tags, description }, i) => {
          const isOpen = active === i;
          return (
            <motion.div
              key={number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, ease, delay: i * 0.05 }}
            >
              <button
                onClick={() => setActive(isOpen ? null : i)}
                className="w-full flex items-center gap-4 md:gap-8 py-7 text-left group"
              >
                <span className="text-xs font-mono text-muted w-8 shrink-0">{number}</span>
                <span className="flex-1 text-xl md:text-2xl lg:text-3xl font-bold tracking-tight group-hover:opacity-50 transition-opacity">
                  {title}
                </span>
                <div className="hidden lg:flex items-center gap-2 flex-wrap justify-end max-w-sm">
                  {tags.map((tag) => (
                    <span key={tag} className="text-[10px] uppercase tracking-wider px-2.5 py-1 border border-border text-muted">
                      {tag}
                    </span>
                  ))}
                </div>
                <motion.span
                  animate={{ rotate: isOpen ? 45 : 0 }}
                  transition={{ duration: 0.25 }}
                  className="text-2xl font-light text-muted shrink-0 leading-none"
                >
                  +
                </motion.span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    key="content"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease }}
                    className="overflow-hidden"
                  >
                    <div className="pb-8 pl-12 md:pl-16 flex flex-col md:flex-row gap-8 md:gap-16">
                      <p className="text-sm text-muted leading-relaxed max-w-xl">{description}</p>
                      <div className="flex flex-wrap gap-2 shrink-0">
                        {tags.map((tag) => (
                          <span key={tag} className="text-[10px] uppercase tracking-wider px-3 py-1.5 bg-surface text-foreground font-medium">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
