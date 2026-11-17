// 日本語（/）のルートレイアウト。英語は app/(en)/en/layout.tsx。
// ルートグループを2つに分けているのは、<html lang> を言語ごとに正しく出すため（i18n 設定は静的書き出しで使えない）。
import type { Metadata } from "next";
import "../globals.css";
import ThemeScript from "@/components/ThemeScript";
import { cormorant, notoSans, notoSansJP, shipporiMincho } from "@/lib/fonts";
import { ja } from "@/content/ja";

export const metadata: Metadata = {
  title: ja.siteTitle,
  description: ja.siteDescription,
  openGraph: { title: ja.siteTitle, description: ja.siteDescription, type: "website", locale: "ja_JP" },
  alternates: { languages: { ja: "/", en: "/en/" } },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="ja"
      className={`${notoSansJP.variable} ${notoSans.variable} ${cormorant.variable} ${shipporiMincho.variable} lang-ja`}
      suppressHydrationWarning
    >
      <head>
        <ThemeScript />
      </head>
      <body>{children}</body>
    </html>
  );
}
