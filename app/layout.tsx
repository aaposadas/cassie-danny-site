import type { Metadata } from "next";
import { Montserrat, Maitree } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

const maitree = Maitree({
  variable: "--font-maitree",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Danny and Cassie Posadas",
  description:
    "Chi Alpha missionaries reaching college students in Arkansas.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${montserrat.variable} ${maitree.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-cream text-onyx">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
