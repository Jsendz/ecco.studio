"use client";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { ProjectCard } from "@/components/ui/ProjectCard";
import type { Project } from "@/types";

interface MoreWorksProps {
  projects: Pick<Project, "_id" | "title" | "slug" | "year" | "sector" | "coverImage" | "excerpt">[];
}

export function MoreWorks({ projects }: MoreWorksProps) {
  const t = useTranslations("MoreWorks");

  if (!projects.length) return null;

  return (
    <section className="px-6 md:px-10 lg:px-14 py-24 md:py-32 border-t border-border">
      <div className="flex items-end justify-between mb-14">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-4xl md:text-5xl font-bold tracking-tight leading-[0.95]"
        >
          {t("heading")}
        </motion.h2>
        <Link
          href="/projects"
          className="text-sm text-muted hover:text-foreground transition-colors hidden md:block"
        >
          {t("viewAll")}
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-16">
        {projects.slice(0, 4).map((project, i) => (
          <ProjectCard key={project._id} project={project} index={i} />
        ))}
      </div>
    </section>
  );
}
