import Link from "next/link";
import { site } from "@/lib/site";

/** `current` is the address of the section being read. */
export function Nav({ current }: { current?: string }) {
  const tone = (href: string) => (current && href !== current ? "text-dusk" : "");
  return (
    <nav aria-label="Main" className="ml-auto flex gap-5 sm:gap-7">
      {site.nav.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          aria-current={item.href === current ? "true" : undefined}
          className={`py-2 hover:text-visor ${tone(item.href)}`}
        >
          {item.label}
        </Link>
      ))}
      <a href={site.social[0].href} className={`py-2 hover:text-visor max-[25rem]:hidden ${tone("")}`}>
        GitHub
      </a>
    </nav>
  );
}
