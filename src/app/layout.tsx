import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Hafiz Arham — AI Engineer | Agentic AI & Automation Specialist",
  description:
    "Portfolio of Hafiz Arham — AI Engineer specializing in Agentic AI, AI Automation, WhatsApp AI Agents, RAG Systems, Multi-Agent Workflows, and LLM-powered applications.",
  keywords: [
    "AI Engineer",
    "Agentic AI",
    "AI Automation",
    "WhatsApp AI Agent",
    "RAG",
    "LangChain",
    "CrewAI",
    "Next.js",
    "Portfolio",
    "Hafiz Arham",
  ],
  authors: [{ name: "Hafiz Arham" }],
  openGraph: {
    title: "Hafiz Arham — AI Engineer | Agentic AI & Automation Specialist",
    description:
      "AI Engineer specializing in Agentic AI, AI Automation, WhatsApp AI Agents, and LLM-powered applications.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hafiz Arham — AI Engineer",
    description:
      "AI Engineer specializing in Agentic AI, AI Automation, and LLM-powered applications.",
  },
  robots: "index, follow",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="min-h-screen antialiased" style={{ fontFamily: "var(--font-inter)" }}>
        {children}
      </body>
    </html>
  );
}
