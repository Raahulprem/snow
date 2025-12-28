import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import HeaderWrapper from "@/components/organisms/HeaderWrapper";

export const metadata: Metadata = {
  title: "Fluxor",
  description: "Boosting your mail campaign in 1️⃣ click",
};

const inter = Inter({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} no-scrollbar`}>
        <HeaderWrapper />
        {children}
      </body>
    </html>
  );
}
