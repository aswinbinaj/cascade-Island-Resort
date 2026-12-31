import type { Metadata } from "next";
import { Newsreader, Source_Sans_3 } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { RESORT_INFO } from "@/data/resort";

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-newsreader",
  display: "swap",
});

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-source-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: {
    default: `${RESORT_INFO.name} — Private Kerala-Inspired Island Resort`,
    template: `%s | ${RESORT_INFO.name}`,
  },
  description:
    "Discover Cascade Island, a tranquil Kerala-inspired private island sanctuary where serene backwaters, timeless architecture, and refined hospitality meet.",
  keywords: [
    "Cascade Island",
    "luxury island resort",
    "Kerala backwater resort",
    "private island retreat",
    "boutique sanctuary Kerala",
    "luxury hospitality India",
  ],
  icons: {
    icon: [
      { url: "/logo/cascade-island-logo.png", type: "image/png" },
    ],
    shortcut: "/logo/cascade-island-logo.png",
    apple: "/logo/cascade-island-logo.png",
  },
  openGraph: {
    type: "website",
    siteName: RESORT_INFO.name,
    title: `${RESORT_INFO.name} — Beyond the Ordinary. Into the Extraordinary.`,
    description:
      "A secluded Kerala-inspired island sanctuary shaped by tranquil backwaters, warm timber architecture, and unhurried hospitality.",
    images: [{ url: "/images/property/lagoon-aerial.jpg", width: 1800, height: 1350, alt: "Cascade Island calm emerald backwaters and mangroves" }],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${newsreader.variable} ${sourceSans.variable}`}>
      <body className="min-h-screen flex flex-col bg-warm-ivory text-charcoal antialiased">
        <ScrollProgress />
        <Header />
        <main className="flex-1 w-full">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
