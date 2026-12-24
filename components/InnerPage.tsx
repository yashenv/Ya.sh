import Link from "next/link";
import type { ReactNode } from "react";
import { Footer } from "./Footer";
import { Nav } from "./Nav";
import { PixelName } from "./PixelName";
import { VisorScene } from "./VisorScene";

export function InnerPage({ section, children }: { section: string; children: ReactNode }) {
  return (
    <>
      <header className="column flex items-center py-5 text-[0.9688rem]">
        <Link href="/" aria-label="Ya.sh, home" className="py-2 hover:text-visor">
          <PixelName className="h-[21px] w-[75px]" />
        </Link>
        <Nav current={section} />
      </header>
      <main id="main" className="column pt-16 pb-20 sm:pt-24">
        {children}
      </main>
      <div className="mt-auto">
        <VisorScene mode="footer" />
        <Footer className="column" />
      </div>
    </>
  );
}
