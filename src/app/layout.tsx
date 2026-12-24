import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import DynamicPopupManager from "@/components/DynamicPopupManager";
import ZomoAiWidget from "@/components/ZomoAiWidget";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Zomocoock - Professional Chef Services",
  description: "Hire Professional Cooks & Chefs For Domestic & Commercial",
  icons: {
    icon: "/logo.jpeg",
  },
};

import Script from "next/script";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} font-sans h-full antialiased`}
    >
      <head>
        <meta name="google-adsense-account" content="ca-pub-7437792915082785" />
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7437792915082785"
          crossOrigin="anonymous"
        ></script>
        <script src="https://sdk.cashfree.com/js/v3/cashfree.js" async></script>
      </head>
      <body className="font-sans min-h-full flex flex-col">
        <Navbar />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
        <DynamicPopupManager />
        <ZomoAiWidget />
      </body>
    </html>
  );
}
