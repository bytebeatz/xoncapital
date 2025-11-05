import type { Metadata, Viewport } from "next";
import "@/app/globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

/** SEO metadata (title, description, etc.) */
export const metadata: Metadata = {
  title: "XON Capital — Crypto Long/Short",
  description: "Institutional crypto long/short. Process over noise.",
};

/** Viewport configuration (for themeColor etc.) */
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0b0b0c" },
  ],
  colorScheme: "light dark",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full">
      <body
        className={`${inter.variable} min-h-screen bg-background text-foreground antialiased font-sans`}
      >
        <Navbar /> {/* 👈 your top navigation bar */}
        <main>{children}</main>
        <Footer /> {/* 👈 footer stays consistent */}
      </body>
    </html>
  );
}
