import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = "https://karugueric.com";
const title = "Eric Karugu, Fullstack Engineer & System Architect";
const description =
  "Nairobi-based fullstack engineer, ex Co-Founder & CTO of Fleetsimplify. Building financial infrastructure, mobility platforms, and AI-era products, from Instadriver to WordWeave and FuelKenya.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  keywords: [
    "Eric Karugu",
    "Fullstack Engineer",
    "System Architect",
    "Fleetsimplify",
    "Nairobi Software Engineer",
    "NestJS",
    "Next.js Developer Kenya",
  ],
  authors: [{ name: "Eric Karugu", url: siteUrl }],
  openGraph: {
    title,
    description,
    url: siteUrl,
    siteName: "Eric Karugu",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    creator: "@karugu_eric",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <Script
          defer
          data-site-id="5410fbdd2442"
          src="https://silo.wordweav.com/monitor.js"
        />
      </body>
    </html>
  );
}
