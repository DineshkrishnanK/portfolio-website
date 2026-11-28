import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import { MotionProvider } from "@/components/MotionProvider";
import { profile } from "@/content/profile";
import "./globals.css";

const sans = Geist({ subsets: ["latin"], variable: "--font-geist-sans", display: "swap" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" });

export const metadata: Metadata = {
  // Origin only: Next adds the basePath (e.g. /portfolio-website) to image URLs itself.
  metadataBase: new URL(new URL(profile.siteUrl).origin),
  title: `${profile.name} | ${profile.title}`,
  description: profile.metaDescription,
  authors: [{ name: profile.name, url: profile.links.linkedin }],
  openGraph: {
    type: "profile",
    title: `${profile.name} | ${profile.title}`,
    description: profile.metaDescription,
    siteName: profile.name,
  },
  twitter: { card: "summary_large_image", title: `${profile.name} | ${profile.title}`, description: profile.metaDescription },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f4f6fa" },
    { media: "(prefers-color-scheme: dark)", color: "#070b14" },
  ],
  colorScheme: "dark light",
};

/** Runs before first paint: saved choice first, then the system theme. Prevents a theme flash. */
const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark"){t=matchMedia("(prefers-color-scheme: light)").matches?"light":"dark"}document.documentElement.dataset.theme=t}catch(e){document.documentElement.dataset.theme="dark"}})()`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${sans.variable} ${mono.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
