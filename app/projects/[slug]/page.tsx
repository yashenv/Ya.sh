import { notFound } from "next/navigation";
import { InnerPage } from "@/components/InnerPage";
import { ProjectLinks } from "@/components/ProjectLinks";
import { getProject, getProjects, renderMarkdown } from "@/lib/content";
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
    <InnerPage>
      <article>
        <h1 className="page-title">{project.title}</h1>
        <p className="mt-4 max-w-[62ch] text-xl">{project.description}</p>
        <p className="mt-2 text-dusk">{project.tags.join(", ")}</p>
        <ProjectLinks project={project} />
        <div className="prose mt-12 text-[1.0625rem]" dangerouslySetInnerHTML={{ __html: await renderMarkdown(project.body) }} />
      </article>
    </InnerPage>
  );
}
