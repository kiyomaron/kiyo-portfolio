// 日本語（/）と英語（/en）で同じ構成を保つための型。
// ページの見た目は components/ にまとめ、文章だけを content/ja.ts と content/en.ts で差し替える。

// 作品の画像。public/works/ に置く（メタデータを消した WebP・横1600px まで）
export type WorkImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
};

export type Entry = {
  heading: string;
  body: string;
  // 本文の下の箇条書き。長い本文を意味のまとまりで分けるときに使う（手で改行を入れず、幅に任せて折り返す）
  points?: string[];
  images?: WorkImage[];
  // grid: 複数枚をギャラリーで並べる / pair: 2枚を横に並べる（名刺の表と裏）
  // carousel: 縦長を横一列に（スマホは横スワイプ）
  gallery?: "grid" | "pair" | "carousel";
  // 本文の下に出す外部リンク（例: 公開済みの記事）。新しいタブで開く
  link?: { label: string; href: string };
};

export type Group = {
  title: string;
  entries: Entry[];
};

export type MenuKey = "home" | "profile" | "skills" | "works" | "contact";

export type SiteContent = {
  lang: "ja" | "en";
  basePath: "" | "/en";
  siteTitle: string;
  // <meta name="description"> と OGP の説明（リンクを貼ったときと検索結果に出る1行）
  siteDescription: string;
  headerTitle: string;
  themeLabel: { light: string; dark: string; toggle: string };
  languageSwitch: { label: string; href: string };
  menu: Record<MenuKey, string>;
  // 連絡先。フォームは作らない（静的サイトに送信先のサービスが要るため）。メールは独自ドメインの仕事用だけ
  contact: {
    title: string;
    lead: string;
    emailLabel: string;
    email: string;
    copyLabel: string; // コピーボタンの aria-label
    copiedLabel: string; // コピーできたときの短い表示
    selectedLabel: string; // クリップボードが使えず、選択状態にしたときの表示
    linkedinLabel: string;
    linkedinUrl: string; // 空ならリンクにせず pendingNote を表示する
    pendingNote: string;
    githubLabel: string;
    githubUrl: string;
  };
  // 名前は profilePage.name を使う（表記を1か所で持つため）
  home: { tagline: string; intro: string; cta: string };
  profile: {
    title: string;
    experienceTitle: string;
    experience: Entry[];
    educationTitle: string;
    education: Entry[];
  };
  skills: { title: string; groups: Group[] };
  works: { title: string; groups: Group[] };
  profilePage: { name: string };
};
