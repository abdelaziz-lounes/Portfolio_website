import type { Metadata } from "next";
import { Instrument_Serif, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import LenisProvider from "@/components/layout/LenisProvider";

const sans = Space_Grotesk({
  variable: "--font-sans-family",
  subsets: ["latin"],
});

const mono = JetBrains_Mono({
  variable: "--font-mono-family",
  subsets: ["latin"],
});

const serif = Instrument_Serif({
  variable: "--font-serif-family",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Abdelaziz Lounes | AI & Data Engineer",
  description: "Portfolio of Abdelaziz Lounes, AI & Machine Learning engineer in Paris: generative AI, RAG, multi-agent systems and MLOps.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${sans.variable} ${mono.variable} ${serif.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-midnight text-text font-sans selection:bg-primary selection:text-midnight">
        <LenisProvider>
          {children}
        </LenisProvider>
      </body>
    </html>
  );
}
