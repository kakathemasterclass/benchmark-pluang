import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const geistNeue = localFont({
  variable: "--font-geist-neue",
  display: "swap",
  src: [
    { path: "../../public/sites/pluang/fonts/GeistNeue-Regular.woff2", weight: "400" },
    { path: "../../public/sites/pluang/fonts/GeistNeue-SemiBold.woff2", weight: "600" },
  ],
});

const lora = localFont({
  variable: "--font-lora",
  display: "swap",
  src: [
    { path: "../../public/sites/pluang/fonts/Lora-Regular.woff2", weight: "400" },
    { path: "../../public/sites/pluang/fonts/Lora-Medium.woff2", weight: "500" },
    { path: "../../public/sites/pluang/fonts/Lora-SemiBold.woff2", weight: "600" },
  ],
});

export const metadata: Metadata = {
  title: "Pluang – Aplikasi Trading & Investasi Terbaik di Indonesia",
  description:
    "Aplikasi Pluang, aplikasi trading & investasi terbaik di Indonesia. Investasi saham AS, kripto, emas & reksa dana mulai Rp5.000 — aman & berizin OJK & Bappebti.",
  icons: {
    icon: [
      { url: "/sites/pluang/images/16.png", sizes: "16x16", type: "image/png" },
      { url: "/sites/pluang/images/32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: { url: "/sites/pluang/images/180.png", sizes: "180x180" },
  },
  // Local reference clone: keep it out of search results if it is ever hosted.
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#463cff",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${geistNeue.variable} ${lora.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
