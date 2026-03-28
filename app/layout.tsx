import type { Metadata } from "next";
import { Funnel_Display as MainFontFamily } from "next/font/google";
import "./globals.css";
import Header from "./_layout/header";
import Footer from "./_layout/footer";

const mainFontFamily = MainFontFamily({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "vøid ui",
  description: "A collection of recipes of a bit complex React components.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${mainFontFamily.className} antialiased`}>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
