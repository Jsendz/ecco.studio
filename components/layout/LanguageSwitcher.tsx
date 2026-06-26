"use client";
import { useLocale } from "next-intl";
import { useRouter, usePathname } from "@/i18n/navigation";
import { useTransition, useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const locales = [
  { code: "en", label: "EN" },
  { code: "es", label: "ES" },
  { code: "fr", label: "FR" },
  { code: "ca", label: "CA" },
];

interface Props {
  light?: boolean;
}

export function LanguageSwitcher({ light = false }: Props) {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [, startTransition] = useTransition();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  function handleSwitch(next: string) {
    setOpen(false);
    startTransition(() => {
      router.replace(pathname, { locale: next });
    });
  }

  const textClass = light
    ? "text-white"
    : "text-foreground";

  const mutedClass = light
    ? "text-white/60 hover:text-white"
    : "text-muted hover:text-foreground";

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        className={`text-xs font-semibold uppercase tracking-widest transition-opacity hover:opacity-60 flex items-center gap-1 ${textClass}`}
      >
        {locale.toUpperCase()}
        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="inline-block leading-none text-[10px]"
        >
          ▾
        </motion.span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
            className="absolute right-0 top-full mt-2 flex flex-col gap-0.5 bg-background border border-border shadow-md min-w-[64px] z-50"
          >
            {locales
              .filter((l) => l.code !== locale)
              .map((l) => (
                <button
                  key={l.code}
                  onClick={() => handleSwitch(l.code)}
                  className="text-xs font-semibold uppercase tracking-widest px-4 py-2.5 text-left text-muted hover:text-foreground hover:bg-surface transition-colors"
                >
                  {l.label}
                </button>
              ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
