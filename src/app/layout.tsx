import type { Metadata } from "next";
import { Cormorant_Garamond, IBM_Plex_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-cormorant",
});

const jakarta = Plus_Jakarta_Sans({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-jakarta",
});

const ibmMono = IBM_Plex_Mono({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-ibm-mono",
});

export const metadata: Metadata = {
  title: "ATELIER CORRIDOR OS — Global Modest Luxury & D2C Expansion Engine | Romanna Dada",
  description:
    "Live cross-border luxury & frontier D2C expansion engine for London (GBP), Dubai (AED), Riyadh (SAR), and Kuala Lumpur (MYR). Real-time FX, UK DCTS tariff modeling, competitive positioning, and legal governance.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jakarta.variable} ${ibmMono.variable}`}
    >
      <body className="font-sans antialiased selection:bg-[#140f12] selection:text-[#f7f4ee]">
        {children}
      </body>
    </html>
  );
}
