import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { CartProvider } from "@/contexts/CartContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Verdant Steps | Original Organic Shoes",
    template: "%s | Verdant Steps",
  },
  description:
    "Original organic shoes made with natural materials. Ethically crafted for comfort and the planet.",
  icons: { icon: "/favicon.ico" },
  metadataBase: new URL("https://agentic-37d9dab0.vercel.app"),
  openGraph: {
    title: "Verdant Steps | Original Organic Shoes",
    description:
      "Original organic shoes made with natural materials. Ethically crafted for comfort and the planet.",
    url: "https://agentic-37d9dab0.vercel.app",
    siteName: "Verdant Steps",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <CartProvider>
          <Header />
          <main className="min-h-[70vh]">{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
