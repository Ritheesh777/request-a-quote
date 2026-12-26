import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({ variable: "--font-jakarta", subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: "Request a Quote", template: "%s | Request a Quote" },
  description: "Post a home service job in the UAE and compare quotes from providers.",
};

export const viewport: Viewport = { themeColor: "#14163a", viewportFit: "cover" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={jakarta.variable}>
      <body className="min-h-svh font-sans antialiased">{children}</body>
    </html>
  );
}
