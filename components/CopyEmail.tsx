"use client";

// メールアドレスのコピーボタン。mailto のリンクとは別に置く（メールソフトが無い環境の人のため）。
// navigator.clipboard が使えない環境（http・古いブラウザ・権限なし）では、アドレスの文字を選択状態にして代わりにする。

import { useEffect, useRef, useState } from "react";
import { LuCheck, LuCopy } from "react-icons/lu";

type Props = {
  email: string;
  copyLabel: string;
  copiedLabel: string;
  selectedLabel: string;
  // 選択状態にする対象（メールアドレスの文字の要素）
  targetId: string;
};

export default function CopyEmail({ email, copyLabel, copiedLabel, selectedLabel, targetId }: Props) {
  const [status, setStatus] = useState<"idle" | "copied" | "selected">("idle");
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const selectText = () => {
    const el = document.getElementById(targetId);
    const selection = window.getSelection();
    if (!el || !selection) return false;
    const range = document.createRange();
    range.selectNodeContents(el);
    selection.removeAllRanges();
    selection.addRange(range);
    return true;
  };

  const handleClick = async () => {
    let next: "copied" | "selected" | "idle" = "idle";
    try {
      if (!navigator.clipboard?.writeText) throw new Error("clipboard unavailable");
      await navigator.clipboard.writeText(email);
      next = "copied";
    } catch {
      next = selectText() ? "selected" : "idle";
    }
    setStatus(next);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setStatus("idle"), next === "selected" ? 4000 : 2000);
  };

  return (
    <span className="copy-email">
      <button type="button" className="copy-btn" onClick={handleClick} aria-label={copyLabel} title={copyLabel}>
        {status === "copied" ? <LuCheck aria-hidden="true" /> : <LuCopy aria-hidden="true" />}
      </button>
      {/* 読み上げにも結果を伝える */}
      <span className="copy-status" role="status" aria-live="polite">
        {status === "copied" ? copiedLabel : status === "selected" ? selectedLabel : ""}
      </span>
    </span>
  );
}
