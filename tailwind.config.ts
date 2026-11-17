import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
    },
  },
  // Tailwind の .container（width:100% と画面幅ごとの max-width）が、自前の .container を上書きして
  // 左右の余白が0になっていた（旧サイトから同じ）。自前の .container を使うので、Tailwind 側は切る
  corePlugins: { container: false },
  plugins: [],
};
export default config;
