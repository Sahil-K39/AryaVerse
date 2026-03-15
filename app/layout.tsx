import type { Metadata } from "next";
import type { ReactNode } from "react";

import { AuthProvider } from "@/components/AuthProvider";
import { ScrollRevealManager } from "@/components/scroll-reveal-manager";

import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "AdSpark",
    template: "%s | AdSpark",
  },
  description:
    "AdSpark is an AI-powered campaign generator for small businesses, built with Next.js App Router, TypeScript, and Tailwind CSS.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="relative antialiased">
        <div
          aria-hidden
          className="pointer-events-none fixed inset-x-0 top-0 -z-10 h-[400px] bg-[radial-gradient(circle_at_top,_rgba(255,202,115,0.18),transparent_55%)]"
        />
        <AuthProvider>
          <ScrollRevealManager />
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
