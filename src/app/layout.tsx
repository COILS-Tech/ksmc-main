import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

// K-SMC Official Brand Fonts
const playfair = Playfair_Display({ 
  subsets: ["latin"],
  variable: '--font-playfair',
  display: 'swap',
});

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: "K-SMC Group | Real Estate Investments In Nigeria And South Africa",
    template: "%s | K-SMC Group",
  },
  description:
    "K-SMC Group connects real estate, finance, marketing, and management to deliver reliable real estate in Nigeria, joint ventures, smart investments, and cross-border opportunities in Nigeria and South Africa.",
  keywords: [
    "KSMC",
    "KSMC Group",
    "KSMCgroup",
    "real estate investments in Nigeria",
    "reliable real estate in Nigeria",
    "joint ventures",
    "smart investments",
    "solid investment opportunity in the south east of Nigeria",
    "Enugu properties",
    "Abuja properties",
    "Invest in South Africa from Nigeria",
  ],
  applicationName: "K-SMC Group",
  category: "real estate",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "K-SMC Group | Real Estate Investments In Nigeria And South Africa",
    description:
      "Explore K-SMC Group for reliable real estate in Nigeria, joint ventures, Enugu and Abuja properties, and South African investment opportunities for Nigerian buyers.",
    type: "website",
    siteName: "K-SMC Group",
  },
  twitter: {
    card: "summary_large_image",
    title: "K-SMC Group | Real Estate Investments In Nigeria And South Africa",
    description:
      "Reliable real estate in Nigeria, joint ventures, Enugu and Abuja properties, and South African investment opportunities for Nigerian investors.",
  },
  icons: {
    icon: '/favicon.ico',
    apple: '/apple-icon.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} ${playfair.variable} ${inter.className}`}>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
