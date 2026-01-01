import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AFCON 2025 Predictor",
  description: "Predict the knockout stage of AFCON 2025 and share with friends!",
  openGraph: {
    title: "AFCON 2025 Predictor",
    description: "Who will win the trophy? Make your prediction now!",
    type: "website",
  }
};

import { LanguageProvider } from "@/context/LanguageContext";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <LanguageProvider>
      <html lang="en">
        <body className={outfit.className}>
          <Header />
          <main className="main-content">
            {children}
          </main>
          <Footer />
        </body>
      </html>
    </LanguageProvider>
  );
}
