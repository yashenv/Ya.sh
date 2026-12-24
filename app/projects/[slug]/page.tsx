import { notFound } from "next/navigation";
import { ArticlePage } from "@/components/ArticlePage";
import { PixelIcon } from "@/components/PixelIcon";
import { PixelTitle } from "@/components/PixelTitle";
import { ProjectLinks } from "@/components/ProjectLinks";
import { getProject, getProjects } from "@/lib/content";
import { pageMetadata, shorten } from "@/lib/metadata";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => getProjects().map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props) {
  const project = getProject((await params).slug);
  if (!project) notFound();
  return pageMetadata({
    title: project.title,
    description: shorten(project.description),
    path: `/projects/${project.slug}`,
    image: `projects-${project.slug}`,
  });
}

export default async function ProjectPage({ params }: Props) {
  const project = getProject((await params).slug);
  if (!project) notFound();
  return (
    <ArticlePage
      section="/projects"
      heading={
        <>
          <PixelTitle>{project.title}</PixelTitle>
          <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-soft">{project.description}</p>
        </>
      }
      facts={
        <>
          <PixelIcon slug={project.slug} className="size-14 text-visor max-lg:hidden" />
          <p className="meta">{project.tags.join(", ")}</p>
          <ProjectLinks project={project} />
        </>
      }
      body={project.body}
    />
  );
}
