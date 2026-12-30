import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { AiHelpWidget } from "@/components/AiHelpWidget";
import { siteConfig } from "@/data/site";
import "./globals.css";

/**
 * Custom Fonts:
 * Once you place your font files in /public/fonts/, import `localFont` from
 * `next/font/local`, define your font variable, and attach it to <html>.
 */

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.name} — Help & Documentation`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col font-sans bg-surface text-[var(--text-primary)]">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <AiHelpWidget />
      </body>
    </html>
  );
}
