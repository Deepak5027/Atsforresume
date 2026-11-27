import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { BRAND_CONFIG } from "@/config/brand";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: `${BRAND_CONFIG.name} - ${BRAND_CONFIG.tagline}`,
  description: BRAND_CONFIG.description,
  keywords: [...BRAND_CONFIG.keywords],
  authors: [{ name: BRAND_CONFIG.name }],
  metadataBase: new URL(BRAND_CONFIG.url),
  openGraph: {
    title: `${BRAND_CONFIG.name} - Honest ATS Resume Optimization`,
    description: BRAND_CONFIG.description,
    url: BRAND_CONFIG.url,
    siteName: BRAND_CONFIG.name,
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className={`${inter.className} min-h-screen flex flex-col bg-background text-foreground`}>
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
