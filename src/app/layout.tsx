import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-geist-sans", display: "swap" });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap" });

export const metadata: Metadata = {
  title: "Jain&Bros — ACCA Global Bookkeeping & Business Management",
  description: "ACCA-led international bookkeeping, financial problem solving, website & app development, and dedicated human business management. Professional, cheap, global — for startups to enterprises.",
  metadataBase: new URL("https://jainandbros.example.com"),
  openGraph: {
    title: "Jain&Bros — Your Global Bookkeeping & Business Partner",
    description: "ACCA-certified team managing your books, finances, accounts and digital presence worldwide — professionally & affordably.",
    type: "website",
  },
  icons: { icon: "/3.jpeg" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${jakarta.variable} scroll-smooth`}>
      <body className="min-h-screen bg-slate-50 text-slate-900 antialiased overflow-x-hidden">{children}</body>
    </html>
  );
}
