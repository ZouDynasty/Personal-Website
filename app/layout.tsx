import type { Metadata, Viewport } from "next";
import { Architects_Daughter } from "next/font/google";
import { site } from "@/lib/site";
import "./globals.css";

const architects = Architects_Daughter({
  weight: "400",
  variable: "--font-architects",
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
    <html lang="en" className={`${architects.variable} bg-background antialiased`}>
      <body className="min-h-dvh bg-background font-sans text-lg text-foreground">{children}</body>
    </html>
  );
}
