import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { PageMotion } from "@/components/PageMotion";
import { PscoChatWidget } from "@/components/PscoChatWidget";
import { SplashScreen } from "@/components/SplashScreen";
import "./globals.css";
import "./psco-glass-theme.css";
import "./psco-motion.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "PSCO | Pakistan Society of Clinical Oncology",
  description:
    "PSCO connects oncology specialists, researchers and educators to advance evidence-based cancer care across Pakistan.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col psco-glass">
        <SplashScreen />
        {children}
        <PscoChatWidget />
        <PageMotion />
      </body>
    </html>
  );
}
