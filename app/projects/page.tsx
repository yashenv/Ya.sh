import Link from "next/link";
import { InnerPage } from "@/components/InnerPage";
import { ProjectLinks } from "@/components/ProjectLinks";
import { getProjects } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Projects",
  description: "Databases, collaboration tools, command-line apps and more, mostly in Go and Rust.",
  path: "/projects",
  image: "projects",
});

export default function Projects() {
  // The round-up of smaller projects reads best at the end.
  const projects = getProjects().sort((a, b) => Number(a.slug === "z-otherPrjs") - Number(b.slug === "z-otherPrjs"));
  return (
    <InnerPage>
      <h1 className="page-title">Projects</h1>
      <ul className="mt-12">
        {projects.map((project) => (
          <li key={project.slug} className="row">
            <h2 className="row-title">
              <Link href={`/projects/${project.slug}`} className="hover:text-visor">
                {project.title}
              </Link>
            </h2>
            <div>
              <p className="max-w-[62ch]">{project.description}</p>
              <p className="mt-1 text-dusk">{project.tags.join(", ")}</p>
              <ProjectLinks project={project} />
            </div>
          </li>
        ))}
      </ul>
    </InnerPage>
  );
}
