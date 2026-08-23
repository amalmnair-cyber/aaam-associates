import type { Metadata } from "next";
import { Zilla_Slab, Work_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { site } from "@/data/content";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

const zillaSlab = Zilla_Slab({
  variable: "--font-zilla-slab",
  weight: ["500", "600", "700"],
  subsets: ["latin"],
  display: "swap",
});

const workSans = Work_Sans({
  variable: "--font-work-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.brand} — ${site.tagline}`,
    template: `%s — ${site.brand}`,
  },
  description: site.description,
  keywords: [
    "insurance agent Kerala",
    "LIC agent Thrissur",
    "vehicle insurance Kechery",
    "health insurance agent",
    "RTO services Thrissur",
    site.brand,
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title: site.brand,
    description: site.description,
    type: "website",
    url: site.url,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${zillaSlab.variable} ${workSans.variable}`}>
      <body className="flex min-h-screen flex-col bg-paper font-sans text-ink antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
