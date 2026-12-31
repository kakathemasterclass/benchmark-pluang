import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";
import { ChatLink, ChatSupportLink } from "../../shared/chat-support-link";
import { PageLink } from "../../shared/page-link";
import { SOURCE_ORIGIN } from "../../links";
import { Chevron2Icon, Glyph10Icon, Glyph11Icon, Glyph12Icon, Glyph6Icon, Glyph7Icon, Glyph8Icon, Glyph9Icon } from "./icons";
import customButtonStyles from "../../shared/styles/custom-button.module.css";
import floatingBadgeStyles from "../../shared/styles/floating-badge.module.css";
import loginCardStyles from "./login-card.module.css";
import heroSectionStyles from "./hero-section.module.css";
import chatByTopicStyles from "./chat-by-topic.module.css";
import popularQuestionsStyles from "./popular-questions.module.css";
import popularTopicsStyles from "./popular-topics.module.css";
import stillNeedHelpStyles from "./still-need-help.module.css";
import helpPageStyles from "./help-page.module.css";

const TILES = [
  { icon: <Glyph6Icon style={{ display: "block" }} />, span: "Cek status verifikasiku" },
  { icon: <Glyph7Icon style={{ display: "block" }} />, span: "Cek transaksi top up" },
  { icon: <Glyph8Icon style={{ display: "block" }} />, span: "Cek transaksi tarik dana" },
  { icon: <Glyph9Icon style={{ display: "block" }} />, span: "Atur pengaturan akun" },
];

const ITEMS = [
  { number: "01", text: "Saya sudah tarik saldo tapi belum masuk ke rekening" },
  { number: "02", text: "Top up sudah berhasil tapi saldo belum masuk" },
  { number: "03", text: "Pendaftaran RDN saya ditolak. Harus bagaimana?" },
  { number: "04", text: "Kenapa verifikasi saya masih pending?" },
  { number: "05", text: "Kenapa portofolio saya minus?" },
];

const ITEMS_2 = [
  {
    href: "/faq/identity-verification/basic-verification",
    icon: <Glyph6Icon style={{ display: "block" }} />,
    title: "Verifikasi dasar",
  },
  {
    href: "/faq/identity-verification/global-asset-verification",
    icon: <Glyph10Icon style={{ display: "block" }} />,
    title: "Verifikasi Aset Global",
  },
  {
    href: "/faq/top-up/top-up-va",
    icon: <Glyph7Icon style={{ display: "block" }} />,
    title: "Top Up Virtual Account",
  },
  {
    href: "/faq/account/changedelete-bank-account",
    icon: <Glyph11Icon style={{ display: "block" }} />,
    title: "Ubah/Hapus Rekening Bank",
  },
];

export function Help() {
  return (
    <div className={helpPageStyles.helpPageContent}>
      <div className={helpPageStyles.home}>
        <div className={cn(heroSectionStyles.hcHero, heroSectionStyles.web)}>
          <div className={heroSectionStyles.hcHeroContent}>
            <h1 className={heroSectionStyles.mainTitle}>Kami siap membantumu</h1>
            <div className={loginCardStyles.loginCard}>
              <div className={loginCardStyles.cardBody}>
                <p className={loginCardStyles.title}>Log in untuk bantuan yang lebih personal</p>
                <a className={loginCardStyles.loginBtn} href={`${SOURCE_ORIGIN}/login`}>Masuk</a>
                <ChatLink className={loginCardStyles.cantLogin}>Saya tidak bisa log in ke aplikasi Pluang</ChatLink>
              </div>
            </div>
          </div>
        </div>
        <div className={helpPageStyles.sections}>
          <section className={chatByTopicStyles.wrap} aria-label="Bantuan berdasarkan topik">
            <p className={chatByTopicStyles.label}>Bantuan berdasarkan topik</p>
            <div className={chatByTopicStyles.grid}>
              {TILES.map((item, index) => (
                <ChatLink key={index} className={chatByTopicStyles.tile}>
                  <span className={chatByTopicStyles.icon}>{item.icon}</span>
                  <span>{item.span}</span>
                </ChatLink>
              ))}
            </div>
          </section>
          <div className={helpPageStyles.popular}>
            <section className={popularQuestionsStyles.wrap} aria-label="Pertanyaan Populer">
              <p className={popularQuestionsStyles.label}>Pertanyaan Populer</p>
              <ol className={popularQuestionsStyles.list}>
                {ITEMS.map((item, index) => (
                  <li key={index}>
                    <ChatLink className={popularQuestionsStyles.item}>
                      <span className={popularQuestionsStyles.number} aria-hidden={true}>{item.number}</span>
                      <span className={popularQuestionsStyles.text}>{item.text}</span>
                      <span className={popularQuestionsStyles.chevron}><Chevron2Icon style={{ display: "block" }} /></span>
                    </ChatLink>
                  </li>
                ))}
              </ol>
            </section>
            <section className={popularTopicsStyles.wrap} aria-label="Topik populer">
              <p className={popularTopicsStyles.label}>Topik populer</p>
              <ul className={popularTopicsStyles.list}>
                {ITEMS_2.map((item, index) => (
                  <li key={index}>
                    <PageLink className={popularTopicsStyles.item} href={item.href}>
                      <span className={popularTopicsStyles.icon}>{item.icon}</span>
                      <span className={popularTopicsStyles.title}>{item.title}</span>
                      <span className={popularTopicsStyles.chevron}><Chevron2Icon style={{ display: "block" }} /></span>
                    </PageLink>
                  </li>
                ))}
                <li className={popularTopicsStyles.mobileOnly}>
                  <PageLink className={popularTopicsStyles.item} href="/faq/security-fraud/fraud">
                    <span className={popularTopicsStyles.icon}><Glyph12Icon style={{ display: "block" }} /></span>
                    <span className={popularTopicsStyles.title}>Penipuan</span>
                    <span className={popularTopicsStyles.chevron}><Chevron2Icon style={{ display: "block" }} /></span>
                  </PageLink>
                </li>
                <li>
                  <PageLink className={popularTopicsStyles.item} href="/faq#cash-out">
                    <span className={popularTopicsStyles.icon}><Glyph8Icon style={{ display: "block" }} /></span>
                    <span className={popularTopicsStyles.title}>Tarik Dana</span>
                    <span className={popularTopicsStyles.chevron}><Chevron2Icon style={{ display: "block" }} /></span>
                  </PageLink>
                </li>
              </ul>
              <PageLink className={popularTopicsStyles.seeAll} href="/faq">Lihat semua topik</PageLink>
            </section>
          </div>
          <section className={stillNeedHelpStyles.wrap} aria-label="Masih butuh bantuan?">
            <p className={stillNeedHelpStyles.title}>Masih butuh bantuan?</p>
            <ChatSupportLink size={24} className={stillNeedHelpStyles.button} />
          </section>
          <section className={stillNeedHelpStyles.float} style={{ "--pin-gap": "32px", left: 80, width: 1265 } as CSSProperties} aria-label="Masih butuh bantuan?">
            <p className={stillNeedHelpStyles.title}>Masih butuh bantuan?</p>
            <ChatSupportLink size={24} className={stillNeedHelpStyles.button} />
          </section>
        </div>
      </div>
      <div className={floatingBadgeStyles.badgeContainer}>
        <ChatSupportLink size={20} className={cn(customButtonStyles.button, floatingBadgeStyles.badgeBtn)} />
      </div>
      <div className={floatingBadgeStyles.pillContainer}>
        <ChatSupportLink size={20} className={cn(customButtonStyles.button, floatingBadgeStyles.badgeBtn)} />
      </div>
    </div>
  );
}
