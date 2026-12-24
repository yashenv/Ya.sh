import { InnerPage } from "@/components/InnerPage";
import { PixelTitle } from "@/components/PixelTitle";
import { formatRange } from "@/lib/dates";
import { roles } from "@/lib/experience";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Work",
  description: "Yash Raj's work history: platform, backend and full stack roles in Go, Rust and cloud infrastructure.",
  path: "/experience",
  image: "experience",
});

export default function Experience() {
  return (
    <InnerPage section="/experience">
      <PixelTitle>Work</PixelTitle>
      <ul className="quiet-list mt-16">
        {roles.map((role) => (
          <li key={role.company}>
            <div className="meta">
              <p>{formatRange(role.start, role.end)}</p>
              <p>
                {role.location}, {role.type.toLowerCase()}
              </p>
            </div>
            <div>
              <h2 className="quiet-title">
                {role.position},{" "}
                <a href={role.url} className="name-link">
                  {role.company}
                </a>
              </h2>
              <ul className="quiet-text mt-3 grid gap-2">
                {role.points.map((point) => (
                  <li key={point} className="pixel-bullet">
                    {point}
                  </li>
                ))}
              </ul>
              <p className="meta mt-4">{role.skills.join(", ")}</p>
            </div>
          </li>
        ))}
      </ul>
    </InnerPage>
  );
}
