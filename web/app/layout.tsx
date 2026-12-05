import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Manrope } from "next/font/google";
import "@xterm/xterm/css/xterm.css";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://pressure.sh"),
  title: "Pressure — Terminal-native memory investigation for macOS",
  description:
    "Find runaway processes, track memory growth, and capture diagnostic evidence from your terminal. Free and open source for macOS.",
  applicationName: "Pressure",
  keywords: ["macOS", "memory", "diagnostics", "terminal", "TUI", "open source"],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "Pressure",
    title: "Pressure — Find the pressure.",
    description:
      "Terminal-native memory investigation for macOS. Spot growth, inspect process trees, and capture evidence.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pressure — Find the pressure.",
    description: "Terminal-native memory investigation for macOS.",
  },
};

export const viewport: Viewport = {
  colorScheme: "dark",
  themeColor: "#090c10",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${manrope.variable} ${plexMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
