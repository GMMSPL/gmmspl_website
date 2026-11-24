import type { Metadata } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  weight: ["500"],
});

export const metadata: Metadata = {
  title: "GMMSPL | Engineering, CAD/CAM Automation & Digital Manufacturing",
  description:
    "Precision engineering software, CAD/CAM customization, PLM consulting, and enterprise technical solutions.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-[#090D16] font-sans text-slate-100 antialiased selection:bg-[#00D2FF]/20 selection:text-[#00D2FF]">
        <Navbar />
        <main>{children}</main>
      </body>
    </html>
  );
}