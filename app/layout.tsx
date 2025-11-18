import type React from "react";
import type { Metadata } from "next";
import { Space_Grotesk, DM_Sans } from "next/font/google";
import "./globals.css";
import MetaPixel from "@/components/MetaPixel";
import Head from "next/head";
import LogRocketProvider from "@/components/logrocket-provider";
import { useEffect } from "react";
import LogRocket from "logrocket";

// const spaceGrotesk = Space_Grotesk({
//   subsets: ["latin"],
//   display: "swap",
//   variable: "--font-space-grotesk",
// })
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "700"], // pick what you actually use
  display: "swap",
  variable: "--font-space-grotesk", // will map to Tailwind below
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-dm-sans",
});

export const metadata: Metadata = {
  title: "ApplyAway, concierge for your job search",
  description: "Your automated job application platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${dmSans.variable} antialiased`}
    >
      <body>
        <LogRocketProvider />
        <MetaPixel />
        {children}
      </body>
    </html>
  );
}
