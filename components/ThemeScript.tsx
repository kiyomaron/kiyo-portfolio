// 描画前にテーマ（ライト／ダーク）を決める小さなスクリプト。旧 app/layout.tsx から移した。
// 修正点: matchMedia の書式が "(prefers-color-scheme): dark" と誤っていたのを直した。
// localStorage は使えない環境（プライベートウィンドウ等）があるため try/catch で包む。

const themeInitializerScript = `(function() {
  try {
    var stored = null;
    try { stored = window.localStorage.getItem("theme"); } catch (e) {}
    var mode = typeof stored === "string" ? stored
      : (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    if (mode === "dark") document.documentElement.setAttribute("data-theme", "dark");
  } catch (e) {}
})();`;

export default function ThemeScript() {
  return <script dangerouslySetInnerHTML={{ __html: themeInitializerScript }} />;
}
