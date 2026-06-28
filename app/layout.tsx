import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Peakline Studio — White-Label Growth Partner for Agencies",
  description:
    "Peakline Studio delivers premium white-label web design, AI automation, SEO, Google Ads, and more — so your agency scales without hiring. Invisible execution, your brand.",
  keywords:
    "white label agency, white label web design, white label SEO, agency fulfillment, white label marketing",
  openGraph: {
    title: "Peakline Studio — White-Label Growth Partner for Agencies",
    description:
      "Scale your agency without the overhead. We deliver under your brand.",
    type: "website",
    url: "https://scalehaus.io",
  },
  twitter: {
    card: "summary_large_image",
    title: "Peakline Studio — White-Label Growth Partner for Agencies",
    description:
      "Scale your agency without the overhead. We deliver under your brand.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geist.variable} h-full antialiased dark`}>
      <body className="min-h-full flex flex-col bg-[#080b14] text-[#f0f4ff]">
        {children}
      </body>
    </html>
  );
}
