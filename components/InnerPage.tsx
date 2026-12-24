import Link from "next/link";
import type { ReactNode } from "react";
import { Nav } from "./Nav";
import { PixelName } from "./PixelName";
import { VisorScene } from "./VisorScene";

export function InnerPage({ children }: { children: ReactNode }) {
  return (
    <>
      <header className="gutter flex items-center py-4">
        <Link href="/" aria-label="Ya.sh, home" className="py-2 hover:text-visor">
          <PixelName className="h-[21px] w-[75px]" />
        </Link>
        <Nav />
      </header>
      <VisorScene mode="band" />
      <main id="main" className="gutter max-w-[100rem] pt-14 pb-24 sm:pt-20">
        {children}
      </main>
    </>
  );
}
