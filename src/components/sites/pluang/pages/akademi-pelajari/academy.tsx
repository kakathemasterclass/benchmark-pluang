"use client";

import { useId, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { PageImage } from "../../shared/page-image";
import { PageLink } from "../../shared/page-link";
import { Pager } from "../../shared/pager";
import { useDismiss } from "../../shared/use-dismiss";
import { COURSES, type Course, type CourseLevel } from "./courses-data";
import { ExpandIcon } from "./icons";
import linkStyles from "../../shared/styles/link.module.css";
import breadcrumbsStyles from "../../shared/styles/breadcrumbs.module.css";
import academyStyles from "./academy.module.css";
import cardStyles from "./academy-card-list.module.css";
import accordionStyles from "./academy-accordian.module.css";
import joinClubBlogBannerStyles from "../../shared/styles/join-club-blog-banner.module.css";

const PAGE_SIZE = 5;

const TABS: { label: string; level?: CourseLevel }[] = [
  { label: "Semua" },
  { label: "Pemula", level: "beginner" },
  { label: "Menengah", level: "intermediate" },
  { label: "Lanjutan", level: "advanced" },
];

const LEVELS: Record<CourseLevel, { label: string; className: string }> = {
  beginner: { label: "Pemula", className: cardStyles.beginnerLevel },
  intermediate: { label: "Menengah", className: cardStyles.intermediateLevel },
  advanced: { label: "Lanjutan", className: cardStyles.advancedLevel },
};

const TOPICS = [
  { label: "Emas", code: "gold" },
  { label: "Aset crypto", code: "crypto" },
  { label: "Ekuitas AS", code: "us_equities" },
  { label: "Reksa Dana", code: "mutual_fund" },
  { label: "Options", code: "options" },
  { label: "Crypto Futures", code: "crypto_futures" },
  { label: "Indonesian Stock", code: "indonesian_stock" },
  { label: "Commodities", code: "commodities" },
];

/** General investing courses are listed under every topic. */
const GENERAL_TOPIC = "investasi";

function TopicSelect({ selected, onChange }: { selected: string[]; onChange: (codes: string[]) => void }) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const id = useId();
  useDismiss(root, open, () => setOpen(false));

  function toggle(code: string) {
    onChange(selected.includes(code) ? selected.filter((item) => item !== code) : [...selected, code]);
  }

  return (
    <div className={academyStyles.filterContainer}>
      <div className={academyStyles.container}>
        <div ref={root} className={academyStyles.formControl}>
          {selected.length === 0 && <span className={academyStyles.label}>Topik:</span>}
          <div
            className={academyStyles.selectWrapper}
            role="combobox"
            tabIndex={0}
            aria-label="Topik"
            aria-expanded={open}
            aria-haspopup="listbox"
            aria-controls={id}
            onClick={() => setOpen(!open)}
            onKeyDown={(event) => {
              if (event.key !== "Enter" && event.key !== " ") return;
              event.preventDefault();
              setOpen(!open);
            }}
          >
            <div className={academyStyles.selectInput}>
              <span className={academyStyles.selectValue}>
                {TOPICS.filter(({ code }) => selected.includes(code)).map(({ label }) => label).join(", ") || " "}
              </span>
            </div>
            <PageImage className={cn("nativeImage", academyStyles.dropdownIcon, open && academyStyles.dropdownIconOpen)} file="chevronDownIcon.webp" width="24px" height="auto" fit="none" />
          </div>
          {open && (
            <div id={id} className={academyStyles.menu} role="listbox" aria-label="Topik" aria-multiselectable>
              {TOPICS.map(({ label, code }) => (
                <div
                  key={code}
                  className={cn(academyStyles.menuItem, selected.includes(code) && academyStyles.menuItemSelected)}
                  role="option"
                  tabIndex={0}
                  aria-selected={selected.includes(code)}
                  onClick={() => toggle(code)}
                  onKeyDown={(event) => event.key === "Enter" && toggle(code)}
                >
                  <span className={academyStyles.menuItemLabel}>{label}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function CourseArticles({ course }: { course: Course }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <div className={accordionStyles.academySection}>
      <div className={accordionStyles.accordion}>
        <div
          className={accordionStyles.accordionSummary}
          role="button"
          tabIndex={0}
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen(!open)}
          onKeyDown={(event) => {
            if (event.key !== "Enter" && event.key !== " ") return;
            event.preventDefault();
            setOpen(!open);
          }}
        >
          <div className={accordionStyles.summaryContent}>
            <span className={accordionStyles.captionText}>Apa yang Akan Kamu Pelajari:</span>
            <div className={open ? accordionStyles.listArticleWrapperHidden : accordionStyles.listArticleWrapper}>
              <span className={accordionStyles.listArticle}>{course.articles.map(({ title }) => title).join(",")}</span>
            </div>
          </div>
          <span className={open ? accordionStyles.expandIconExpanded : accordionStyles.expandIcon}><ExpandIcon /></span>
        </div>
        <div id={id} className={open ? accordionStyles.accordionDetailsExpanded : accordionStyles.accordionDetails} role="region" aria-label={`Artikel ${course.title}`} inert={!open}>
          <div className={accordionStyles.detailsInner}>
            <div className={accordionStyles.linksContainer}>
              {course.articles.map((article) => (
                <PageLink key={article.slug} className={cn(linkStyles.link, accordionStyles.articleLink)} href={`${course.href}/${article.slug}`}>{article.title}</PageLink>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function CourseCard({ course }: { course: Course }) {
  const level = LEVELS[course.level];
  return (
    <div className={academyStyles.courseDetails}>
      <div className={cardStyles.card}>
        <div className={cardStyles.container}>
          <div className={cardStyles.articleContent}>
            <div className={cardStyles.levelContainer}>
              <div className={cn(cardStyles.classTag, level.className)}><span>{level.label}</span></div>
            </div>
            <PageLink className={linkStyles.link} href={course.href}>
              <div className={cardStyles.title}>{course.title}</div>
              <div className={cardStyles.descriptionContent}>
                <p>{course.description}</p>
              </div>
            </PageLink>
            <div className={cardStyles.articleInfo}>
              <div className={cardStyles.articleCount}>
                {course.articles.length} artikel
                <div className={cardStyles.dotSeparator}>·</div>
              </div>
            </div>
            <div className={cardStyles.accordionContainer}>
              <CourseArticles course={course} />
            </div>
          </div>
          <div className={cardStyles.imageContainer}>
            <div style={{ maxWidth: 308, maxHeight: 182, overflow: "hidden" }}>
              <PageImage file={course.image} width={308} height={182} fit="none" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </div>
          </div>
        </div>
        <div className={cardStyles.mobileAccordionContainer}>
          <CourseArticles course={course} />
        </div>
      </div>
    </div>
  );
}

export function Academy() {
  const [tab, setTab] = useState(0);
  const [topics, setTopics] = useState<string[]>([]);
  const [page, setPage] = useState(1);

  const { level } = TABS[tab];
  const courses = COURSES.filter(
    (course) =>
      (!level || course.level === level) &&
      (topics.length === 0 || course.topics.some((topic) => topic === GENERAL_TOPIC || topics.includes(topic))),
  );

  return (
    <div className="main-container">
      <div className={academyStyles.headerContainer}>
        <div className={breadcrumbsStyles.breadcrumbContainer}>
          <span><PageLink className={linkStyles.link} href="/">Home</PageLink><span className={breadcrumbsStyles.separator}>/</span></span>
          <span><PageLink className={linkStyles.link} href="/akademi">Akademi</PageLink><span className={breadcrumbsStyles.separator}>/</span></span>
          <span><span className={breadcrumbsStyles.currentPage}>Pelajari</span></span>
        </div>
        <div className={academyStyles.tabsHolder}>
          <div className={academyStyles.tabsContainer}>
            <div className={academyStyles.tabsList}>
              {TABS.map((item, index) => (
                <button
                  key={item.label}
                  type="button"
                  className={cn(academyStyles.tab, index === tab && academyStyles.active)}
                  aria-pressed={index === tab}
                  onClick={() => {
                    setTab(index);
                    setPage(1);
                  }}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
          <TopicSelect
            selected={topics}
            onChange={(codes) => {
              setTopics(codes);
              setPage(1);
            }}
          />
        </div>
      </div>
      <div className={academyStyles.coursesContainer}>
        {courses.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE).map((course) => (
          <CourseCard key={course.href} course={course} />
        ))}
      </div>
      <div className={academyStyles.paginationContainer}>
        <Pager
          page={page}
          pages={Math.max(1, Math.ceil(courses.length / PAGE_SIZE))}
          onSelect={(next) => {
            setPage(next);
            window.scrollTo({ top: 0 });
          }}
        />
      </div>
      <div className={academyStyles.bannerContainer}>
        <div className={joinClubBlogBannerStyles.container}>
          <div className={joinClubBlogBannerStyles.contentWrapper}>
            <div className={joinClubBlogBannerStyles.imageWrapper}>
              <div style={{ maxWidth: 80, maxHeight: 80, overflow: "hidden" }}>
                <PageImage file="academyInvestmentClub.webp" width={80} height={80} alt="alt" fit="none" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              </div>
            </div>
            <div className={joinClubBlogBannerStyles.textWrapper}>
              <span className={joinClubBlogBannerStyles.title}>Tidak Menemukan yang Kamu Cari?</span>
              <span className={joinClubBlogBannerStyles.subtitle}>Ayo gabung Investment Club kami dan kamu bisa bertanya ke mentor dan anggota aktif!</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
