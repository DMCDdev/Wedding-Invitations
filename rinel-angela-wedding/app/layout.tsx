import type { Metadata, Viewport } from "next";
import { Source_Serif_4, Dancing_Script, DM_Sans } from "next/font/google";
import "./globals.css";

const serif = Source_Serif_4({ subsets: ["latin"], weight: ["400", "600"], style: ["normal", "italic"], variable: "--font-serif" });
const script = Dancing_Script({ subsets: ["latin"], weight: ["500"], variable: "--font-script" });
const sans = DM_Sans({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "Rinel & Angela Kate · 01.23.2027",
  description: "You are invited to celebrate the wedding of Rinel and Angela Kate.",
};

export const viewport: Viewport = { themeColor: "#ffffff", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${script.variable} ${sans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
