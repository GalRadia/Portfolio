import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { ShellProvider } from "@/components/shell/ShellProvider";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://galradia.com"),
  title: "Gal Radia - Software Engineer",
  description:
    "Gal Radia builds backends, APIs, and AI-native products end to end. C#/.NET, Python, React. Cap2Cook, Receipto, Artificial Scheduler.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`dark ${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="grid-bg min-h-full flex flex-col bg-background text-foreground">
        <ShellProvider>{children}</ShellProvider>
      </body>
    </html>
  );
}
