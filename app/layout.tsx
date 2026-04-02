import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "SolvexAI - AI Integration Simplified",
  description: "Transform your business with cutting-edge AI solutions. Four divisions: Development, Lead Generation, Marketing & Creative, and Consulting.",
  keywords: ["AI", "Integration", "Development", "Lead Generation", "Marketing", "Consulting", "Automation"],
  authors: [{ name: "SolvexAI" }],
  openGraph: {
    title: "SolvexAI - AI Integration Simplified",
    description: "Four divisions. Infinite possibilities.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
