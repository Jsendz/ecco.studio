import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/home/Hero";
import { Stats } from "@/components/home/Stats";
import { LatestWorks } from "@/components/home/LatestWorks";
import { WhyEcco } from "@/components/home/WhyEcco";
import { ServicesSection } from "@/components/home/ServicesSection";
import { FAQ } from "@/components/home/FAQ";
import { client } from "@/sanity/lib/client";
import { featuredProjectsQuery, faqsQuery } from "@/sanity/lib/queries";

export default async function HomePage() {
  let projects = null;
  let faqs = null;

  try {
    [projects, faqs] = await Promise.all([
      client.fetch(featuredProjectsQuery),
      client.fetch(faqsQuery),
    ]);
  } catch {
    // Sanity not yet configured — static fallback content is used
  }

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <LatestWorks projects={projects ?? undefined} />
        <WhyEcco />
        <ServicesSection />
        <FAQ faqs={faqs ?? undefined} />
      </main>
      <Footer />
    </>
  );
}
