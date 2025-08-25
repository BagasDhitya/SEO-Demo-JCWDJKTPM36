import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import GoogleAnalyticProvider from './googleAnalyticProvider'
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "WarungKu - Belanja Online Produk Kebutuhan Sehari-hari",
  description: "WarungKu adalah aplikasi e-commerce untuk belanja kebutuhan sehari-hari dengan mudah, cepat, dan terpercaya",
  keywords: ['WarungKu', 'belanja online', 'e-commerce', 'produk kebutuhan', 'kopi', 'teh', 'coklat'],
  authors: [{ name: 'WarungKu Team' }],
  twitter: {
    card: 'summary_large_image',
    title: 'WarungKu - Belanja Online Produk Kebutuhan Sehari-hari',
    description: 'Belanja kebutuhan sehari-hari kini lebih mudah bersama WarungKu'
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <GoogleAnalyticProvider>
          {children}
        </GoogleAnalyticProvider>
      </body>
    </html>
  );
}
