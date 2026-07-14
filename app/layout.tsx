import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Founder Backer Capital | Eagle10 Ventures",
  description:
    "Early-stage technology-focused angel syndicate backing founders who build scalable, global startups from India. Founded 2021.",
  keywords: [
    "angel syndicate",
    "venture capital",
    "India startups",
    "early stage investing",
    "Eagle10 Ventures",
    "Founder Backer Capital",
  ],
  openGraph: {
    title: "Founder Backer Capital | Eagle10 Ventures",
    description:
      "Backing founders who leverage technology to build scalable and global startups from India.",
    type: "website",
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
