import type { Metadata, Viewport } from "next";
import { Shantell_Sans } from "next/font/google";
import { site } from "@/lib/site";
import "./globals.css";

const shantell = Shantell_Sans({
  variable: "--font-shantell",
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
    <html lang="en" className={`${shantell.variable} bg-background antialiased`}>
      <body className="min-h-dvh bg-background font-sans text-lg text-foreground">{children}</body>
    </html>
  );
}
