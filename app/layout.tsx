import type { Metadata, Viewport } from "next";
import { Patrick_Hand } from "next/font/google";
import { site } from "@/lib/site";
import "./globals.css";

const patrick = Patrick_Hand({
  weight: "400",
  variable: "--font-patrick",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: site.name,
  description: site.tagline,
};

export const viewport: Viewport = {
  themeColor: "#24312c",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${patrick.variable} bg-background antialiased`}>
      <body className="min-h-dvh bg-background font-sans text-lg text-foreground">{children}</body>
    </html>
  );
}
