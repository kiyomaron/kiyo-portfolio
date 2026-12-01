"use client";

// 旧 app/page.tsx の画面を、言語ごとの文章（content/）を受け取る形にしたもの。
// 見た目と動き（テーマ切り替え・メニュー）は旧版のまま。
// 変更点: メニューを <li onClick> から <button> に変更（キーボード操作・読み上げに対応するため）。

import { useEffect, useState } from "react";
import { LuGithub, LuLinkedin, LuMail, LuMoon, LuSunMedium } from "react-icons/lu";
import { BiRightArrow } from "react-icons/bi";
import Image from "next/image";
import CopyEmail from "@/components/CopyEmail";
import type { Entry, Group, MenuKey, SiteContent } from "@/content/types";

// 作品の画像。grid は複数枚のギャラリー（アイキャッチ）、pair は2枚を横に（名刺の表と裏）
function Gallery({ entry }: { entry: Entry }) {
  if (!entry.images?.length) return null;
  const sizes =
    entry.gallery === "pair"
      ? "(max-width: 640px) 100vw, 330px"
      : entry.gallery === "carousel"
        ? "(max-width: 640px) 70vw, 165px"
        : "(max-width: 640px) 50vw, 220px";
  return (
    <div
      className={`work-gallery ${entry.gallery ?? "grid"}`}
      // カルーセルはスマホで横にスクロールするので、キーボードでもスクロールできるようにする
      {...(entry.gallery === "carousel" ? { tabIndex: 0, role: "region", "aria-label": entry.heading } : {})}
    >
      {entry.images.map((img) => (
        <figure key={img.src}>
          <Image src={img.src} alt={img.alt} width={img.width} height={img.height} sizes={sizes} loading="lazy" />
          {img.caption ? <figcaption>{img.caption}</figcaption> : null}
        </figure>
      ))}
    </div>
  );
}

function EntryList({ entries }: { entries: Entry[] }) {
  return (
    <ul>
      {entries.map((entry, i) => (
        <li key={`${entry.heading}-${i}`}>
          <h3>{entry.heading}</h3>
          <p>{entry.body}</p>
          {entry.points?.length ? (
            <ul className="entry-points">
              {entry.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          ) : null}
          {entry.link ? (
            <p className="entry-link">
              <a href={entry.link.href} target="_blank" rel="noopener noreferrer">
                {entry.link.label}
              </a>
            </p>
          ) : null}
          <Gallery entry={entry} />
        </li>
      ))}
    </ul>
  );
}

function Groups({ groups }: { groups: Group[] }) {
  return (
    <>
      {groups.map((group) => (
        <div key={group.title}>
          <h2>{group.title}</h2>
          <EntryList entries={group.entries} />
        </div>
      ))}
    </>
  );
}

export default function PortfolioHome({ content }: { content: SiteContent }) {
  const [darkTheme, setDarkTheme] = useState<boolean | undefined>(undefined);
  const [currentMenu, setCurrentMenu] = useState<MenuKey>("home");

  // 描画前のスクリプトが決めたテーマを、スイッチの状態に反映する
  useEffect(() => {
    setDarkTheme(document.documentElement.getAttribute("data-theme") === "dark");
  }, []);

  useEffect(() => {
    if (darkTheme === undefined) return;
    if (darkTheme) {
      document.documentElement.setAttribute("data-theme", "dark");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
    try {
      window.localStorage.setItem("theme", darkTheme ? "dark" : "light");
    } catch {
      // 保存できない環境では、表示だけ切り替える
    }
  }, [darkTheme]);

  const getContent = () => {
    switch (currentMenu) {
      case "profile":
        return (
          <div className="main-content">
            <h1 className="text-5xl pb-4">{content.profile.title}</h1>
            <h2>{content.profile.experienceTitle}</h2>
            <EntryList entries={content.profile.experience} />
            <h2>{content.profile.educationTitle}</h2>
            <EntryList entries={content.profile.education} />
          </div>
        );
      case "skills":
        return (
          <div className="main-content">
            <h1 className="text-5xl pb-4">{content.skills.title}</h1>
            <Groups groups={content.skills.groups} />
          </div>
        );
      case "works":
        return (
          <div className="main-content">
            <h1 className="text-5xl pb-4">{content.works.title}</h1>
            <Groups groups={content.works.groups} />
          </div>
        );
      case "contact":
        return (
          <div className="main-content">
            <h1 className="text-5xl pb-4">{content.contact.title}</h1>
            <p>{content.contact.lead}</p>
            <ul className="contact-links">
              <li className="contact-email">
                <a href={`mailto:${content.contact.email}`}>
                  <LuMail aria-hidden="true" />
                  <span>
                    {content.contact.emailLabel}: <span id="contact-email-address">{content.contact.email}</span>
                  </span>
                </a>
                <CopyEmail
                  email={content.contact.email}
                  copyLabel={content.contact.copyLabel}
                  copiedLabel={content.contact.copiedLabel}
                  selectedLabel={content.contact.selectedLabel}
                  targetId="contact-email-address"
                />
              </li>
              <li>
                {content.contact.linkedinUrl ? (
                  <a href={content.contact.linkedinUrl} target="_blank" rel="noopener noreferrer">
                    <LuLinkedin aria-hidden="true" />
                    <span>{content.contact.linkedinLabel}</span>
                  </a>
                ) : (
                  <span className="contact-pending">
                    <LuLinkedin aria-hidden="true" />
                    <span>
                      {content.contact.linkedinLabel} {content.contact.pendingNote}
                    </span>
                  </span>
                )}
              </li>
              <li>
                <a href={content.contact.githubUrl} target="_blank" rel="noopener noreferrer">
                  <LuGithub aria-hidden="true" />
                  <span>{content.contact.githubLabel}</span>
                </a>
              </li>
            </ul>
          </div>
        );
      case "home":
      default:
        return (
          <div className="main-content">
            {/* 定型のあいさつはやめ、名前（profilePage.name）と一言で始める */}
            <h1 className="text-5xl pb-4 person-name">{content.profilePage.name}</h1>
            <p className="tagline">{content.home.tagline}</p>
            <p className="intro">{content.home.intro}</p>
            {/* メニューの Contact と同じ行き先（メールと LinkedIn の一覧） */}
            <button type="button" className="primary-btn" onClick={() => setCurrentMenu("contact")}>
              {content.home.cta}
            </button>
          </div>
        );
    }
  };

  const menuKeys: MenuKey[] = ["home", "profile", "skills", "works", "contact"];

  // Home と Contact は画面いっぱいで上下中央（中身が短いため）。ほかのページは中身の量に合わせてスクロールする
  const isCentered = currentMenu === "home" || currentMenu === "contact";

  // ページを切り替えたら先頭に戻す（長いページの途中から次のページが始まらないように）
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentMenu]);

  return (
    <div>
      <div className="container">
        <header>
          <div className="title">{content.headerTitle}</div>
          <div className="header-tools">
            <a className="lang-switch" href={content.languageSwitch.href} hrefLang={content.lang === "ja" ? "en" : "ja"}>
              {content.languageSwitch.label}
            </a>
            <div className="theme-color-switch">
              <LuSunMedium aria-label={content.themeLabel.light} />
              <label className="switch">
                <input
                  type="checkbox"
                  aria-label={content.themeLabel.toggle}
                  onChange={(e) => setDarkTheme(e.target.checked)}
                  checked={darkTheme ?? false}
                />
                <span className="slider"></span>
              </label>
              <LuMoon aria-label={content.themeLabel.dark} />
            </div>
          </div>
        </header>
        <div className={isCentered ? "content is-home" : "content is-page"}>
          <div className="content-inner">
            <section>{getContent()}</section>
            <ul className="menu">
              {menuKeys.map((key) => (
                <li key={key}>
                  <button
                    type="button"
                    className="menu-item"
                    aria-current={currentMenu === key ? "page" : undefined}
                    onClick={() => setCurrentMenu(key)}
                  >
                    <BiRightArrow className="menu-arrow icon-s mr-2" aria-hidden="true" />
                    {content.menu[key]}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
