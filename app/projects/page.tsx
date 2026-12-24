import { InnerPage } from "@/components/InnerPage";
import { PixelTitle } from "@/components/PixelTitle";
import { ProjectCard } from "@/components/ProjectCard";
import { getProjects } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";

const description = "Databases, collaboration tools, command-line apps and more, mostly in Go and Rust.";
export const metadata = pageMetadata({
  title: "Projects",
  description,
  path: "/projects",
  image: "projects",
});

export default function Projects() {
  // The round-up of smaller projects reads best at the end.
  const projects = getProjects().sort((a, b) => Number(a.slug === "z-otherPrjs") - Number(b.slug === "z-otherPrjs"));
  return (
    <InnerPage section="/projects">
      <PixelTitle>Projects</PixelTitle>
      <p className="mt-6 text-soft">{description}</p>
      <ul className="mt-16 grid gap-5 sm:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} level="h2" />
        ))}
      </ul>
    </InnerPage>
  );
}
