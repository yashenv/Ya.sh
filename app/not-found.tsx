import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { VisorScene } from "@/components/VisorScene";

export const metadata: Metadata = { title: "Page not found • Ya.sh" };

export default function NotFound() {
  return (
    <>
      <Header />
      <VisorScene mode="off">
        <main id="main" className="column scene-text">
          <div className="w-fit max-w-[25rem]" data-scene-calm>
            <h1 className="page-title">Nothing at this address</h1>
            <p className="mt-4 text-dusk">The page may have moved, or the link has a typo.</p>
            <Link href="/" className="link mt-6 inline-block py-1">
              Go to the home page
            </Link>
          </div>
        </main>
      </VisorScene>
      <Footer />
    </>
  );
}
