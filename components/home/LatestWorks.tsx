"use client";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { ProjectCard } from "@/components/ui/ProjectCard";
import type { Project } from "@/types";

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

const fallbackProjects: Pick<Project, "_id" | "title" | "slug" | "year" | "sector" | "coverImage" | "excerpt">[] = [
  { _id: "1", title: "RTVA",     slug: { current: "urban-glow" },     year: 2025, sector: "Content Creation",   coverImage: null as never, excerpt: "" },
  { _id: "2", title: "Quelcom", slug: { current: "lumaris-health" },  year: 2025, sector: "Content Creation",       coverImage: null as never, excerpt: "" },
  { _id: "3", title: "Roser D'ordino",         slug: { current: "voltex" },          year: 2025, sector: "Motion Graphics",  coverImage: null as never, excerpt: "" },
  { _id: "4", title: "Lumen",          slug: { current: "lumen" },           year: 2025, sector: "Video Production", coverImage: null as never, excerpt: "" },
];

interface LatestWorksProps {
  projects?: typeof fallbackProjects;
}

const fallbackStaticImages = ["/rtva.png", "/quelcom.jpg", "/roser.jpg"];

export function LatestWorks({ projects }: LatestWorksProps) {
  const t = useTranslations("LatestWorks");
  const isUsingFallback = !(projects && projects.length > 0);
  const displayProjects = isUsingFallback ? fallbackProjects : projects!.slice(0, 4);

  return (
    <section id="work" className="px-6 md:px-10 lg:px-14 py-24 md:py-32 bg-background">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 md:mb-20">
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
              className="text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[0.9]"
            >
              {t("headingLine1")}
              <br />
              {t("headingLine2")}
            </motion.h2>
          </div>
        </div>

        <div className="max-w-xs md:max-w-sm">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease }}
            className="text-sm text-muted leading-relaxed mb-6"
          >
            {t("description")}
          </motion.p>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
          >
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-sm font-semibold border-b-2 border-foreground pb-0.5 hover:opacity-60 transition-opacity group"
            >
              {t("viewAll")}
              <span className="transform group-hover:translate-x-1 transition-transform">→</span>
            </Link>
          </motion.div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-16">
        {displayProjects.map((project, i) => (
          <ProjectCard
            key={project._id}
            project={project}
            index={i}
            staticImageSrc={isUsingFallback ? fallbackStaticImages[i] : undefined}
          />
        ))}
      </div>
    </section>
  );
}
