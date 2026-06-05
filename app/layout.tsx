import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { Footer } from "@/components/Footer";
import { brand } from "@/data/site";

export const metadata: Metadata = {
  title: `${brand.name}｜思雨帮你挑，少踩一点水果坑`,
  description:
    "思雨的水果小纸条，从抖音看到这里的朋友，可以先看看这周有什么水果，想自吃、送人、朋友团或小批量拿货都可以先问问。"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>
        <SiteHeader />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
