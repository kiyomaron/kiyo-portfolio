// フォント（next/font/google）。ビルド時にダウンロードして out/_next/static/media に同梱するので、
// 静的書き出しでも Google のサーバーには取りに行かない（CSS の @import はやめた）。
// 本文は読みやすいサンセリフ、見出し・メニューは旧サイトからの Cormorant Garamond を残す。
import { Cormorant_Garamond, Noto_Sans, Noto_Sans_JP, Shippori_Mincho_B1 } from "next/font/google";

// 日本語の本文。日本語の字形は Google 側で unicode-range ごとに分割され、ページで使う文字の分だけ読み込まれる
export const notoSansJP = Noto_Sans_JP({
  weight: ["400", "500", "700"],
  subsets: ["latin"],
  display: "swap",
  preload: false,
  variable: "--font-noto-sans-jp",
});

// 英語の本文
export const notoSans = Noto_Sans({
  weight: ["400", "500", "700"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-noto-sans",
});

// 見出し・メニュー（欧文だけ。日本語の文字は本文の書体で表示される）
export const cormorant = Cormorant_Garamond({
  weight: ["500", "600", "700"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-cormorant",
});

// 日本語版の名前だけに使う明朝。名刺の名前と同じ Shippori Mincho B1 にそろえる。
// B1 は太め設計で、大きく出しても小さく出しても横画が細りすぎない
export const shipporiMincho = Shippori_Mincho_B1({
  weight: ["600"],
  subsets: ["latin"],
  display: "swap",
  preload: false,
  variable: "--font-shippori",
});
