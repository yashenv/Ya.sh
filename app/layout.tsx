import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import { DM_Mono, Familjen_Grotesk } from "next/font/google";
import type { ReactNode } from "react";
import { site } from "@/lib/site";
import "./globals.css";

const familjen = Familjen_Grotesk({ subsets: ["latin"], variable: "--font-familjen", display: "swap" });
const mono = DM_Mono({ subsets: ["latin"], weight: ["300", "400"], variable: "--font-dm-mono", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
};

export const viewport: Viewport = { themeColor: "#090722", colorScheme: "dark" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${familjen.variable} ${mono.variable}`}>
      <body>
        <a href="#main" className="sr-only z-10 bg-sky px-4 py-2 text-night focus:not-sr-only focus:absolute focus:top-3 focus:left-3">
          Skip to content
        </a>
        {children}
        {/* Counts visits without cookies. Also has to be switched on in the Vercel dashboard. */}
        <Analytics />
      </body>
    </html>
  );
}
