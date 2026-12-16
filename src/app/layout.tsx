import type { Metadata } from "next";
import { Instrument_Serif, Inter } from "next/font/google";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const inter = Inter({
  weight: ["300", "400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Romanna Dada",
  description:
    "Romanna Dada — UK-trained barrister, three-time exited entrepreneur, founder of Haute Élan and London Modest Fashion Week, Head of Ventures, Partner at Flyfwd Ventures, and Shark Tank Pakistan investor.",
  openGraph: {
    title: "Romanna Dada",
    description:
      "Entrepreneur, venture investor, and UK-trained barrister across London, Dubai, Riyadh, and Karachi.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${instrumentSerif.variable} ${inter.variable}`}>
      <body className="bg-white font-sans text-[#111111] antialiased selection:bg-[#111111] selection:text-white">
        {children}
      </body>
    </html>
  );
}
