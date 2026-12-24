import type { ReactNode } from "react";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { VisorScene } from "./VisorScene";

export function InnerPage({ section, children }: { section: string; children: ReactNode }) {
  return (
    <>
      <Header current={section} />
      <main id="main" className="column pt-32 pb-20 sm:pt-40">
        {children}
      </main>
      <div className="mt-auto">
        <VisorScene mode="footer" />
        <Footer />
      </div>
    </>
  );
}
