import type { Project } from "@/lib/content";

export function ProjectLinks({ project }: { project: Project }) {
  if (!project.githubUrl && !project.liveUrl) return null;
  return (
    <p className="flex gap-5 text-[0.9063rem]">
      {project.githubUrl && (
        <a href={project.githubUrl} className="link" aria-label={`${project.title} on GitHub`}>
          GitHub
        </a>
      )}
      {project.liveUrl && (
        <a href={project.liveUrl} className="link" aria-label={`${project.title} live site`}>
          Live site
        </a>
      )}
    </p>
  );
}
