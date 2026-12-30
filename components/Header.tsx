import Link from "next/link";
import { site } from "@/lib/site";
import { XMark } from "./XMark";

/** `current` is the address of the section being read; leave it out on the home page. */
export function Header({ current }: { current?: string }) {
  return (
    <header className="site-header">
      <div className="glass column">
        <Link href="/" aria-label="Ya.sh, home" className="py-3 text-visor">
          {/* The visor */}
          <svg viewBox="0 0 13 6" aria-hidden="true" fill="currentColor" className="h-[18px] w-[39px]">
            <path className="text-dusk" fill="currentColor" d="M1 0h11v1H1zM0 1h1v4H0zM12 1h1v4h-1zM1 5h4v1H1zM8 5h4v1H8z" />
            <path d="M2 2h9v2H2z" />
            <path fill="#fff" d="M3 2h2v2H3z" />
          </svg>
        </Link>
        {/* Phones show only Work, Blog and GitHub. */}
        <nav aria-label="Main" className="ml-auto flex items-center gap-5 sm:gap-7">
          {site.nav.map((item) => (
            <Link key={item.href} href={item.href} aria-current={item.href === current ? "true" : undefined} className={`nav-link ${item.href === "/projects" ? "max-sm:hidden" : ""}`}>
              {item.label}
            </Link>
          ))}
          <a href={site.social[0].href} className="nav-link">
            GitHub
          </a>
          {site.social.map(
            (link) =>
              link.x && (
                <a key={link.href} href={link.href} rel="me" aria-label={`X, ${link.label}`} title={link.label} className="nav-link max-sm:hidden">
                  <XMark number={link.x} />
                </a>
              ),
          )}
        </nav>
      </div>
    </header>
  );
}
