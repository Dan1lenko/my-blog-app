import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import Header from "@/components/shared/Header";
import Navbar from "@/components/shared/Navbar";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin", "cyrillic"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Inkwell — Where Stories Live",
    template: "%s | Inkwell",
  },
  description:
    "A refined editorial blog platform for writers and readers who appreciate beautiful typography and thoughtful content.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body className="min-h-screen bg-surface-primary text-text-primary font-body antialiased">
        <Header>
          <Navbar />
        </Header>
        <main>{children}</main>
      </body>
    </html>
  );
}
