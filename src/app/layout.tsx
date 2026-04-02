import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { LenisProvider } from "@/components/providers/lenis-provider";
import { IntroLoader } from "@/components/loading/intro-loader";
import { SiteNav } from "@/components/layout/SiteNav";
import { JsonLd } from "@/components/seo/JsonLd";
import { CinematicGrain } from "@/components/ambient/CinematicGrain";
import { site } from "@/content/site";
import { getMetadataBase, getPublicSiteUrl } from "@/lib/site-url";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const baseUrl = getPublicSiteUrl();

export const metadata: Metadata = {
  metadataBase: getMetadataBase(),
  title: {
    default: `${site.name} — ${site.role}`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  keywords: [
    "UI developer",
    "UX designer",
    "Next.js",
    "React",
    "TypeScript",
    "Tailwind CSS",
    "Drupal headless",
    "design systems",
    "Core Web Vitals",
    "SEO",
  ],
  authors: [{ name: site.name }],
  openGraph: {
    title: `${site.name} — ${site.role}`,
    description: site.description,
    url: baseUrl,
    siteName: site.name,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.role}`,
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f8fafc" },
    { media: "(prefers-color-scheme: dark)", color: "#030712" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} h-full font-sans antialiased`}>
      <body className="min-h-full bg-background text-foreground">
        <JsonLd />
        <CinematicGrain />
        <ThemeProvider>
          <LenisProvider>
            <IntroLoader />
            <SiteNav />
            <div className="flex min-h-full flex-col">{children}</div>
          </LenisProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
