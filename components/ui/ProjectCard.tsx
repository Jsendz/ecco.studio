"use client";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { urlForImage } from "@/sanity/lib/image";
import type { Project } from "@/types";

interface ProjectCardProps {
  project: Pick<Project, "_id" | "title" | "slug" | "year" | "sector" | "coverImage" | "excerpt">;
  index?: number;
  staticImageSrc?: string;
}

export function ProjectCard({ project, index = 0, staticImageSrc }: ProjectCardProps) {
  const imageUrl = project.coverImage
    ? urlForImage(project.coverImage).width(900).height(1100).url()
    : null;

  const resolvedSrc = imageUrl ?? staticImageSrc ?? null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: index * 0.08 }}
    >
      <Link href={`/projects/${project.slug.current}`} className="group block">
        {/* Image area */}
        <div className="relative overflow-hidden bg-surface aspect-[4/5]">
          {resolvedSrc ? (
            <Image
              src={resolvedSrc}
              alt={project.title}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
            />
          ) : (
            <PlaceholderImage index={index} />
          )}

          {/* Hover overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            whileHover={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 bg-foreground/10 flex items-center justify-center"
          >
            <span className="text-xs uppercase tracking-widest text-white font-medium bg-foreground px-4 py-2">
              View Project
            </span>
          </motion.div>
        </div>

        {/* Meta */}
        <div className="flex items-start justify-between mt-4 gap-4">
          <div>
            <h3 className="text-base font-medium leading-tight group-hover:opacity-60 transition-opacity">
              {project.title}
            </h3>
            {project.sector && (
              <p className="text-sm text-muted mt-0.5">{project.sector}</p>
            )}
          </div>
          {project.year && (
            <span className="text-sm text-muted shrink-0">{project.year}</span>
          )}
        </div>
      </Link>
    </motion.div>
  );
}

function PlaceholderImage({ index }: { index: number }) {
  const images = [
    {
      label: "Branding",
      url: "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=1200&q=85",
    },
    {
      label: "Content Creation",
      url: "https://images.unsplash.com/photo-1611162616475-46b635cb6868?auto=format&fit=crop&w=1200&q=85",
    },
    {
      label: "Video Editing",
      url: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=1200&q=85",
    },
    {
      label: "Photography",
      url: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1200&q=85",
    },
    {
      label: "Creator Studio",
      url: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=85",
    },
    {
      label: "Graphic Design",
      url: "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?auto=format&fit=crop&w=1200&q=85",
    },
  ];
  const image = images[index % images.length];

  return (
    <div className="absolute inset-0 flex items-end justify-start overflow-hidden p-4">
      <div
        className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
        style={{ backgroundImage: `url(${image.url})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/5 to-transparent" />
      <div className="relative text-xs text-white/80 uppercase tracking-widest">{image.label}</div>
    </div>
  );
}


