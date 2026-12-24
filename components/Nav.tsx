import Link from "next/link";
import { site } from "@/lib/site";

export function Nav() {
  return (
    <nav aria-label="Main" className="ml-auto flex gap-5 sm:gap-7">
      {site.nav.map((item) => (
        <Link key={item.href} href={item.href} className="py-2 hover:text-visor">
          {item.label}
        </Link>
      ))}
      <a href={site.social[0].href} className="py-2 hover:text-visor max-[25rem]:hidden">
        GitHub
      </a>
    </nav>
  );
}
