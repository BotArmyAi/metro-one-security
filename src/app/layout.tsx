import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingCTA from "@/components/FloatingCTA";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Metro One Security | Professional Security Services - Metro Detroit",
  description:
    "Metro One Security provides professional security guard services, mobile patrol, executive protection, and private investigations across Metro Detroit, Oakland County, and surrounding areas.",
  keywords:
    "security guard, Metro Detroit security, private security, mobile patrol, executive protection, event security, Oakland County",
  openGraph: {
    title: "Metro One Security | Professional Security Services",
    description:
      "Trusted security solutions for businesses and communities across Metro Detroit.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
        <FloatingCTA />
      </body>
    </html>
  );
}
