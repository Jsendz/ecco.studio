"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";

type Status = "idle" | "sending" | "success" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [values, setValues] = useState({ name: "", email: "", service: "", message: "" });
  const t = useTranslations("ContactForm");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setValues((v) => ({ ...v, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    await new Promise((r) => setTimeout(r, 1200));
    setStatus("success");
  };

  const inputClass =
    "w-full border-b border-border bg-transparent py-4 text-base placeholder:text-muted focus:outline-none focus:border-foreground transition-colors duration-200";

  return (
    <form onSubmit={handleSubmit} className="space-y-0">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8">
        <div>
          <input
            name="name"
            type="text"
            placeholder={t("namePlaceholder")}
            required
            value={values.name}
            onChange={handleChange}
            className={inputClass}
          />
        </div>
        <div>
          <input
            name="email"
            type="email"
            placeholder={t("emailPlaceholder")}
            required
            value={values.email}
            onChange={handleChange}
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <select
          name="service"
          value={values.service}
          onChange={handleChange}
          className={`${inputClass} appearance-none`}
        >
          <option value="" disabled>{t("serviceDefault")}</option>
          <option>{t("serviceVideo")}</option>
          <option>{t("servicePhoto")}</option>
          <option>{t("serviceContent")}</option>
          <option>{t("serviceDesign")}</option>
          <option>{t("serviceMultiple")}</option>
        </select>
      </div>

      <div>
        <textarea
          name="message"
          placeholder={t("messagePlaceholder")}
          required
          rows={5}
          value={values.message}
          onChange={handleChange}
          className={`${inputClass} resize-none`}
        />
      </div>

      <div className="pt-8">
        {status === "success" ? (
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-base font-medium"
          >
            {t("success")}
          </motion.p>
        ) : (
          <button
            type="submit"
            disabled={status === "sending"}
            className="inline-flex items-center gap-3 bg-foreground text-background px-8 py-4 text-sm font-medium hover:opacity-80 transition-opacity disabled:opacity-50 group"
          >
            {status === "sending" ? t("sending") : t("send")}
            {status !== "sending" && (
              <span className="transform group-hover:translate-x-1 transition-transform">→</span>
            )}
          </button>
        )}
      </div>
    </form>
  );
}
