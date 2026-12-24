import { site } from "@/lib/site";

export function Footer({ className = "gutter" }: { className?: string }) {
  return (
    <footer className="mt-auto border-t border-hair text-[0.9688rem] text-dusk">
      <div className={`${className} flex flex-wrap items-center gap-x-7 gap-y-2 py-7`}>
        <p className="mr-auto max-sm:w-full">© Yash Raj</p>
        {site.social.map((link) => (
          <a key={link.href} href={link.href} rel="me" className="py-1 hover:text-visor">
            {link.label}
          </a>
        ))}
      </div>
    </footer>
  );
}
