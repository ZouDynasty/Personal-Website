import type { Metadata, Viewport } from "next";
import { Kalam } from "next/font/google";
import { site } from "@/lib/site";
import "./globals.css";

const kalam = Kalam({
  variable: "--font-kalam",
  subsets: ["latin"],
  weight: ["300", "400", "700"],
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
    <html lang="en" className={`${kalam.variable} bg-background antialiased`}>
      <body className="min-h-dvh bg-background font-sans text-lg text-foreground">{children}</body>
    </html>
  );
}
