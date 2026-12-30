import type { Metadata, Viewport } from "next";
import { DM_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-batcave-sans",
});

const mono = DM_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-batcave-mono",
});

export const metadata: Metadata = {
  title: {
    default: "BATCAVE — Independent software, built with intention",
    template: "%s — BATCAVE",
  },
  description:
    "Meet Alfred, Batcave’s cross-platform music player for synced lyrics, offline listening, playlists, and a library that stays yours. Explore Alfred first, then discover SideQuests and more Batcave projects.",
  openGraph: {
    title: "BATCAVE — Independent software, built with intention",
    description:
      "Explore the independent digital products and experiments created at Batcave.",
    type: "website",
  },
  icons: {
    icon: "/images/favicon.png",
    apple: "/images/favicon.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#09090B",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`bg-background ${jakarta.variable} ${mono.variable}`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
