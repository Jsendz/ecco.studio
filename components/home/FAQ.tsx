"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslations } from "next-intl";
import type { FAQ as FAQType } from "@/types";

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface FAQProps { faqs?: FAQType[] }

export function FAQ({ faqs }: FAQProps) {
  const [active, setActive] = useState<string | null>(null);
  const t = useTranslations("FAQ");

  const fallbackFAQs = t.raw("fallbackItems") as FAQType[];
  const items = faqs && faqs.length > 0 ? faqs : fallbackFAQs;

  const headingLines = t("heading").split("\n");

  return (
    <section className="px-6 md:px-10 lg:px-14 py-24 md:py-32 border-t border-border bg-surface">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-start gap-12 md:gap-20">
          <div className="shrink-0">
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
                className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-[0.9]"
              >
                {headingLines.map((line, i) => (
                  <span key={i}>
                    {line}
                    {i < headingLines.length - 1 && <br />}
                  </span>
                ))}
              </motion.h2>
            </div>
          </div>

          <div className="flex-1 divide-y divide-border border-y border-border">
            {items.map(({ _id, question, answer }, i) => {
              const isOpen = active === _id;
              return (
                <motion.div
                  key={_id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.5, ease, delay: i * 0.06 }}
                >
                  <button
                    onClick={() => setActive(isOpen ? null : _id)}
                    className="w-full flex items-start justify-between gap-4 py-5 text-left group"
                  >
                    <span className="text-base font-semibold group-hover:opacity-50 transition-opacity leading-snug">
                      {question}
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.22 }}
                      className="text-2xl font-light text-muted shrink-0 mt-0.5 leading-none"
                    >
                      +
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="answer"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease }}
                        className="overflow-hidden"
                      >
                        <p className="pb-5 text-sm text-muted leading-relaxed">{answer}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
