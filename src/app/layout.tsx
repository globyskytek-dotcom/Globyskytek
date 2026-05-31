import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Globyskytek Solutions | IT Consulting & Technology Services",
  description:
    "Globyskytek Solutions delivers cutting-edge IT consulting, cloud infrastructure, software development, and cybersecurity services. Based in Raleigh, NC.",
  keywords: [
    "IT consulting",
    "cloud services",
    "software development",
    "cybersecurity",
    "Raleigh NC",
    "Globyskytek Solutions",
  ],
  openGraph: {
    title: "Globyskytek Solutions",
    description:
      "IT consulting, cloud infrastructure, and software development in Raleigh, NC.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geist.variable} scroll-smooth`}>
      <body className="min-h-screen flex flex-col antialiased">{children}</body>
    </html>
  );
}
