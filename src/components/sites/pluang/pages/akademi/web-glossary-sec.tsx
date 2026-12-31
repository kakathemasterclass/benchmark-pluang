"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { GlossaryCard } from "../../shared/glossary-card";
import { GLOSSARY_LETTERS, glossaryTerms } from "../../shared/glossary-data";
import { PageLink } from "../../shared/page-link";
import titleBlogStyles from "./title-blog.module.css";
import webGlossarySecStyles from "./web-glossary-sec.module.css";

const SHOWN = 9;

export function WebGlossarySec() {
  const [letter, setLetter] = useState("#");
  return (
    <div className={webGlossarySecStyles.containerMaxWidthOuter}>
      <div className={webGlossarySecStyles.itemOuter}>
        <div className={webGlossarySecStyles.containerMaxWidthInner}>
          <div className={cn(titleBlogStyles.titleWrapper, titleBlogStyles.borderPinklight)}>
            <div className={titleBlogStyles.container}>
              <div className={titleBlogStyles.contentWrapper}>
                <div className={titleBlogStyles.title}>Kamus</div>
                <div className={titleBlogStyles.desc}>Belajar istilah-istilah dalam investasi untuk memahami investasi lebih baik</div>
              </div>
              <PageLink className={titleBlogStyles.seeMoreLink} href="/akademi/kamus">Lihat Semua</PageLink>
            </div>
          </div>
          <div className={webGlossarySecStyles.contentWrapper}>
            <div className={webGlossarySecStyles.filterContainer}>
              {GLOSSARY_LETTERS.map((item) => (
                <button key={item} className={webGlossarySecStyles.filterButton} type="button" aria-pressed={item === letter} onClick={() => setLetter(item)}>
                  <span className={cn(webGlossarySecStyles.filterText, item === letter && webGlossarySecStyles.filterTextActive)}>{item}</span>
                </button>
              ))}
            </div>
            <div className={webGlossarySecStyles.gridContainer}>
              {glossaryTerms(letter).slice(0, SHOWN).map((term) => (
                <div key={term.href} className={webGlossarySecStyles.gridItem}>
                  <PageLink className={webGlossarySecStyles.cardLink} href={term.href}>
                    <GlossaryCard term={term} />
                  </PageLink>
                </div>
              ))}
              <div className={webGlossarySecStyles.seeMoreWrapper}>
                <PageLink className={webGlossarySecStyles.seeMoreLink} href="/akademi/kamus">Lihat Semua</PageLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
