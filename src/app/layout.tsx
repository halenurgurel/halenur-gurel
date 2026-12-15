import type { Metadata } from "next";
import { Caveat, Inter, Syne } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin", "latin-ext"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin", "latin-ext"],
  weight: ["500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://halenur-gurel.vercel.app"),
  title: {
    default: "Halenur Gürel · Social media & content",
    template: "%s · Halenur Gürel",
  },
  description:
    "Social media and content specialist: customer relations, brand content, data and my own creator channels.",
  openGraph: {
    title: "Halenur Gürel · Social media & content",
    description:
      "Social media and content specialist: customer relations, brand content, data and my own creator channels.",
    siteName: "Halenur Gürel",
    images: [
      {
        url: "/halenur-gurel.jpg",
        alt: "Halenur Gürel",
      },
    ],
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
    <html
      lang="en"
      className={`${inter.variable} ${syne.variable} ${caveat.variable}`}
    >
      <body className="min-h-screen antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
