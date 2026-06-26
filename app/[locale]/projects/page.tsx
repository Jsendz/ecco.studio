import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { AnimatedText } from "@/components/ui/AnimatedText";
import { client } from "@/sanity/lib/client";
import { projectsQuery } from "@/sanity/lib/queries";
import type { Project } from "@/types";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("ProjectsPage");
  return {
    title: t("heading"),
    description: "A selection of our video, photo, content, and design work.",
  };
}

const fallback: Pick<Project, "_id" | "title" | "slug" | "year" | "sector" | "coverImage" | "excerpt">[] = [
  { _id: "1", title: "Urban Glow", slug: { current: "urban-glow" }, year: 2025, sector: "Brand Identity", coverImage: null as never, excerpt: "" },
  { _id: "2", title: "Lumaris Health", slug: { current: "lumaris-health" }, year: 2025, sector: "Web Design", coverImage: null as never, excerpt: "" },
  { _id: "3", title: "Voltex", slug: { current: "voltex" }, year: 2025, sector: "Motion Graphics", coverImage: null as never, excerpt: "" },
  { _id: "4", title: "Lumen", slug: { current: "lumen" }, year: 2025, sector: "Video Production", coverImage: null as never, excerpt: "" },
  { _id: "5", title: "Drift", slug: { current: "drift" }, year: 2024, sector: "Content Creation", coverImage: null as never, excerpt: "" },
  { _id: "6", title: "Meridian", slug: { current: "meridian" }, year: 2024, sector: "Graphic Design", coverImage: null as never, excerpt: "" },
];

export default async function ProjectsPage() {
  const t = await getTranslations("ProjectsPage");
  let projects = null;

  try {
    projects = await client.fetch(projectsQuery);
  } catch {
    // Sanity not yet configured
  }

  const displayProjects = (projects && projects.length > 0) ? projects : fallback;

  return (
    <>
      <Navbar />
      <main className="pt-24 pb-32 px-6 md:px-10 lg:px-14">
        <div className="py-16 md:py-24 border-b border-border mb-16">
          <p className="text-xs uppercase tracking-widest text-muted mb-5">{t("ourWork")}</p>
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-tight leading-[0.85]">
            <AnimatedText text={t("heading")} />
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-20">
          {displayProjects.map((project: typeof fallback[0], i: number) => (
            <ProjectCard key={project._id} project={project} index={i} />
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
