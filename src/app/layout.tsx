import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sy Gold Ayomide — Official Artist Website",
  description:
    "The New Era of Afro-Fusion. Lagos-born frequency for every city that never sleeps. Official site of Sy Gold Ayomide — Nigerian singer, songwriter & Afro-soul artist.",
  keywords: [
    "Sy Gold Ayomide",
    "Afro-Fusion",
    "Nigerian Music",
    "Afrobeats",
    "Lagos",
    "ACTIVATED",
    "4+4 IMOLE",
  ],
  openGraph: {
    title: "Sy Gold Ayomide — Official Artist Website",
    description: "The New Era of Afro-Fusion",
    type: "website",
    locale: "en_NG",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="min-h-screen bg-[#0a0a0a] text-[#f5f0e8] antialiased">
        {children}
      </body>
    </html>
  );
}
