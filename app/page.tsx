import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { PixelIcon } from "@/components/PixelIcon";
import { PixelName } from "@/components/PixelName";
import { PostRow } from "@/components/PostRow";
import { VisorScene } from "@/components/VisorScene";
import { getPosts, getProjects } from "@/lib/content";
import { formatRange } from "@/lib/dates";
import { roles } from "@/lib/experience";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";

export const metadata = pageMetadata({ description: site.description, path: "/", image: "home" });

export default function Home() {
  const projects = getProjects().filter((project) => project.featured);
  const posts = getPosts().slice(0, 3);

  return (
    <>
      <VisorScene mode="hero">
        <header className="gutter absolute inset-x-0 top-0 flex py-4">
          <Nav />
        </header>
        <div className="gutter scene-text">
          <h1>
            <PixelName className="scene-name" data-scene-name />
          </h1>
          <div className="scene-intro" data-scene-calm>
            <p className="text-[clamp(1.5rem,2.3vw,2rem)] leading-tight font-medium tracking-tight">
              Curious developer / hacker.
              <br />
              Life at extremes.
            </p>
            <p className="mt-3 text-dusk">Platform intern at Aftershoot, working in Go, Rust and Terraform.</p>
          </div>
        </div>
      </VisorScene>

      <main id="main" className="gutter grid max-w-[100rem] gap-20 py-20 sm:gap-24 sm:py-24">
        <section aria-labelledby="work">
          <h2 id="work" className="section-title">
            Work
          </h2>
          <ul>
            {roles.map((role) => (
              <li key={role.company} className="row">
                <p className="text-dusk">{formatRange(role.start, role.end)}</p>
                <div>
                  <h3 className="row-title">
                    {role.position}, {role.company}
                  </h3>
                  <p className="mt-1 max-w-[62ch] text-dusk">{role.points[0]}</p>
                </div>
              </li>
            ))}
          </ul>
          <Link href="/experience" className="link mt-4 inline-block py-1">
            Full work history
          </Link>
        </section>

        <section aria-labelledby="projects">
          <h2 id="projects" className="section-title">
            Projects
          </h2>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
            {projects.map((project) => (
              <li key={project.slug}>
                <Link href={`/projects/${project.slug}`} className="group block">
                  <PixelIcon slug={project.slug} className="mb-4 size-20 text-visor sm:size-27" />
                  <h3 className="row-title group-hover:text-visor">{project.title}</h3>
                  <p className="mt-1 leading-snug text-dusk">{project.description}</p>
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/projects" className="link mt-8 inline-block py-1">
            All projects
          </Link>
        </section>

        <section aria-labelledby="blog">
          <h2 id="blog" className="section-title">
            Blog
          </h2>
          <ul>
            {posts.map((post) => (
              <PostRow key={post.slug} post={post} />
            ))}
          </ul>
          <Link href="/blog" className="link mt-4 inline-block py-1">
            All posts
          </Link>
        </section>
      </main>
      <Footer />
    </>
  );
}
