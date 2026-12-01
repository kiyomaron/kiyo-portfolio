import type { SiteContent } from "./types";

// 英語ページ（/en）の文章。構成は content/ja.ts と同じ。米国の採用担当が読む前提の英語。

export const en: SiteContent = {
  lang: "en",
  basePath: "/en",
  siteTitle: 'Kiyona Tracy - Full-stack Engineer',
  siteDescription: 'Portfolio of Kiyona Tracy, a full-stack engineer who also designs and builds the UI.',
  headerTitle: "Portfolio",
  themeLabel: { light: "Light mode", dark: "Dark mode", toggle: "Switch to dark mode" },
  languageSwitch: { label: "日本語", href: "/" },
  menu: { home: "Home", profile: "Profile", skills: "Skills", works: "Works", contact: "Contact" },
  home: {
    tagline: "Full-stack engineer who also designs and builds the UI",
    intro:
      "For more than three years at a media-tech company in Tokyo, I worked across React and TypeScript front ends, Node.js back ends, and AWS on a platform that brings broadcast TV to online live streaming, including batch processing, monitoring, and database and API design. Based in the Washington, D.C. area and authorized to work in the U.S.",
    cta: "Get in touch",
  },
  profile: {
    title: "Profile",
    experienceTitle: "Experience",
    experience: [
      {
        heading: "Oct 2026 - Present",
        body: "Software Engineer (Contract, Part-time, Remote). Continue engineering work for my previous employer, a media-tech company in Japan, from the U.S.",
      },
      {
        heading: "Apr 2023 - Aug 2026",
        body: "Software Engineer, media-tech company (Tokyo).",
        // Scope / design / batch jobs, monitoring, and on-call / mentoring and promotion (same structure as ja.ts)
        points: [
          "Built, maintained, and operated an in-house platform that brings broadcast TV to online live streaming, across the front end, back end, and AWS (React, TypeScript, Node.js, AWS). Took part in migrating the codebase from JavaScript to TypeScript.",
          "Designed database tables and APIs for the features I built.",
          "Built and maintained batch jobs and monitoring (Amazon CloudWatch alarms, New Relic), and took part in the team's on-call rotation.",
          "Mentored junior engineers and one-day interns. Promoted from Junior Associate to Senior Associate.",
        ],
      },
      {
        heading: "Jan 2022 - Mar 2023",
        body:
          "Engineer (Client Assignment, IoT), IT services company. Developed software for an automotive manufacturer's smart-factory initiative (JavaScript, SQL / Microsoft SQL Server).",
      },
      {
        heading: "Oct 2020 - Dec 2021",
        body: "VR Creator, same IT services company. Produced 360° video in Adobe tools, built VR content in Unity (C#), and created 3D models in 3ds Max.",
      },
      {
        heading: "Apr 2020 - Sep 2020",
        body: "Joined an IT services company as a new graduate. Completed training in Java and IT fundamentals.",
      },
      {
        heading: "Apr 2018 - Feb 2019",
        body: "Took leave from university to study English in the Philippines, then lived and worked in Australia on a Working Holiday visa.",
      },
    ],
    educationTitle: "Education",
    education: [
      {
        heading: "2020",
        body: "Senshu University, Japan. Bachelor's (Sociology).",
      },
    ],
  },
  skills: {
    title: "Skills",
    groups: [
      {
        title: "Back-end / Cloud",
        entries: [
          { heading: "Node.js", body: "Professional" },
          { heading: "AWS", body: "Professional" },
          { heading: "PostgreSQL / DynamoDB / Microsoft SQL Server", body: "Professional" },
          { heading: "Database table design", body: "Professional" },
          { heading: "API design", body: "Professional" },
          { heading: "Batch processing", body: "Professional" },
          { heading: "Monitoring (Amazon CloudWatch alarms, New Relic)", body: "Professional" },
          { heading: "Laravel (PHP) / Firebase", body: "Self-study" },
        ],
      },
      {
        title: "Front-end",
        entries: [
          { heading: "React", body: "Professional" },
          { heading: "TypeScript / JavaScript", body: "Professional" },
          { heading: "HTML / CSS", body: "Professional" },
          { heading: "Three.js / WebGL", body: "Self-study" },
        ],
      },
      {
        title: "AI-assisted development",
        entries: [
          {
            heading: "Claude Code (professional)",
            body: "Adopted AI-driven development with Claude Code in early 2026; since mid-2026, delegate most hands-on coding to AI agents. Give them the task context and constraints up front, agree on the approach before implementation, and gate every change with automated tests, human plus AI code review, and staging verification.",
          },
          {
            heading: "Claude Code (personal)",
            body: "Designed a system that runs multiple AI agents as an organization, with a progress dashboard",
          },
        ],
      },
      {
        title: "Design",
        entries: [
          { heading: "UI & visual design", body: "Business cards, blog thumbnail template system (personal)" },
          { heading: "Canva", body: "Personal" },
          { heading: "Adobe (After Effects and more)", body: "Professional" },
          { heading: "3ds Max / Blender", body: "3ds Max professionally, Blender personally" },
        ],
      },
      {
        title: "Video / XR",
        entries: [
          { heading: "Unity / 360° video", body: "Professional (as a VR Creator)" },
          { heading: "VR / AR", body: "Personal" },
          { heading: "DaVinci Resolve", body: "Personal (wedding videos)" },
        ],
      },
      {
        title: "Other",
        entries: [
          { heading: "C# (Unity) / Java", body: "C# professionally, Java in training" },
          { heading: "WordPress", body: "Run my own blog (personal)" },
        ],
      },
      {
        title: "Domains",
        entries: [
          { heading: "Media tech", body: "Broadcast and online streaming" },
          { heading: "IoT", body: "Smart factory" },
        ],
      },
      {
        title: "Languages",
        entries: [
          { heading: "Japanese", body: "Native" },
          {
            heading: "English",
            body: "Professional working proficiency. Lived, studied, and worked in English in the Philippines and Australia.",
          },
        ],
      },
      {
        title: "Certifications",
        entries: [
          {
            heading: "Fundamental Information Technology Engineer Examination (June 2021)",
            body: "Japan's national certification for entry-level IT engineers, covering programming, algorithms, networks, and databases.",
          },
          {
            heading: "IT Passport Examination (2020)",
            body: "Japan's national certification in IT fundamentals.",
          },
          {
            heading: "TOEIC 850 (June 2018)",
            body: "A widely used English proficiency test in Japan (scored out of 990).",
          },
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
            heading: "Backend performance improvement (professional)",
            body: "Led the database and API side of a backend performance effort on a Node.js/PostgreSQL platform.",
            points: [
              "Using New Relic, CloudWatch Database Insights, and EXPLAIN ANALYZE, let API clients scope ORM (Sequelize) includes and added missing and GIN indexes.",
              "Traced a production-only slowdown to index drift between environments.",
              "Together with team fixes such as replacing heavy deep cloning, this cut response time on a key detail API by about 65% and database CPU usage by about 80%, letting the team halve the database instance size.",
            ],
            link: {
              label: "Read my write-up on the company tech blog (article in Japanese)",
              href: "https://developers.play.jp/entry/2026/05/11/150000",
            },
          },
          {
            heading: "Log-check automation bot (professional)",
            body: "Proposed and built a Slack app on AWS Lambda.",
            points: [
              "It watches for a recurring notification, pulls the related logs through an external API, checks them against known patterns, and posts the result and a log link in the thread.",
              "This eliminated about 10 manual log reviews a day for a 4-person team, who now just read the result.",
            ],
          },
          {
            heading: "AI agent organization and progress dashboard (personal)",
            body:
              "Built a system in Claude Code where multiple AI agents work in defined roles, like a small company, with a dashboard that shows what is moving and what is stuck.",
          },
        ],
      },
      {
        title: "Design",
        entries: [
          {
            heading: "Blog thumbnail template system",
            body: "Designed a thumbnail template for my lifestyle blog and adapted it across its categories, from comparison articles and working-holiday stories to travel. New posts don't start from scratch, and the blog looks consistent as a whole.",
            gallery: "grid",
            images: [
              { src: "/works/eyecatch-wedding-comparison.webp", width: 1280, height: 730, caption: "Comparison article", alt: "Blog thumbnail: \"Weddings, compared,\" a side-by-side of U.S. and Japanese weddings" },
              { src: "/works/eyecatch-strawberry-farm.webp", width: 1280, height: 730, caption: "Working holiday", alt: "Blog thumbnail: \"Working on a strawberry farm in Caboolture, Australia: what it's really like\"" },
              { src: "/works/eyecatch-msc-bellissima.webp", width: 1280, height: 730, caption: "Travel", alt: "Blog thumbnail: \"MSC Bellissima: a 6-day cruise from Japan, day by day,\" a cruise ship photo with a hand-lettered logo" },
              { src: "/works/eyecatch-nebuta.webp", width: 1280, height: 730, caption: "Travel", alt: "Blog thumbnail: \"Nebuta Festival: a 3-day trip to Aomori with three generations\"" },
            ],
          },
          {
            heading: "Instagram intro carousel (4 slides)",
            body: "Built a four-slide flow with illustration and type: a hello, what I post about, who I am, and a pointer to my blog.",
            gallery: "carousel",
            images: [
              { src: "/works/instagram-self-intro-1.webp", width: 1080, height: 1350, caption: "1", alt: "Slide 1: \"Nice to meet you, I'm Kiyo,\" with an illustration of a woman and a line about moving to the U.S. on a spouse visa" },
              { src: "/works/instagram-self-intro-2.webp", width: 1080, height: 1350, caption: "2", alt: "Slide 2: \"What I post about\": paperwork before moving to the U.S. and setting up life after arriving" },
              { src: "/works/instagram-self-intro-3.webp", width: 1080, height: 1350, caption: "3", alt: "Slide 3: \"Who I am\": web engineer, loves tatting and crochet, played in a wind band" },
              { src: "/works/instagram-self-intro-4.webp", width: 1080, height: 1350, caption: "4", alt: "Slide 4: \"More on my blog,\" with an illustration pointing to the profile link" },
            ],
          },
          {
            heading: "Bilingual business card",
            body: "A Japanese-English card layout that fits both languages in a small space, with color and type chosen for print.",
            gallery: "pair",
            images: [
              { src: "/works/business-card-front.webp", width: 1402, height: 804, caption: "Front", alt: "Business card front: name and title in Japanese and English, work email, blog URL, portfolio QR code, and city" },
              { src: "/works/business-card-back.webp", width: 1402, height: 804, caption: "Back", alt: "Business card back: a seigaiha wave pattern with a yellow band along the edge" },
            ],
          },
          { heading: "Wedding videos", body: "Edited in DaVinci Resolve." },
        ],
      },
    ],
  },
  contact: {
    title: "Contact",
    lead: "For work inquiries, reach me by email or on LinkedIn.",
    emailLabel: "Email",
    email: "contact@kiyojapan.com",
    copyLabel: "Copy email address",
    copiedLabel: "Copied",
    selectedLabel: "Selected. Press Ctrl+C or Cmd+C to copy",
    linkedinLabel: "LinkedIn",
    linkedinUrl: "https://www.linkedin.com/in/kiyonatracy/",
    pendingNote: "",
    githubLabel: "GitHub",
    githubUrl: "https://github.com/kiyomaron",
  },
  profilePage: {
    // 本名だけ（レジュメと同じ表記）。Home の見出しに使う
    name: 'Kiyona Tracy',
  },
};
