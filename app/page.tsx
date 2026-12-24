import { VT323 } from "next/font/google";
import Link from "next/link";
import { Decode } from "@/components/Decode";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PixelName } from "@/components/PixelName";
import { PixelTitle } from "@/components/PixelTitle";
import { PostRow } from "@/components/PostRow";
import { ProjectCard } from "@/components/ProjectCard";
import { VisorScene } from "@/components/VisorScene";
import { getPosts, getProjects } from "@/lib/content";
import { formatRange } from "@/lib/dates";
import { roles } from "@/lib/experience";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";

const terminal = VT323({ subsets: ["latin"], weight: "400", display: "swap" });

export const metadata = pageMetadata({ description: site.description, path: "/", image: "home" });

export default function Home() {
  const projects = getProjects().filter((project) => project.featured);
  const posts = getPosts().slice(0, 3);


  return (
    <>
      <Header />
      <VisorScene mode="hero">
        <div className="column scene-text">
          <h1>
            <PixelName className="scene-name" data-scene-name />
          </h1>
          <div className="scene-intro lock" data-scene-calm>
            <div className="glass px-5 py-4 sm:px-6 sm:py-5">
              <p className={`${terminal.className} text-[clamp(1.75rem,2.4vw,2.25rem)] leading-none max-[22rem]:text-2xl max-[22rem]:leading-none`}>
                <Decode onLoad>Wired for the deep end.</Decode>
                <br />
                <Decode onLoad>Developer / hacker.</Decode>
              </p>
            </div>
          </div>
        </div>
      </VisorScene>

      <main id="main" className="column grid gap-24 pt-20 pb-24 sm:gap-32 sm:pt-24">
        <section aria-labelledby="work">
          <PixelTitle as="h2" id="work">
            Work
          </PixelTitle>
          <ul className="quiet-list mt-9">
            {roles.map((role) => (
              <li key={role.company}>
                <p className="meta">{formatRange(role.start, role.end)}</p>
                <div>
                  <h3 className="quiet-title">
                    {role.position},{" "}
                    <a href={role.url} className="name-link">
                      {role.company}
                    </a>
                  </h3>
                  <p className="quiet-text mt-1.5">{role.points[0]}</p>
                </div>
              </li>
            ))}
          </ul>
          <Link href="/experience" className="link mt-6 inline-block py-1 text-[0.9063rem]">
            Full work history
          </Link>
        </section>

        <section aria-labelledby="projects">
          <PixelTitle as="h2" id="projects">
            Projects
          </PixelTitle>
          <ul className="mt-9 grid gap-5 sm:grid-cols-2">
            {projects.map((project) => (
              <ProjectCard key={project.slug} project={project} level="h3" />
            ))}
          </ul>
          <Link href="/projects" className="link mt-7 inline-block py-1 text-[0.9063rem]">
            All projects
          </Link>
        </section>

        <section aria-labelledby="blog">
          <PixelTitle as="h2" id="blog">
            Blog
          </PixelTitle>
          <ul className="quiet-list mt-9">
            {posts.map((post) => (
              <PostRow key={post.slug} post={post} level="h3" />
            ))}
          </ul>
          <Link href="/blog" className="link mt-6 inline-block py-1 text-[0.9063rem]">
            All posts
          </Link>
        </section>
      </main>
      <Footer />
    </>
  );
}
