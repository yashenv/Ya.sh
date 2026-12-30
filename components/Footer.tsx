import { site } from "@/lib/site";
import { XMark } from "./XMark";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-hair text-[0.9688rem] text-dusk">
      <div className="column flex flex-wrap items-center gap-x-7 gap-y-2 py-7">
        <p className="mr-auto max-sm:w-full">© Yash Raj</p>
        {site.social.map((link) => (
          <a key={link.href} href={link.href} rel="me" aria-label={link.x ? `X, ${link.label}` : undefined} className="inline-flex items-center gap-1.5 py-1 hover:text-visor">
            {link.x && <XMark number={link.x} />}
            {link.label}
          </a>
        ))}
      </div>
    </footer>
  );
}
