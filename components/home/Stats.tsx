"use client";
import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { useTranslations } from "next-intl";

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

function Counter({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1600;
    const step = (ts: number) => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / duration, 1);
      setCount(Math.round((1 - Math.pow(1 - p, 3)) * target));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [inView, target]);

  return <span ref={ref}>{count}{suffix}</span>;
}

const clients = ["Ariuma", "Solence", "Nuvex", "Lirova", "Kaspen", "Deltho", "Arvex", "Lunari"];

export function Stats() {
  const t = useTranslations("Stats");

  const stats = [
    { value: 50, suffix: "+", label: t("clientProjects") },
    { value: 4,  suffix: "+", label: t("yearsOfCraft") },
    { value: 100, suffix: "%", label: t("creativeFocus") },
  ];

  return (
    <section className="bg-background border-b border-border">
      <div className="grid grid-cols-1 md:grid-cols-2 min-h-[520px]">

        {/* Left: image */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease }}
          className="relative overflow-hidden bg-stone-200 min-h-[360px] md:min-h-0"
        >
          <div
            className="absolute inset-0 bg-cover bg-center transition-transform duration-700 hover:scale-105"
            style={{
              backgroundImage:
                'url("https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1400&q=85")',
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
          <div className="absolute bottom-4 left-4 text-[10px] uppercase tracking-widest text-white/75">
            {t("photography")}
          </div>
        </motion.div>

        {/* Right: heading + body + stats */}
        <div className="flex flex-col justify-center px-8 md:px-12 lg:px-16 py-16 md:py-20">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease }}
            className="text-xs uppercase tracking-widest text-muted mb-6"
          >
            {t("sectionLabel")}
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, ease, delay: 0.08 }}
            className="text-4xl md:text-5xl lg:text-[3.25rem] font-bold tracking-tight leading-[1.0] mb-6"
          >
            {t("heading")}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, ease, delay: 0.15 }}
            className="text-sm text-muted leading-relaxed mb-10 max-w-md"
          >
            {t("body")}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, ease, delay: 0.22 }}
            className="flex items-center gap-10 flex-wrap"
          >
            {stats.map(({ value, suffix, label }) => (
              <div key={label} className="flex items-baseline gap-2">
                <span className="text-4xl font-bold tracking-tight">
                  <Counter target={value} suffix={suffix} />
                </span>
                <span className="text-xs text-muted uppercase tracking-wide leading-tight max-w-[4rem]">
                  {label}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Client logo strip */}
      <div className="px-6 md:px-10 lg:px-14 py-6 border-t border-border overflow-hidden">
        <div className="flex items-center gap-10 md:gap-14 overflow-x-auto">
          <span className="text-[9px] uppercase tracking-widest text-muted shrink-0">{t("trustedBy")}</span>
          {clients.map((c) => (
            <span
              key={c}
              className="text-sm font-semibold text-muted-light hover:text-muted transition-colors shrink-0"
            >
              {c}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
