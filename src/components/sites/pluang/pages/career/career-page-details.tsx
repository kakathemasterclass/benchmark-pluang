"use client";

import { useState, type CSSProperties } from "react";
import { cn } from "@/lib/utils";
import { PageImage } from "../../shared/page-image";
import { PageLink } from "../../shared/page-link";
import { useActiveStep } from "../../shared/use-active-step";
import { InterviewTipsDialog, RECRUITMENT_STEPS, RecruitmentDialog } from "./career-dialogs";
import { CareerGallery } from "./career-gallery";
import careerPageDetailsStyles from "./career-page-details.module.css";
import careerBannerStyles from "./career-banner.module.css";
import { FaqList, type FaqItem } from "../../shared/faq-list";
import customButtonStyles from "../../shared/styles/custom-button.module.css";
import fintechStyles from "./fintech.module.css";
import impactModeStyles from "./impact-mode.module.css";
import careerTabStyles from "./career-tab.module.css";
import ourValueStyles from "./our-value.module.css";
import diversityInclusionStyles from "./diversity-inclusion.module.css";
import meetOurLeadersStyles from "./meet-our-leaders.module.css";
import employeeBenefitsStyles from "./employee-benefits.module.css";
import ourTeamStyles from "./our-team.module.css";
import ourTeamCardStyles from "./our-team-card.module.css";
import readyJoinStyles from "./ready-join.module.css";
import careerFAqStyles from "./career-f-aq.module.css";
import careerFooterBannerStyles from "./career-footer-banner.module.css";

const TAB_BUTTONS = [
  { tabLabel: "Untuk Pemerataan Kesejahteraan" },
  { tabLabel: "Untuk Demokratisasi Keuangan" },
  { tabLabel: "Untuk Masa Depan Lebih Baik" },
];

const VALUE_ITEMS = [
  { image: "deliverWin.webp", valueText: "Raih kemenangan bersama-bersama, jangan hanya mementingkan diri sendiri." },
  { image: "beRight.webp", valueText: "Lakukan hal yang benar dan apa yang diperlukan untuk membuat keputusan tepat." },
  { image: "showCourage.webp", valueText: "Berpikir layaknya pemimpin dan ambil alih kendali penuh dalam pekerjaan." },
  { image: "thinkFounder.webp", valueText: "Tunjukkan keberanian dan lakukan hal-hal yang sulit." },
  { image: "customerFirst.webp", valueText: "Selalu utamakan pengguna, mereka harus selalu menjadi prioritas." },
  {
    image: "challengeQuestion.webp",
    valueText: "Pertimbangkan dan pertanyakan segala hal, tetapi berkomitmenlah saat keputusan telah dibuat.",
  },
];

const GRID_ITEM4S: { image: string; image2: string; leaderName: string; leaderDesignation: string; href: string; className?: string }[] = [
  {
    image: "leader-claudia.webp",
    image2: "leaderMobile1.webp",
    leaderName: "Claudia Kolonas",
    leaderDesignation: "Co-Founder",
    href: "https://id.linkedin.com/in/claudia-kolonas-46b1743a",
    className: meetOurLeadersStyles.leaderInfoTablet6,
  },
  {
    image: "leader-richard.webp",
    image2: "leaderMobile2.webp",
    leaderName: "Richard Chua",
    leaderDesignation: "Co-Founder",
    href: "https://sg.linkedin.com/in/rfpchua",
    className: meetOurLeadersStyles.leaderInfoTablet6,
  },
  {
    image: "leader3.webp",
    image2: "leaderMobile3.webp",
    leaderName: "Aditya Jha",
    leaderDesignation: "CTO",
    href: "https://in.linkedin.com/in/adityajha7",
  },
  {
    image: "leader5.webp",
    image2: "leaderMobile5.webp",
    leaderName: "Eric Proulx",
    leaderDesignation: "CFO",
    href: "https://www.linkedin.com/in/ericproulx23/?originalSubdomain=sg",
  },
  {
    image: "leader6-a33f.webp",
    image2: "leaderMobile6.webp",
    leaderName: "Stella Novita Lukman",
    leaderDesignation: "CCO",
    href: "https://www.linkedin.com/in/stella-lukman-a92b976b/?originalSubdomain=id",
  },
  {
    image: "leader6.webp",
    image2: "leaderMobile6Pwa.webp",
    leaderName: "Ivan Zhang",
    leaderDesignation: "COO",
    href: "https://www.linkedin.com/in/ivanzhangfan",
  },
];

const BENEFIT_ITEMS = [
  {
    borderColor: "#1FC62A",
    benefitTitle: "Kesehatan & kebugaran",
    benefitDescription: "Kami memastikan karyawan kami mendapatkan jaminan kesehatan penuh, tunjangan makan, fasilitas olahraga, dan kegiatan tim yang menarik.",
  },
  {
    borderColor: "#008EFF",
    benefitTitle: "Kesejahteraan finansial",
    benefitDescription: "Kami menyediakan gaji yang kompetitif sesuai dengan nilai kami, bonus tahunan berdasarkan kinerja, dan dukungan relokasi jika diperlukan.",
  },
  {
    borderColor: "#FB5FD4",
    benefitTitle: "Pengembangan karier",
    benefitDescription: "Kami memberdayakan karyawan kami untuk memajukan karier mereka dengan jalur promosi dan kemungkinan transisi karier yang mudah.",
  },
  {
    borderColor: "#C69C6D",
    benefitTitle: "Fleksibilitas & waktu istirahat",
    benefitDescription: "Kami menghargai kebutuhan karyawan kami terkait istirahat dan fleksibilitas dengan menawarkan pilihan kerja hybrid dan cuti berbayar yang komprehensif.",
  },
];

function faqItems(openTips: () => void, openRecruitment: () => void): FaqItem[] {
  return [
    {
      question: "Apakah saya bisa melamar beberapa posisi sekaligus?",
      answer: "Kami merekomendasikan untuk meninjau dengan cermat setiap deskripsi pekerjaan untuk memastikan bahwa pengalaman dan minat kamu selaras dengan persyaratan posisi yang kamu lamar. Kamu tidak bisa melamar lebih dari satu posisi pekerjaan. Namun, jika tim kami yakin bahwa profil kamu lebih sesuai dengan profil pekerjaan lain daripada yang posisi yang kamu lamar, mereka akan menghubungi kamu dan memindahkan lamaran kamu ke posisi pekerjaan lainnya yang paling sesuai.",
    },
    {
      question: "Seberapa cepat saya akan dihubungi untuk wawancara?",
      answer: "Kami menghargai minat kamu untuk bergabung dengan Pluang. Meskipun kami bertujuan untuk menghubungi kamu secepatnya, kami tidak bisa memberikan estimasi waktu yang pasti. Tim kami dengan cermat meninjau semua lamaran, dan jadwal wawancara bervariasi tergantung pada beberapa faktor seperti jumlah pelamar dan persyaratan posisi pekerjaan yang dilamar. Tenang saja, kami menghargai aplikasi kamu dan akan menghubungi kamu setelah kami meninjau kualifikasi kamu.",
    },
    {
      question: "Bagaimana saya harus mempersiapkan diri untuk wawancara?",
      answer: <>{"Di Pluang, wawancara adalah tentang membangun hubungan dua arah. "}<button type="button" className="openModal" onClick={openTips}>Klik di sini</button>{" untuk membaca beberapa tips yang bisa membantu kamu untuk menyelesaikan proses wawancara kami dengan baik."}</>,
    },
    {
      question: "Jenis wawancara apa yang bisa saya harapkan?",
      answer: <>{"Kamu bisa melihat "}<button type="button" className="openModal2" onClick={openRecruitment}>di sini</button>{" untuk mengetahui bagaimana proses wawancara kami akan dilakukan."}</>,
    },
    {
      question: "Berapa lama wawancara biasanya berlangsung?",
      answer: "Durasi proses wawancara kami bervariasi berdasarkan beberapa faktor seperti jumlah pelamar dan kompleksitas posisi pekerjaan yang dilamar. Kami bertujuan untuk melakukan evaluasi menyeluruh tetapi tetap efisien, yang biasanya memakan waktu beberapa minggu hingga satu bulan sejak pengajuan hingga keputusan akhir. Harap diperhatikan bahwa ini hanyalah estimasi, dan jangka waktu sebenarnya mungkin berbeda berdasarkan keadaan tertentu.",
    },
    {
      question: "Apakah saya bisa melamar posisi yang berbasis di negara/kantor lain?",
      answer: "Kami tidak melarang kandidat untuk tertarik dengan berbagai posisi, namun penting untuk dicatat bahwa kemungkinan untuk bekerja dengan kami di lokasi yang berbeda akan bergantung pada berbagai faktor seperti izin kerja, persyaratan visa, dan undang-undang ketenagakerjaan yang berlaku. Faktor-faktor ini bisa bervariasi tergantung pada masing-masing negara atau kantorc cabang kami. Oleh karena itu, jika posisi yang ingin kamu lamar terbuka untuk kandidat dari lokasi yang berbeda, silakan melamar.",
    },
  ];
}

const PANELS = [
  {
    impactItems: [
      {
        image: "commitmentIcon_1.webp",
        impactText: <><span>10jt+</span>{" masyarakat seluruh Indonesia menggunakan Pluang, menjangkau "}<span>33%</span>{" di luar pulau Jawa-Bali."}</>,
      },
      { image: "commitmentIdsIcon.webp", impactText: <><span>2,000+</span>{" aset dan berbagai fitur lainnya"}</> },
      {
        image: "commitmentIcon_3.webp",
        impactText: <>{"Bekerja sama dengan "}<span>Lembaga Kliring Berjangka, Bursa Berjangka, AFTECH</span>{" dan lainnya, Pluang menjamin keamanan dan kepercayaan pengguna."}</>,
      },
      {
        image: "commitmentIcon_4.webp",
        impactText: <>{"Bersama "}<span>GoTo, DANA, ShopeePay, Blibli dan Bukalapak</span>{" Pluang memperluas inklusi keuangan melalui kerjasama strategis."}</>,
      },
    ],
  },
  {
    impactItems: [
      {
        image: "commitmentIcon_5.webp",
        impactText: <><span>120jt+</span>{" kali konten keuangan kami telah dikonsumsi oleh masyarakat dan pengguna."}</>,
      },
      {
        image: "commitmentIcon_6.webp",
        impactText: <><span>5rb+</span>{" pelajar perguruan tinggi telah mendapatka edukasi investasi dari Pluang, serta terdorong menjadi investor muda."}</>,
      },
      {
        image: "commitmentIcon_7.webp",
        impactText: <><span>1jt+</span>{" perempuan telah melangkah menumbuhkan keuangan bersama Pluang."}</>,
      },
      {
        image: "commitmentIcon_8.webp",
        impactText: <>{"Pluang ikut berpartisipasi "}<span>memajukan transformasi digital bagi masyarakat Indonesia</span>{" sebagai mitra resmi fintech "}<span>G20/Y20.</span></>,
      },
    ],
  },
  {
    impactItems: [
      {
        image: "commitmentIcon_9.webp",
        impactText: <><span>56jt+</span>{" transaksi telah tercatat dalam penjualan dan pembelian aset di Pluang untuk mencapai kebebasan finansial."}</>,
      },
      {
        image: "commitmentIcon_10.webp",
        impactText: <>{"Keberadaan Pluang membantu "}<span>53%</span>{" pengguna mengamankan dana darurat, "}<span>65%</span>{" mempersiapkan dana pensiun, "}<span>28%</span>{" menjalankan bisnis pertama."}</>,
      },
      {
        image: "commitmentIcon_11.webp",
        impactText: <>{"Pluang memberikan dampak pada perekonomian keluarga sebesar "}<span>30%</span>{" untuk mempersiapkan dana pendidikan anak, "}<span>24%</span>{" untuk membeli properti pertama."}</>,
      },
      { image: "commitmentIcon_12.webp", impactText: "Pluang berkomitmen untuk terus menjangkau pengguna melalui layanan Investasi." },
    ],
  },
];

export function CareerPageDetails() {
  const [active, setActive] = useActiveStep(3);
  const [step, setStep] = useState<number | null>(null);
  const [tipsOpen, setTipsOpen] = useState(false);
  const panel = PANELS[active];
  return (
    <div className={careerPageDetailsStyles.wrapperContainer}>
      <div className={careerPageDetailsStyles.section} id="storyValue">
        <div className={careerBannerStyles.bannerWrapper}>
          <div className={cn(careerBannerStyles.imageContainerSmall, careerBannerStyles.imageGradientTop)}>
            <PageImage className={careerBannerStyles.bannerLine} file="careerBannerSmall.webp" width={700} height={1000} alt="Platform Pluang - investasi kripto, saham, dan emas" />
          </div>
          <div className={cn(careerBannerStyles.imageContainerTablet, careerBannerStyles.imageGradientMobile)}>
            <div>
              <PageImage className={careerBannerStyles.bannerLine} file="careerBanner.webp" width={1440} height={700} alt="Platform Pluang - investasi kripto, saham, dan emas" />
            </div>
          </div>
          <div className={cn(careerBannerStyles.imageContainerDesktop, careerBannerStyles.imageGradient)}>
            <PageImage className={careerBannerStyles.bannerLine} file="careerBanner.webp" width={1440} height={700} alt="Platform Pluang - investasi kripto, saham, dan emas" />
          </div>
          <div className={careerBannerStyles.contentOverlay}>
            <div className={cn("body-container", careerBannerStyles.contentContainer)}>
              <div className={careerBannerStyles.bannerContent}>
                <h1 className={careerBannerStyles.heading}>Bantu Kami Buka Peluang Investasi!</h1>
                <p className={careerBannerStyles.subtitle}>Temukan karier yang bermanfaat di Pluang, platform investasi yang memadukan inovasi dengan kreativitas.</p>
                <div className={careerBannerStyles.buttonContainer}>
                  <div className={careerBannerStyles.buttonWrapper}>
                    <div className={careerBannerStyles.ctaButton}>
                      <PageLink href="/career/job-list">
                        <button className={cn(customButtonStyles.button, careerBannerStyles.ctaButton)} type="button">Cari Pekerjaan</button>
                      </PageLink>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className={cn("body-container", fintechStyles.fintechContainer)}>
          <div className={fintechStyles.imageSection}>
            <PageImage file="fintechImage.webp" width={664} height={441} alt="Platform Pluang - investasi kripto, saham, dan emas" />
          </div>
          <div className={fintechStyles.contentSection}>
            <span className={fintechStyles.heading}>Kami Selalu Berinovasi</span>
            <span className={fintechStyles.description}>Didirikan pada tahun 2018, Pluang telah mengubah lingkup fintech di Indonesia. Misi kami jelas—memberdayakan generasi milenial dengan akses mudah terhadap tabungan dan investasi serta menghilangkan biaya tinggi.</span>
            <span className={fintechStyles.description}>Sebagai super app terkemuka di Asia Tenggara, kami menawarkan rangkaian produk keuangan terjangkau, memastikan bahwa setiap orang dapat menabung dan berinvestasi untuk masa depan yang lebih baik tanpa memandang pendapatan atau latar pendidikan mereka.</span>
            <div className={fintechStyles.buttonContainer}>
              <PageLink href="/tentang-pluang">
                <button className={cn(customButtonStyles.button, customButtonStyles.buttonOutlined)} type="button">Lihat Selengkapnya</button>
              </PageLink>
            </div>
          </div>
        </div>
        <div className={impactModeStyles.impactWrapper}>
        <div className={impactModeStyles.impactHeader}>
          <span className={impactModeStyles.heading}>Dampak yang Dibuat</span>
          <span className={impactModeStyles.description}>Ini adalah bukti komitmen kami untuk membantu pengguna kami dalam membangun kekayaan mereka melalui investasi.</span>
        </div>
        <div className={impactModeStyles.tabsWrapper}>
          <div className={careerTabStyles.tabContainer}>
            <div className={careerTabStyles.tabsFlexContainer}>
              {TAB_BUTTONS.map((item, index) => (
                <button key={index} className={cn(careerTabStyles.tabButton, active === index && careerTabStyles.tabButtonSelected)} onClick={() => setActive(index)} role="tab" aria-selected={active === index} type="button"><span className={careerTabStyles.tabLabel}>{item.tabLabel}</span></button>
              ))}
            </div>
          </div>
        </div>
        <div className={cn("body-container", impactModeStyles.impactGrid)}>
          {panel.impactItems.map((item, index) => (
            <div key={index} className={impactModeStyles.impactItem}>
              <PageImage file={item.image} width={80} height={80} alt="Platform Pluang - investasi kripto, saham, dan emas" />
              <span className={impactModeStyles.impactText}>{item.impactText}</span>
            </div>
          ))}
        </div>
      </div>
        <div className={cn("body-container", ourValueStyles.wrapper)}>
          <div className={ourValueStyles.header}>
            <div className={ourValueStyles.title}>Nilai Kami</div>
            <span className={ourValueStyles.description}>Pada dasarnya, prinsip-prinsip inilah yang menjadi pegangan kami—mendorong kami untuk memberikan yang terbaik setiap harinya.</span>
          </div>
          <div className={ourValueStyles.valuesGrid}>
            {VALUE_ITEMS.map((item, index) => (
              <div key={index} className={ourValueStyles.valueItem}>
                <PageImage file={item.image} width={48} height={48} alt="Platform Pluang - investasi kripto, saham, dan emas" />
                <span className={ourValueStyles.valueText}>{item.valueText}</span>
              </div>
            ))}
          </div>
        </div>
        <div className={diversityInclusionStyles.banner}>
          <div className={cn("body-container", diversityInclusionStyles.container)}>
            <div className={diversityInclusionStyles.heading}>{"Keberagaman & Inklusivitas di Pluang"}</div>
            <div className={diversityInclusionStyles.description}>
              {"Di Pluang, kekuatan kami adalah menghargai beragam latar belakang, memberdayakan setiap anggota tim untuk memberikan kontribusi terbaik mereka. "}
              <span>Lingkungan kerja kami mencakup orang-orang dari berbagai budaya dan latar belakang, menjadikan kami lebih kuat.</span>
              {" Merangkul perbedaan memacu kreativitas dan inovasi, menjadikan lingkungan kerja kami di Pluang penuh semangat dan membangun."}
            </div>
          </div>
        </div>
      </div>
      <div className={careerPageDetailsStyles.section} id="people">
        <div className={cn("body-container", meetOurLeadersStyles.leaderImages)}>
          <div className={meetOurLeadersStyles.header}>
            <div className={meetOurLeadersStyles.title}>Para Pemimpin Kami</div>
            <div className={meetOurLeadersStyles.subtitle}>Kenali para visioner yang mendorong pertumbuhan dan kesuksesan Pluang.</div>
          </div>
          <div className={meetOurLeadersStyles.grid}>
            {GRID_ITEM4S.map((item, index) => (
              <div key={index} className={cn(meetOurLeadersStyles.gridItem, meetOurLeadersStyles.gridItem4)}>
                <div className={meetOurLeadersStyles.leaderCard}>
                  <div className={cn(meetOurLeadersStyles.leaderImageWrapper, meetOurLeadersStyles.leaderImageDesktop)}>
                    <PageImage file={item.image} width={100} height={100} alt="Platform Pluang - investasi kripto, saham, dan emas" />
                  </div>
                  <div className={cn(meetOurLeadersStyles.leaderImageWrapper, meetOurLeadersStyles.leaderImageMobile)}>
                    <PageImage file={item.image2} width={100} height={100} alt="Ikon produk investasi di Pluang" />
                  </div>
                  <div className={meetOurLeadersStyles.leaderInfo}>
                    <div className={meetOurLeadersStyles.leaderInfoContent}>
                      <div className={meetOurLeadersStyles.leaderDetails}>
                        <div className={meetOurLeadersStyles.leaderName}>{item.leaderName}</div>
                        <div className={meetOurLeadersStyles.leaderDesignation}>{item.leaderDesignation}</div>
                        <div className={meetOurLeadersStyles.socialIcon}>
                          <PageLink className={meetOurLeadersStyles.socialIconLink} href={item.href} target="_blank">
                            <div className={meetOurLeadersStyles.socialIconImageWrapper}>
                              <PageImage file="linkedinShareIcon.webp" width={100} height={100} alt="Platform Pluang - investasi kripto, saham, dan emas" />
                            </div>
                          </PageLink>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className={cn(meetOurLeadersStyles.leaderInfoTablet, item.className)}>
                    <div className={meetOurLeadersStyles.leaderInfoTabletContent}>
                      <div className={meetOurLeadersStyles.leaderDetails}>
                        <div className={meetOurLeadersStyles.leaderName}>{item.leaderName}</div>
                        <div className={meetOurLeadersStyles.leaderDesignation}>{item.leaderDesignation}</div>
                      </div>
                      <div className={meetOurLeadersStyles.leaderInfoTabletIcon}>
                        <PageLink className={meetOurLeadersStyles.socialIconLink} href={item.href}>
                          <div className={meetOurLeadersStyles.socialIconImageWrapper}>
                            <PageImage file="linkedinShareIcon.webp" width={100} height={100} alt="Platform Pluang - investasi kripto, saham, dan emas" />
                          </div>
                        </PageLink>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className={careerPageDetailsStyles.section} id="culture">
        <CareerGallery />
      </div>
      <div className={careerPageDetailsStyles.section} id="benefits">
        <div className={cn("body-container", employeeBenefitsStyles.container)}>
          <div className={employeeBenefitsStyles.contentWrapper}>
            <div className={employeeBenefitsStyles.leftContent}>
              <div className={employeeBenefitsStyles.heading}>Benefit Karyawan</div>
              <div className={employeeBenefitsStyles.description}>Kami berupaya menciptakan lingkungan di mana karyawan merasa dihargai, didukung, dan termotivasi untuk bisa memberikan yang terbaik dalam pekerjaan mereka.</div>
              <div className={employeeBenefitsStyles.mobileImageWrapper}>
                <PageImage className={employeeBenefitsStyles.mobileImage} file="benefitPerks.webp" width={320} height={200} alt="Platform Pluang - investasi kripto, saham, dan emas" />
              </div>
              <div className={employeeBenefitsStyles.benefitsContainer}>
                <div className={employeeBenefitsStyles.benefitsGrid}>
                  {BENEFIT_ITEMS.map((item, index) => (
                    <div key={index} className={employeeBenefitsStyles.benefitItem}>
                      <div className={employeeBenefitsStyles.benefitTitleWrapper} style={{ "--border-color": item.borderColor } as CSSProperties}>
                        <div className={employeeBenefitsStyles.benefitTitle}>{item.benefitTitle}</div>
                      </div>
                      <div className={employeeBenefitsStyles.benefitDescription}>{item.benefitDescription}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className={employeeBenefitsStyles.rightImageWrapper}>
              <PageImage className={employeeBenefitsStyles.image} file="benefitPerks.webp" width={282} height={181} alt="Platform Pluang - investasi kripto, saham, dan emas" />
            </div>
          </div>
        </div>
      </div>
      <div className={careerPageDetailsStyles.section} id="recruitment">
        <div className={ourTeamStyles.wrapper}>
          <div className={ourTeamStyles.bgImageWrapper}>
            <PageImage className="nativeImage" file="greenLine1.webp" width={"100%"} height={"200px"} alt="Galeri tampilan platform trading Pluang" fit="none" />
          </div>
          <div className={ourTeamStyles.contentWrapper}>
            <div className={cn("body-container", ourTeamStyles.container)}>
              <div className={ourTeamStyles.header}>
                <div className={ourTeamStyles.heading}>Tertarik untuk Bergabung dengan Tim Kami?</div>
                <div className={ourTeamStyles.description}>Berikut adalah beberapa informasi dari tim HR kami. Di Pluang, proses rekrutmen kami sangat penting. Ini disesuaikan untuk memastikan keadilan dan pengalaman kandidat yang baik. Inilah gambaran proses rekrutmen kami:</div>
              </div>
              <div className={ourTeamCardStyles.container}>
                {RECRUITMENT_STEPS.map(({ title }, index) => (
                  <div
                    key={title}
                    className={ourTeamCardStyles.cardItem}
                    role="button"
                    tabIndex={0}
                    aria-haspopup="dialog"
                    onClick={() => setStep(index)}
                    onKeyDown={(event) => event.key === "Enter" && setStep(index)}
                  >
                    <div className={ourTeamCardStyles.teamBox}>
                      <div className={ourTeamCardStyles.numberBadge}>
                        <span className={ourTeamCardStyles.numberText}>{index + 1}</span>
                      </div>
                      <div className={ourTeamCardStyles.cardContent}>
                        <div className={ourTeamCardStyles.titleContainer}>
                          <span className={ourTeamCardStyles.cardTitle}>{title}</span>
                        </div>
                        <div className={ourTeamCardStyles.arrowBox}>
                          <div className={ourTeamCardStyles.arrowImage}>
                            <PageImage file="rightArrowPurple.webp" width={17} height={12} alt="Platform Pluang - investasi kripto, saham, dan emas" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className={readyJoinStyles.wrapper}>
                <div className={readyJoinStyles.container}>
                  <div className={readyJoinStyles.contentSection}>
                    <div className={readyJoinStyles.headerWrapper}>
                      <PageImage className={readyJoinStyles.iconImage} file="joinIcon.webp" width={80} height={80} alt="Platform Pluang - investasi kripto, saham, dan emas" />
                      <div className={readyJoinStyles.textContent}>
                        <div className={readyJoinStyles.title}>Siap bergabung dengan kami?</div>
                        <div className={readyJoinStyles.subtitle}>Cari posisi impianmu atau pelajari pedoman wawancara kami.</div>
                      </div>
                    </div>
                  </div>
                  <div className={readyJoinStyles.buttonSection}>
                    <div className={readyJoinStyles.buttonContainer}>
                      <PageLink href="https://pluanghrms.darwinbox.com/ms/candidate/careers" target="_blank">
                        <div className={readyJoinStyles.buttonPrimary}>
                          <button className={customButtonStyles.button} type="button">Cari Pekerjaan</button>
                        </div>
                      </PageLink>
                      <div className={readyJoinStyles.buttonSecondary}>
                        <button className={customButtonStyles.button} type="button" aria-haspopup="dialog" onClick={() => setTipsOpen(true)}>Pedoman Wawancara</button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className={cn("body-container", careerFAqStyles.faqSection)} role="presentation">
          <div className={careerFAqStyles.faqTitle}>FAQ (untuk Para Kandidat)</div>
          <FaqList items={faqItems(() => setTipsOpen(true), () => setStep(0))} />
        </div>
        <div className={careerFooterBannerStyles.bannerWrapper}>
          <div className={careerFooterBannerStyles.bannerContainer}>
            <div className={careerFooterBannerStyles.bannerContent}>
              <div className={careerFooterBannerStyles.imageSection}>
                <PageImage className={careerFooterBannerStyles.desktopImage} file="reachOutBanner.webp" width={600} height={380} alt="Tidak ada data - periksa kembali di Pluang" />
                <PageImage className={careerFooterBannerStyles.mobileImage} file="reachOutBannerMobile.webp" width={600} height={380} alt="Tidak ada data - periksa kembali di Pluang" />
              </div>
              <div className={careerFooterBannerStyles.textSection}>
                <div className={careerFooterBannerStyles.textContent}>
                  <div className={careerFooterBannerStyles.contentInner}>
                    <span className={careerFooterBannerStyles.title}>Hubungi kami!</span>
                    <span className={careerFooterBannerStyles.description}>Jika kamu ingin menghubungi kami untuk informasi lebih lanjut atau untuk menyampaikan minat kamu, kami akan dengan senang hati menghubungi kamu untuk menjawab pertanyaan kamu atau memberikan bantuan lebih lanjut. Jangan ragu untuk mengirimkan email kepada kami:</span>
                    <div className={careerFooterBannerStyles.emailLink}>
                      <PageLink href="mailto:careers@pluang.com">
                        <span className={careerFooterBannerStyles.emailText}>careers@pluang.com</span>
                      </PageLink>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <RecruitmentDialog step={step} onStep={setStep} onClose={() => setStep(null)} />
      <InterviewTipsDialog open={tipsOpen} onClose={() => setTipsOpen(false)} />
    </div>
  );
}
