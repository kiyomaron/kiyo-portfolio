/** @type {import('next').NextConfig} */
// 静的書き出し（out/ に HTML を出す）。Cloudflare Workers の静的アセットとして配信する（wrangler.jsonc）。
// i18n 設定は静的書き出しでは使えないため外した。日本語は /、英語は /en のパスで分ける（app/(ja)・app/(en)/en）。
const nextConfig = {
  output: "export",
  // /en → /en/index.html のようにフォルダ＋index.html で出す（静的アセットの配信と相性がよい）
  trailingSlash: true,
  // 画像最適化サーバーは静的書き出しでは動かないため無効にする
  images: { unoptimized: true },
};

export default nextConfig;
