import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Mono, DM_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-cormorant",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
});

const dmMono = DM_Mono({
  weight: ["400", "500"],
  subsets: ["latin"],
  variable: "--font-dm-mono",
});

export const metadata: Metadata = {
  title: "Romanna Dada — Investor, Barrister & Founder",
  description:
    "Executive profile of Romanna Dada: UK-trained barrister, former Morgan Stanley investment banker, exited founder of Haute Élan, General Partner at Flyfwd Ventures, and founding investor on Shark Tank Pakistan.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${dmSans.variable} ${dmMono.variable}`}
    >
      <body className="font-sans antialiased selection:bg-[#1d1517] selection:text-[#fdfbf8]">
        {children}
      </body>
    </html>
  );
}
