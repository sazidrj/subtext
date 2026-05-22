import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Subtext — Read what they actually said",
  description:
    "Paste any YouTube link. Get a clean, timestamped transcript you can search, chat with, highlight, and export — in seconds.",
  openGraph: {
    title: "Subtext — YouTube Transcript AI",
    description: "Instant AI-powered transcripts from any YouTube video.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          fontFamily: "var(--font-geist-sans), ui-sans-serif, system-ui, sans-serif",
        }}
      >
        <div className="grain" aria-hidden />
        {children}
      </body>
    </html>
  );
}
