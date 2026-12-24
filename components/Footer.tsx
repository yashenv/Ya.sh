import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="gutter mt-auto flex flex-wrap items-center gap-x-7 gap-y-2 border-t border-line py-8 text-dusk">
      <p className="mr-auto max-sm:w-full">© Yash Raj</p>
      {site.social.map((link) => (
        <a key={link.href} href={link.href} rel="me" className="py-1 hover:text-visor">
          {link.label}
        </a>
      ))}
    </footer>
  );
}
