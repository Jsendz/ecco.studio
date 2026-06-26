import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ProjectHero } from "@/components/projects/ProjectHero";
import { ProjectContent } from "@/components/projects/ProjectContent";
import { MoreWorks } from "@/components/projects/MoreWorks";
import { client } from "@/sanity/lib/client";
import { projectQuery, relatedProjectsQuery } from "@/sanity/lib/queries";

interface Props {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  try {
    const project = await client.fetch(projectQuery, { slug });
    if (!project) return { title: "Project Not Found" };
    return {
      title: project.title,
      description: project.excerpt || `${project.title} — Ecco Studio project`,
    };
  } catch {
    return { title: "Project" };
  }
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;

  let project = null;
  let related: never[] = [];

  try {
    [project, related] = await Promise.all([
      client.fetch(projectQuery, { slug }),
      client.fetch(relatedProjectsQuery, { slug }),
    ]);
  } catch {
    // Sanity not yet configured
  }

  if (!project) {
    if (process.env.NEXT_PUBLIC_SANITY_PROJECT_ID && process.env.NEXT_PUBLIC_SANITY_PROJECT_ID !== "placeholder") {
      notFound();
    }
    project = {
      _id: slug,
      title: slug.replace(/-/g, " ").replace(/\b\w/g, (c: string) => c.toUpperCase()),
      slug: { current: slug },
      year: 2025,
      sector: "Creative Direction",
      scopeOfWork: "Video & Design",
      timeline: "3 Weeks",
      excerpt: "This project showcases our approach to visual storytelling—blending craft and strategy to create work that resonates.",
      heroImage: null,
      coverImage: null,
      content: [],
    };
  }

  return (
    <>
      <Navbar />
      <main>
        <ProjectHero project={project} />
        {project.content?.length > 0 && (
          <ProjectContent content={project.content} />
        )}
        <MoreWorks projects={related} />
      </main>
      <Footer />
    </>
  );
}
