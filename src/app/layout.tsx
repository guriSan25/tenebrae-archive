import type { Metadata } from "next";
import {
  Bodoni_Moda,
  Cinzel,
  Cinzel_Decorative,
  Instrument_Sans,
} from "next/font/google";
import type { ReactNode } from "react";
import { ThemeProvider } from "@/shared/components/themeProvider";
import { ToastViewport } from "@/shared/components/toastViewport";
import "./globals.css";

const cinzelDecorative = Cinzel_Decorative({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-gothic",
  display: "swap",
});

const bodoniModa = Bodoni_Moda({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-bodoni",
  display: "swap",
});

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-instrument",
  display: "swap",
});

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cinzel",
  display: "swap",
});

const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
).replace(/\/$/, "");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "TENEBRAE — Museo Digital de Arte Gótico & Claroscuro",
    template: "%s",
  },
  description:
    "Santuario curatorial bilingüe dedicado al arte gótico, el claroscuro, el simbolismo y la pintura profunda universal.",
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="es"
      suppressHydrationWarning
      className={`dark ${cinzelDecorative.variable} ${bodoniModa.variable} ${instrumentSans.variable} ${cinzel.variable}`}
    >
      <body className="min-h-screen bg-background font-sans text-foreground antialiased selection:bg-crimson selection:text-[#faf6ee]">
        <ThemeProvider>
          {children}
          <ToastViewport />
        </ThemeProvider>
      </body>
    </html>
  );
}
