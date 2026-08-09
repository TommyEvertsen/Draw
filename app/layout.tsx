import type { Metadata } from "next";
import { Geist, Geist_Mono, Fontdiner_Swanky } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const fontdinerSwanky = Fontdiner_Swanky({
  variable: "--font-fontdiner-swanky",
  weight: "400",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Lucky draw",
  description: "Cannot decide? draw!",
  applicationName: "Lucky draw",
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    title: "Lucky draw",
    statusBarStyle: "default",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${fontdinerSwanky.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
