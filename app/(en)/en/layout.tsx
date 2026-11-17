// 英語（/en）のルートレイアウト。構成は app/(ja)/layout.tsx と同じ。
import type { Metadata } from "next";
import "../../globals.css";
import ThemeScript from "@/components/ThemeScript";
import { cormorant, notoSans, notoSansJP } from "@/lib/fonts";
import { en } from "@/content/en";

export const metadata: Metadata = {
  title: en.siteTitle,
  description: en.siteDescription,
  openGraph: { title: en.siteTitle, description: en.siteDescription, type: "website", locale: "en_US" },
  alternates: { languages: { ja: "/", en: "/en/" } },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${notoSansJP.variable} ${notoSans.variable} ${cormorant.variable} lang-en`}
      suppressHydrationWarning
    >
      <head>
        <ThemeScript />
      </head>
      <body>{children}</body>
    </html>
  );
}
