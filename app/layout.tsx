import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "VocalSynth Studio",
  description: "Prototype UI for a vocal synthesizer workstation"
};

export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko">
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
