import { InnerPage } from "@/components/InnerPage";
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
    <InnerPage>
      <h1 className="page-title">Work</h1>
      <ul className="mt-12">
        {roles.map((role) => (
          <li key={role.company} className="row">
            <div className="text-dusk">
              <p>{formatRange(role.start, role.end)}</p>
              <p>
                {role.location}, {role.type.toLowerCase()}
              </p>
            </div>
            <div className="max-w-[66ch]">
              <h2 className="row-title">
                {role.position},{" "}
                <a href={role.url} className="link">
                  {role.company}
                </a>
              </h2>
              <ul className="mt-3 grid list-disc gap-2 pl-5 marker:text-visor">
                {role.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <p className="mt-3 text-dusk">{role.skills.join(", ")}</p>
            </div>
          </li>
        ))}
      </ul>
    </InnerPage>
  );
}
