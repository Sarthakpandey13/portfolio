import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sarthak Pandey — Senior Software Developer",
  description: "Senior Software Developer specializing in Node.js, React, AWS. Building production systems at Podo Sphere Technologies, Jaipur.",
  keywords: ["Sarthak Pandey", "Software Developer", "Node.js", "React", "AWS", "Jaipur", "Full Stack"],
  openGraph: {
    title: "Sarthak Pandey — Senior Software Developer",
    description: "Node.js · React · AWS · Building real production systems.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}
