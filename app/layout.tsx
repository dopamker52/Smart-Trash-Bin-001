import type { Metadata, Viewport } from "next";
import { Anuphan, IBM_Plex_Mono } from "next/font/google";
import type { ReactNode } from "react";
import { Providers } from "@/components/providers";
import "./globals.css";

const anuphan = Anuphan({
  subsets: ["thai", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-anuphan",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Smart Trash Bin · ระบบติดตามสถานะถังขยะในโรงเรียน (Demo)",
    template: "%s · Smart Trash Bin",
  },
  description:
    "ระบบจำลองสำหรับติดตามสถานะถังขยะในโรงเรียน ให้หัวหน้าห้องแจ้งสถานะและเพื่อนร่วมชั้นตรวจสอบได้แบบเรียลไทม์ (Demo Mode)",
  applicationName: "Smart Trash Bin",
};

export const viewport: Viewport = {
  themeColor: "#F8FAFC",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="th" className={`${anuphan.variable} ${plexMono.variable}`}>
      <body className="min-h-screen bg-[#F8FAFC] font-sans text-[#1E293B] antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
