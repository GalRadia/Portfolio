import type { Metadata } from "next";
import { IBM_Plex_Sans, Source_Serif_4 } from "next/font/google";
import { JsonLd } from "@/components/JsonLd";
import { Masthead, SiteFooter } from "@/components/site/Chrome";
import { contact, hero } from "@/lib/content";
import "./globals.css";

const display = Source_Serif_4({ variable: "--fd", subsets: ["latin"] });
const body = IBM_Plex_Sans({ variable: "--fb", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://www.galradia.io"),
  title: "Gal Radia - Software Engineer",
  description:
    "Gal Radia is a software engineer working across the stack, with a focus on the backend: APIs, data and services in C#/.NET, Java, Node.js and Python, plus React and Android apps. Cap2Cook, Receipto, Artificial Scheduler, Job-Hunt Focus.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} h-full`}>
      <body className="flex min-h-full flex-col bg-background font-body text-foreground">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-foreground focus:px-4 focus:py-2 focus:text-white">
          Skip to content
        </a>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Person",
            name: hero.name,
            jobTitle: hero.role,
            url: "https://www.galradia.io",
            sameAs: [contact.github, contact.linkedin],
          }}
        />
        <Masthead />
        <div className="flex-1">{children}</div>
        <SiteFooter />
      </body>
    </html>
  );
}
