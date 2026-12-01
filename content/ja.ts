import type { SiteContent } from "./types";

// 日本語ページ（/）の文章。構成は content/en.ts と同じ。

export const ja: SiteContent = {
  lang: "ja",
  basePath: "",
  siteTitle: "トレイシー紀代菜 - フルスタックエンジニア",
  siteDescription: "UI も自分で作れるフルスタックエンジニア、トレイシー紀代菜のポートフォリオ。",
  headerTitle: "Portfolio",
  themeLabel: { light: "ライトモード", dark: "ダークモード", toggle: "ダークモードに切り替える" },
  languageSwitch: { label: "English", href: "/en/" },
  menu: { home: "Home", profile: "Profile", skills: "Skills", works: "Works", contact: "Contact" },
  home: {
    tagline: "UI も自分で作れるフルスタックエンジニア",
    intro:
      "東京のメディアテック企業で3年あまり、放送をネットのライブ配信につなぐ基盤に携わり、React と TypeScript の画面、Node.js のバックエンド、AWS、バッチ処理と監視、テーブルと API の設計まで担当しました。いまはアメリカのワシントン D.C. エリアに住んでいます。",
    cta: "お問い合わせ",
  },
  profile: {
    title: "Profile",
    experienceTitle: "Experience",
    experience: [
      {
        heading: "2026年10月 -",
        body: "ソフトウェアエンジニア（業務委託、パートタイム、リモート）。前職のメディアテック企業の開発を、アメリカから継続。",
      },
      {
        heading: "2023年4月 - 2026年8月",
        body: "メディアテック企業（東京）でソフトウェアエンジニア（正社員）。",
        // 担当範囲／設計／バッチと監視・オンコール／指導と昇格
        points: [
          "放送をネットのライブ配信につなぐ自社基盤の開発、保守、運用を、画面からバックエンド、AWS まで担当（React、TypeScript、Node.js、AWS）。JavaScript から TypeScript への移行にも参加。",
          "担当機能のテーブルと API を設計。",
          "バッチ処理と監視（Amazon CloudWatch アラーム、New Relic）を構築、保守し、チームのオンコールも担当。",
          "後輩の指導と 1day インターンのメンターも担当。ジュニアアソシエイトで入社し、シニアアソシエイトに昇格。",
        ],
      },
      {
        heading: "2022年1月 - 2023年3月",
        body:
          "IT企業でエンジニア（技術派遣・IoT）。自動車メーカーのスマートファクトリー化のプロジェクトで開発を担当（JavaScript・SQL／Microsoft SQL Server）。",
      },
      {
        heading: "2020年10月 - 2021年12月",
        body: "同じIT企業で VR クリエイター。Adobe で360度動画を制作し、Unity（C#）で VR コンテンツを開発、3ds Max で3D モデルを作成。",
      },
      {
        heading: "2020年4月 - 9月",
        body: "IT企業に新卒で入社。研修で Java と IT の基礎を学ぶ。",
      },
      {
        heading: "2018年4月 - 2019年2月",
        body: "大学を休学し、フィリピンで英語留学のあと、オーストラリアでワーキングホリデー。",
      },
    ],
    educationTitle: "Education",
    education: [
      {
        heading: "2020年",
        body: "専修大学 卒業（学士・社会学）。",
      },
    ],
  },
  skills: {
    title: "Skills",
    groups: [
      {
        title: "Back-end / Cloud",
        entries: [
          { heading: "Node.js", body: "実務" },
          { heading: "AWS", body: "実務" },
          { heading: "PostgreSQL / DynamoDB / MSSQL", body: "実務" },
          { heading: "データベースのテーブル設計", body: "実務" },
          { heading: "API 設計", body: "実務" },
          { heading: "バッチ処理", body: "実務" },
          { heading: "監視（Amazon CloudWatch アラーム、New Relic）", body: "実務" },
          { heading: "Laravel（PHP） / Firebase", body: "個人で学習" },
        ],
      },
      {
        title: "Front-end",
        entries: [
          { heading: "React", body: "実務" },
          { heading: "TypeScript / JavaScript", body: "実務" },
          { heading: "HTML / CSS", body: "実務" },
          { heading: "Three.js / WebGL", body: "個人で学習" },
        ],
      },
      {
        title: "AI-assisted development",
        entries: [
          {
            heading: "Claude Code（実務）",
            body: "2026年初めから Claude Code で AI 駆動開発を始め、2026年半ばからは実装のほとんどを AI エージェントに任せている。先に前提と制約を渡し、方針を決めてから実装を任せ、すべての変更を自動テスト、人と AI のコードレビュー、検証環境での確認で確かめる。",
          },
          { heading: "Claude Code（個人）", body: "複数の AI エージェントを組織として運営する仕組みと、進捗のダッシュボード" },
        ],
      },
      {
        title: "Design",
        entries: [
          { heading: "UI・ビジュアルデザイン", body: "名刺、ブログのアイキャッチのテンプレート設計（個人）" },
          { heading: "Canva", body: "個人" },
          { heading: "Adobe（After Effects など）", body: "実務" },
          { heading: "3ds Max / Blender", body: "3ds Max は実務、Blender は個人" },
        ],
      },
      {
        title: "Video / XR",
        entries: [
          { heading: "Unity / 360度動画", body: "実務（VR クリエイター）" },
          { heading: "VR / AR", body: "個人" },
          { heading: "DaVinci Resolve", body: "個人（結婚式の映像）" },
        ],
      },
      {
        title: "Other",
        entries: [
          { heading: "C#（Unity） / Java", body: "C# は実務、Java は研修" },
          { heading: "WordPress（AFFINGER）", body: "ブログの運営（個人）" },
        ],
      },
      {
        title: "Domains",
        entries: [
          { heading: "メディアテック", body: "放送とネット配信" },
          { heading: "IoT", body: "スマートファクトリー" },
        ],
      },
      {
        title: "Languages",
        entries: [
          { heading: "日本語", body: "ネイティブ" },
          { heading: "英語", body: "仕事で使えるレベル。フィリピンとオーストラリアで、英語で生活し、学び、働いた経験あり" },
        ],
      },
      {
        title: "Certifications",
        entries: [
          { heading: "基本情報技術者試験 合格（2021年6月）", body: "国家試験（情報処理技術者試験）" },
          { heading: "ITパスポート（2020年）", body: "国家試験（情報処理技術者試験）" },
          { heading: "TOEIC 850点（2018年6月）", body: "" },
        ],
      },
    ],
  },
  works: {
    title: "Works",
    groups: [
      {
        title: "Programming",
        entries: [
          {
            heading: "バックエンドの性能改善（実務）",
            body: "Node.js と PostgreSQL の基盤で、バックエンドの性能改善のうち DB と API の部分を主導。",
            // 調査と対策／原因の特定／結果
            points: [
              "New Relic、CloudWatch Database Insights、EXPLAIN ANALYZE で調べ、ORM（Sequelize）の include をクライアント側で絞れるようにし、不足していたインデックスと GIN インデックスを追加。",
              "本番だけで起きていた遅延の原因を、環境間のインデックスのずれ（index drift）まで突き止めた。",
              "重い deep clone の置き換えなどチームの改善と合わせて、主要な詳細 API の応答時間を約65%、DB の CPU 使用率を約80%減らし、DB のインスタンスを半分のサイズにできた。",
            ],
            link: {
              label: "会社のテックブログに書いた記事を読む",
              href: "https://developers.play.jp/entry/2026/05/11/150000",
            },
          },
          {
            heading: "確認作業を自動化する Slack ボット（実務）",
            body: "自分から提案して実装。",
            // 仕組み／効果
            points: [
              "特定の通知を検知すると、外部サービスの API でログを取得して既知のパターンと照合し、結果とログのリンクをスレッドに返す Slack アプリを AWS Lambda で作った。",
              "4人のチームで1日約10回あった手作業のログ確認がなくなり、結果を見るだけになった。",
            ],
          },
          {
            heading: "AI エージェントの組織運営と進捗ダッシュボード（個人）",
            body: "Claude Code で複数の AI エージェントを役割ごとに分け、組織として回す仕組みを設計。作業の進み具合をダッシュボードで見えるようにした。",
          },
        ],
      },
      {
        title: "Design",
        entries: [
          {
            heading: "ブログのアイキャッチのテンプレート",
            body: "ブログ「きよのいえ」のアイキャッチの型を設計し、国際結婚・海外移住・ワーキングホリデー・旅行のジャンルごとに展開。記事ごとに一から作らずに済み、並べたときにブログとしてのまとまりが出る。",
            gallery: "grid",
            images: [
              { src: "/works/eyecatch-international-marriage.webp", width: 1280, height: 730, caption: "国際結婚", alt: "ブログ記事のアイキャッチ「国際結婚の手続き 5 steps in 日本」。和装の日米夫婦のイラスト入り" },
              { src: "/works/eyecatch-spouse-visa.webp", width: 1200, height: 630, caption: "海外移住", alt: "アイキャッチ「アメリカ配偶者ビザ 1年9ヶ月 費用・面接・書類の失敗まで」" },
              { src: "/works/eyecatch-wedding-comparison.webp", width: 1280, height: 730, caption: "国際結婚", alt: "アイキャッチ「徹底比較 結婚式」。米国と日本の結婚式を比べる記事" },
              { src: "/works/eyecatch-strawberry-farm.webp", width: 1280, height: 730, caption: "ワーキングホリデー", alt: "アイキャッチ「カブルチャー いちごファーム 実際どう？」。オーストラリアのワーキングホリデーの記事" },
              { src: "/works/eyecatch-msc-bellissima.webp", width: 1280, height: 730, caption: "旅行", alt: "アイキャッチ「MSCベリッシマ 5泊6日GWクルーズ 全日程レポート」。客船の写真に手書き風のロゴ" },
              { src: "/works/eyecatch-nebuta.webp", width: 1280, height: 730, caption: "旅行", alt: "アイキャッチ「ねぶた祭り 3世代で行く2泊3日青森旅行」" },
            ],
          },
          {
            heading: "Instagram の自己紹介カルーセル（4枚）",
            body: "イラストと文字で、4枚の流れを作った。1枚目であいさつ、2枚目で発信していること、3枚目で人柄、4枚目でブログへの案内。",
            gallery: "carousel",
            images: [
              { src: "/works/instagram-self-intro-1.webp", width: 1080, height: 1350, caption: "1", alt: "1枚目「はじめまして、きよです」。女性のイラストと、アメリカ配偶者ビザで渡米したことを伝える一言" },
              { src: "/works/instagram-self-intro-2.webp", width: 1080, height: 1350, caption: "2", alt: "2枚目「発信していること」。渡米までの手続きと、渡米後の暮らしの立ち上げ" },
              { src: "/works/instagram-self-intro-3.webp", width: 1080, height: 1350, caption: "3", alt: "3枚目「こんな人です」。Webエンジニア、タティングレース・かぎ針が好き、吹奏楽出身" },
              { src: "/works/instagram-self-intro-4.webp", width: 1080, height: 1350, caption: "4", alt: "4枚目「くわしくはブログ『きよのいえ』へ」。プロフィールのリンクを指さすイラスト" },
            ],
          },
          {
            heading: "日英併記の名刺",
            body: "限られた紙面で日本語と英語を両立させるレイアウトと、印刷を前提にした色・書体の設計。",
            gallery: "pair",
            images: [
              { src: "/works/business-card-front.webp", width: 1402, height: 804, caption: "表", alt: "名刺の表。日英併記の名前と肩書き、仕事用のメールアドレス、ブログのURL、ポートフォリオのQRコード、都市名" },
              { src: "/works/business-card-back.webp", width: 1402, height: 804, caption: "裏", alt: "名刺の裏。青海波の模様と、端の黄色い帯" },
            ],
          },
          { heading: "結婚式の映像", body: "DaVinci Resolve で編集。" },
        ],
      },
    ],
  },
  contact: {
    title: "Contact",
    lead: "お仕事のご相談は、メールか LinkedIn からお願いします。",
    emailLabel: "メール",
    email: "contact@kiyojapan.com",
    copyLabel: "メールアドレスをコピー",
    copiedLabel: "コピーしました",
    selectedLabel: "選択しました。コピーしてください",
    linkedinLabel: "LinkedIn",
    linkedinUrl: "https://www.linkedin.com/in/kiyonatracy/",
    pendingNote: "",
    githubLabel: "GitHub",
    githubUrl: "https://github.com/kiyomaron",
  },
  profilePage: {
    // 本名だけ（レジュメと同じ表記）。Home の見出しに使う
    name: "トレイシー紀代菜",
  },
};
