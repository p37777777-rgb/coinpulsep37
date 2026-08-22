import type { Metadata } from "next";
import Header from "../components/Header";
import "./globals.css";
import WebMcpProvider from "@/components/WebMcpProvider";

export const metadata: Metadata = {
  title: "CoinSite",
  description: "内置高效率加密货币交易筛选终端和控制台",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className="min-h-full flex flex-col">
      <WebMcpProvider />
      <Header />
      {children}
      </body>
    </html>
  );
}
