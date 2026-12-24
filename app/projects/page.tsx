import Link from "next/link";
import { InnerPage } from "@/components/InnerPage";
import { PixelIcon } from "@/components/PixelIcon";
import { PixelTitle } from "@/components/PixelTitle";
import { ProjectLinks } from "@/components/ProjectLinks";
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
      <ul className="quiet-list mt-16">
        {projects.map((project) => (
          <li key={project.slug} className="group">
            <PixelIcon
              slug={project.slug}
              className="size-9 text-dusk transition-colors group-focus-within:text-visor group-hover:text-visor max-md:mb-2"
            />
            <div>
              <h2 className="quiet-title">
                <Link href={`/projects/${project.slug}`} className="hover:text-visor">
                  {project.title}
                </Link>
              </h2>
              <p className="quiet-text mt-1">{project.description}</p>
              <p className="meta mt-2.5 mb-3">{project.tags.join(", ")}</p>
              <ProjectLinks project={project} />
            </div>
          </li>
        ))}
      </ul>
    </InnerPage>
  );
}
