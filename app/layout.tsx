import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://rhythm-inc.co.jp"),
  title: "株式会社リズム｜RHYTHM inc.",
  description:
    "テクノロジーの力でダンス文化を前進させる。ダンススタジオ横断検索サービス・カバーダンス専門メディアを運営。",
  openGraph: {
    title: "株式会社リズム｜RHYTHM inc.",
    description:
      "テクノロジーの力でダンス文化を前進させる。ダンススタジオ横断検索サービス・カバーダンス専門メディアを運営。",
    images: [
      {
        url: "/images/ogp.png",
        width: 1200,
        height: 630,
        alt: "株式会社リズム｜RHYTHM inc.",
      },
    ],
    locale: "ja_JP",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "株式会社リズム｜RHYTHM inc.",
    description:
      "テクノロジーの力でダンス文化を前進させる。ダンススタジオ横断検索サービス・カバーダンス専門メディアを運営。",
    images: ["/images/ogp.png"],
  },
  icons: {
    icon: "/images/motif_clear.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@300;400;500;700&family=Outfit:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
