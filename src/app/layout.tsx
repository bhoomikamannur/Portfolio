import type { Metadata } from "next";
import "@fontsource-variable/fraunces";
import "@fontsource-variable/syne";
import "@fontsource-variable/literata";
import "@/styles/globals.css";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { GrowthLine } from "@/components/motion/GrowthLine";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: { default: `${site.name} · ${site.role}`, template: `%s · ${site.name}` },
  description: site.description,
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  openGraph: { title: `${site.name} · ${site.role}`, description: site.description, images: ["/og.png"], type: "website" },
  twitter: { card: "summary_large_image", images: ["/og.png"] },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <noscript><style>{".reveal{opacity:1!important;transform:none!important}"}</style></noscript>
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:bg-paper focus:p-3">Skip to content</a>
        <GrowthLine />
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
