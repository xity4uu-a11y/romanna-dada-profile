import type { Metadata } from "next";
import { DM_Mono, Outfit, Playfair_Display } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-playfair",
});

const outfit = Outfit({
  weight: ["300", "400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-outfit",
});

const dmMono = DM_Mono({
  weight: ["400", "500"],
  subsets: ["latin"],
  variable: "--font-dm-mono",
});

export const metadata: Metadata = {
  title: "ROMANNA DADA — Global Investor, Exited Founder & Barrister",
  description:
    "London, Dubai, Kuala Lumpur, Karachi. UK-trained barrister, ex-Morgan Stanley banker, exited founder of Haute Élan (2018), GP at Flyfwd Ventures, Forbes-featured investor & Shark Tank Pakistan founding Shark.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${outfit.variable} ${dmMono.variable}`}
    >
      <body className="font-sans antialiased selection:bg-[#c8a97e] selection:text-[#0e090b]">
        {children}
      </body>
    </html>
  );
}
