import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";
import { ProjectGrid } from "@/components/project-grid";
import { QuoteBand } from "@/components/quote-band";

export const metadata: Metadata = {
  title: "Facilities and Coverage",
  description:
    "Environments URSA is built to serve — data centers, medical facilities, cleanrooms, industrial sites, and commercial interiors in Ohio and Los Angeles.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <main id="main-content">
      <PageIntro
        label="Projects"
        title="Environments this work is built for."
        description="Photography from the current URSA site plus stock of the facility types served in Central Ohio and Los Angeles."
      />
      <section
        className="site-container section-space"
        aria-label="Project gallery"
      >
        <ProjectGrid />
      </section>
      <QuoteBand />
    </main>
  );
}
