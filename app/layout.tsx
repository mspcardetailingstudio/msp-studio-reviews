import type { Metadata } from "next";
import { Oswald, Inter, Space_Mono } from "next/font/google";
import "./globals.css";

const oswald = Oswald({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-oswald",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-space-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "MSP Car Detailing Studio | Precision Detailing & Ceramic Coating",
  description:
    "MSP Car Detailing Studio — premium car detailing, ceramic coating, paint protection film and paint correction. Transforming cars into showpieces.",
  keywords: [
    "car detailing",
    "ceramic coating",
    "paint protection film",
    "PPF",
    "car wash studio",
    "MSP detailing",
  ],
  openGraph: {
    title: "MSP Car Detailing Studio",
    description: "Transforming Cars Into Showpieces.",
    images: ["/logo.webp"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${oswald.variable} ${inter.variable} ${spaceMono.variable}`}>
      <body className="font-body antialiased">{children}</body>
    </html>
  );
}
