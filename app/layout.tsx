import type { Metadata, Viewport } from "next";
import "./globals.css";

const siteUrl = "https://weekends.starfluxes.com";

export const metadata: Metadata = {
  title: "周末余额计算器",
  description: "人生限定周末 输入生日 看看你的快乐份额还剩几格",
  metadataBase: new URL(siteUrl),
  alternates: { canonical: siteUrl },
  openGraph: {
    title: "周末余额计算器",
    description: "人生限定周末 输入生日 看看你的快乐份额还剩几格",
    url: siteUrl,
    siteName: "weekends starfluxes",
    locale: "zh_CN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "周末余额计算器",
    description: "人生限定周末 输入生日 看看你的快乐份额还剩几格",
  },
};

export const viewport: Viewport = {
  themeColor: "#fbf4e8",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@700;800&family=Hanken+Grotesk:wght@400;500;700&family=Space+Grotesk:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
