import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "@fontsource/caveat/latin-500.css";
import "./globals.css";
import "./portfolio.css";

export const metadata: Metadata = {
  title: "Rudraksh Kumar | Full-Stack Software Engineer",
  description:
    "Full-stack engineer in Himachal Pradesh, India. Explore BrandFlight, Nexus and PahariKnits, built with React, Node.js and PostgreSQL.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={GeistSans.variable + " " + GeistMono.variable}>
      <body>{children}</body>
    </html>
  );
}
