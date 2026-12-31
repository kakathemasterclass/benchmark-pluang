"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { GlossaryCard } from "../../shared/glossary-card";
import { GLOSSARY_LETTERS, glossaryTerms } from "../../shared/glossary-data";
import { PageImage } from "../../shared/page-image";
import { PageLink } from "../../shared/page-link";
import { Pager } from "../../shared/pager";
import linkStyles from "../../shared/styles/link.module.css";
import breadcrumbsStyles from "../../shared/styles/breadcrumbs.module.css";
import webGlossaryListStyles from "./web-glossary-list.module.css";
import joinClubBlogBannerStyles from "../../shared/styles/join-club-blog-banner.module.css";

const LINKS = [
  {
    span: <><PageLink className={linkStyles.link} href="/">Home</PageLink><span className={breadcrumbsStyles.separator}>/</span></>,
  },
  {
    span: <><PageLink className={linkStyles.link} href="/akademi">Akademi</PageLink><span className={breadcrumbsStyles.separator}>/</span></>,
  },
  { span: <span className={breadcrumbsStyles.currentPage}>Kamus</span> },
];

const PAGE_SIZE = 21;

export function WebGlossaryList() {
  const [letter, setLetter] = useState("#");
  const [page, setPage] = useState(1);
  const terms = glossaryTerms(letter);

  return (
    <div className={webGlossaryListStyles.container}>
      <div className={webGlossaryListStyles.bcContainer}>
        <div className={cn(breadcrumbsStyles.breadcrumbContainer, breadcrumbsStyles.topMargin)}>
          {LINKS.map((item, index) => (
            <span key={index}>{item.span}</span>
          ))}
        </div>
      </div>
      <div className={webGlossaryListStyles.filterContainer}>
        {GLOSSARY_LETTERS.map((item) => (
          <button
            key={item}
            type="button"
            className={item === letter ? webGlossaryListStyles.filterButtonActive : webGlossaryListStyles.filterButton}
            aria-pressed={item === letter}
            onClick={() => {
              setLetter(item);
              setPage(1);
            }}
          >
            <span className={item === letter ? webGlossaryListStyles.filterButtonText : webGlossaryListStyles.filterButtonTextInactive}>{item}</span>
          </button>
        ))}
      </div>
      <div className={webGlossaryListStyles.searchTextContainer}><span className={webGlossaryListStyles.searchText}>{letter}</span></div>
      <div className={webGlossaryListStyles.gridContainer}>
        {terms.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE).map((term) => (
          <div key={term.href} className={webGlossaryListStyles.gridItem}>
            <PageLink className={cn(linkStyles.link, webGlossaryListStyles.gridLink)} href={term.href}>
              <GlossaryCard term={term} />
            </PageLink>
          </div>
        ))}
      </div>
      <div className={webGlossaryListStyles.paginationContainer}>
        <Pager
          page={page}
          pages={Math.max(1, Math.ceil(terms.length / PAGE_SIZE))}
          onSelect={(next) => {
            setPage(next);
            window.scrollTo({ top: 0 });
          }}
        />
      </div>
      <div className={webGlossaryListStyles.bannerContainer}>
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
