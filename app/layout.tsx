import type { Metadata, Viewport } from "next";
import { Caveat, JetBrains_Mono } from "next/font/google";
import { site } from "@/lib/site";
import "./globals.css";

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  weight: ["500", "700"],
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: `${site.name} — ${site.role}`,
  description: site.tagline,
};

export const viewport: Viewport = {
  themeColor: "#f6f8fb",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${caveat.variable} ${jetbrains.variable} bg-background antialiased`}
    >
      <body className="graph-paper min-h-dvh font-sans text-foreground">
        {children}
      </body>
    </html>
  );
}
