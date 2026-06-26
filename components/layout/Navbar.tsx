"use client";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { LanguageSwitcher } from "./LanguageSwitcher";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const t = useTranslations("Navbar");
  const tLinks = useTranslations("NavLinks");

  const navLinks = [
    { href: "/", label: tLinks("home") },
    { href: "/projects", label: tLinks("projects") },
    { href: "/contact", label: tLinks("contact") },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  // Strip locale prefix to determine if we're on the hero page
  const strippedPath = pathname.replace(/^\/(en|es|fr|ca)(\/|$)/, "/");
  const isHero = strippedPath === "/";

  return (
    <>
      <motion.header
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-background/95 backdrop-blur-md border-b border-border"
            : ""
        }`}
      >
        <nav className="flex items-center justify-between px-6 md:px-10 lg:px-14 h-16 md:h-18">
          {/* Logo */}
          <Link href="/" className="hover:opacity-70 transition-opacity flex items-center">
            <Image
              src="/logo.png"
              alt="Ecco Studio"
              width={120}
              height={40}
              className={`h-8 w-auto object-contain transition-all duration-300 ${
                isHero && !scrolled ? "" : "invert"
              }`}
              priority
            />
          </Link>

          {/* Center: contact details (desktop) */}
          <div className="hidden md:flex items-center gap-8 text-xs">
            <div className={`flex flex-col gap-0.5 ${isHero && !scrolled ? "text-white/70" : "text-muted"}`}>
              <span className="uppercase tracking-widest text-[9px]">{t("email")}</span>
              <a
                href="mailto:info@ecco.studio"
                className={`font-medium hover:opacity-70 transition-opacity ${isHero && !scrolled ? "text-white" : "text-foreground"}`}
              >
                info@ecco.studio
              </a>
            </div>
            <div className={`w-px h-6 ${isHero && !scrolled ? "bg-white/20" : "bg-border"}`} />
            <div className={`flex flex-col gap-0.5 ${isHero && !scrolled ? "text-white/70" : "text-muted"}`}>
              <span className="uppercase tracking-widest text-[9px]">{t("services")}</span>
              <span className={`font-medium ${isHero && !scrolled ? "text-white" : "text-foreground"}`}>
                {t("servicesValue")}
              </span>
            </div>
            <div className={`w-px h-6 ${isHero && !scrolled ? "bg-white/20" : "bg-border"}`} />
            <div className={`flex flex-col gap-0.5 ${isHero && !scrolled ? "text-white/70" : "text-muted"}`}>
              <span className="uppercase tracking-widest text-[9px]">{t("location")}</span>
              <span className={`font-medium ${isHero && !scrolled ? "text-white" : "text-foreground"}`}>
                {t("locationValue")}
              </span>
            </div>
          </div>

          {/* Right: language switcher + hamburger */}
          <div className="flex items-center gap-5">
            <div className={isHero && !scrolled && !open ? "hidden md:block" : "hidden md:block"}>
              <LanguageSwitcher light={isHero && !scrolled} />
            </div>

            <button
              onClick={() => setOpen((v) => !v)}
              aria-label={t("toggleMenu")}
              className="flex flex-col gap-[5px] w-6 group"
            >
              <motion.span
                animate={{ rotate: open ? 45 : 0, y: open ? 7 : 0 }}
                transition={{ duration: 0.25 }}
                className={`h-[1.5px] w-full block origin-center transition-colors ${
                  open ? "bg-background" : isHero && !scrolled ? "bg-white" : "bg-foreground"
                }`}
              />
              <motion.span
                animate={{ opacity: open ? 0 : 1 }}
                transition={{ duration: 0.2 }}
                className={`h-[1.5px] w-full block transition-colors ${
                  open ? "bg-background" : isHero && !scrolled ? "bg-white" : "bg-foreground"
                }`}
              />
              <motion.span
                animate={{ rotate: open ? -45 : 0, y: open ? -7 : 0 }}
                transition={{ duration: 0.25 }}
                className={`h-[1.5px] w-full block origin-center transition-colors ${
                  open ? "bg-background" : isHero && !scrolled ? "bg-white" : "bg-foreground"
                }`}
              />
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Full-screen menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 bg-foreground flex flex-col pt-24 pb-12 px-8 md:px-14"
          >
            <nav className="flex flex-col gap-1">
              {navLinks.map(({ href, label }, i) => (
                <motion.div
                  key={href}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.15 + i * 0.07, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Link
                    href={href}
                    className="text-6xl md:text-8xl font-black tracking-tight text-background hover:opacity-50 transition-opacity leading-none"
                  >
                    {label}
                  </Link>
                </motion.div>
              ))}
            </nav>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.4 }}
              className="mt-auto flex flex-col gap-4"
            >
              <div className="flex items-center gap-6 mb-2">
                <LanguageSwitcher light />
              </div>
              <Link
                href="/contact"
                className="inline-flex w-fit text-base font-semibold bg-background text-foreground px-6 py-3 hover:opacity-80 transition-opacity"
              >
                {t("startProject")}
              </Link>
              <div className="flex gap-6 mt-2">
                {["Instagram", "Behance", "LinkedIn"].map((s) => (
                  <a key={s} href="#" className="text-sm text-background/50 hover:text-background transition-colors">
                    {s}
                  </a>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
