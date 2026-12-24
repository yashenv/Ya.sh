import Link from "next/link";
import type { Project } from "@/lib/content";
import { Decode } from "./Decode";
import { ProjectLinks } from "./ProjectLinks";

export function ProjectCard({ project, level: Heading }: { project: Project; level: "h2" | "h3" }) {
  return (
    <li className="lock">
      <div className="glass flex h-full flex-col p-6">
        <Heading className="quiet-title">
          <Link href={`/projects/${project.slug}`} className="hover:text-visor">
            <Decode>{project.title}</Decode>
          </Link>
        </Heading>
        <p className="quiet-text mt-1.5 mb-6">{project.description}</p>
        <p className="meta mt-auto mb-3">{project.tags.join(", ")}</p>
        <ProjectLinks project={project} />
      </div>
    </li>
  );
}
