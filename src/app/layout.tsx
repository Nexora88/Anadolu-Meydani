import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Anadolu Meydanı | Trakya'dan Anadolu'ya Ortak Sesimiz",
  description: "Türkülerin, hikâyelerin ve memleket seslerinin buluştuğu bağımsız internet radyosu.",
  manifest: "/manifest.webmanifest",
  themeColor: "#0F172A"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="tr">
      <body>{children}</body>
    </html>
  );
}