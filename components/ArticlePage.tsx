import type { ReactNode } from "react";
import { contentsOf, renderMarkdown } from "@/lib/content";
import { InnerPage } from "./InnerPage";

type Props = {
  section: string;
  heading: ReactNode;
  /** Small facts for the margin: date, tags, links. */
  facts: ReactNode;
  body: string;
};

/** A post or project: facts and contents in the margin, the text beside them. */
export async function ArticlePage({ section, heading, facts, body }: Props) {
  const html = await renderMarkdown(body);
  const contents = contentsOf(html);
  return (
    <InnerPage section={section}>
      <article className="grid gap-x-14 gap-y-10 lg:grid-cols-[13rem_minmax(0,1fr)]">
        <div className="lg:col-start-2">{heading}</div>
        <aside className="lg:row-span-2 lg:row-start-1">
          <div className="grid gap-7 lg:sticky lg:top-24">
            {facts}
            {contents.length > 1 && (
              <nav aria-label="On this page" className="text-[0.9063rem] leading-snug max-lg:hidden">
                <ul className="grid gap-2.5">
                  {contents.map((item) => (
                    <li key={item.id}>
                      <a href={`#${item.id}`} className="text-dusk hover:text-visor">
                        {item.text}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            )}
          </div>
        </aside>
        <div className="prose min-w-0 lg:col-start-2" dangerouslySetInnerHTML={{ __html: html }} />
      </article>
    </InnerPage>
  );
}
