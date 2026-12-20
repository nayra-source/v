import type { Metadata, Viewport } from "next";
import { Inter, Sora } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { APP } from "@/config/releases";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${APP.name} – Download`,
  description:
    "Download Viral Video Clipper (VVC) for macOS and Windows. Turn long videos into viral clips in seconds, 100% locally and offline.",
  openGraph: {
    title: `${APP.name} – Download`,
    description:
      "Turn long videos into viral clips in seconds. Local-first desktop app for macOS and Windows.",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: `${APP.name} – Download`,
    description:
      "Turn long videos into viral clips in seconds. Local-first desktop app for macOS and Windows.",
  },
};

export const viewport: Viewport = {
  themeColor: "#0f0f0f",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${sora.variable}`}>
      <body className="flex min-h-screen flex-col bg-bg text-text antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
