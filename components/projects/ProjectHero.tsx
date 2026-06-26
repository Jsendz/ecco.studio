"use client";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { urlForImage } from "@/sanity/lib/image";
import type { Project } from "@/types";

interface ProjectHeroProps {
  project: Project;
}

const meta = (label: string, value: string | number | undefined) =>
  value ? { label, value: String(value) } : null;

export function ProjectHero({ project }: ProjectHeroProps) {
  const imageUrl = project.heroImage
    ? urlForImage(project.heroImage).width(1800).height(1000).url()
    : null;

  const metadata = [
    meta("Year", project.year),
    meta("Sector", project.sector),
    meta("Scope of Work", project.scopeOfWork),
    meta("Timeline", project.timeline),
  ].filter(Boolean) as { label: string; value: string }[];

  return (
    <>
      {/* Back link */}
      <div className="px-6 md:px-10 lg:px-14 pt-24 pb-6">
        <motion.div
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-sm text-muted hover:text-foreground transition-colors group"
          >
            <span className="transform group-hover:-translate-x-1 transition-transform">â†</span>
            All Projects
          </Link>
        </motion.div>
      </div>

      {/* Title + meta */}
      <div className="px-6 md:px-10 lg:px-14 pb-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[0.9]"
          >
            {project.title}
          </motion.h1>

          {metadata.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.25 }}
              className="grid grid-cols-2 gap-x-10 gap-y-4 shrink-0"
            >
              {metadata.map(({ label, value }) => (
                <div key={label}>
                  <p className="text-[10px] uppercase tracking-widest text-muted mb-1">{label}</p>
                  <p className="text-sm font-medium">{value}</p>
                </div>
              ))}
            </motion.div>
          )}
        </div>

        {project.excerpt && (
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.35 }}
            className="mt-8 text-base md:text-lg text-muted leading-relaxed max-w-2xl"
          >
            {project.excerpt}
          </motion.p>
        )}
      </div>

      {/* Hero image */}
      <motion.div
        initial={{ opacity: 0, scale: 1.02 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        className="relative w-full aspect-[16/9] md:aspect-[21/9] bg-surface overflow-hidden"
      >
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={project.title}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        ) : (
          <FallbackProjectImage title={project.title} slug={project.slug.current} />
        )}
      </motion.div>
    </>
  );
}
function FallbackProjectImage({ title, slug }: { title: string; slug: string }) {
  const images = [
    "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=2200&q=85",
    "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=2200&q=85",
    "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=2200&q=85",
    "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=2200&q=85",
  ];
  const index = Math.abs(slug.split("").reduce((sum, char) => sum + char.charCodeAt(0), 0)) % images.length;

  return (
    <>
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${images[index]})` }}
        aria-label={`${title} project image`}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
    </>
  );
}


