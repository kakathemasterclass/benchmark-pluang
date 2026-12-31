import { AssetImage } from "./asset-image";
import { ArrowIcon, CheckIcon } from "./icons";
import { PageLink } from "./shared/page-link";
import { ShaderCanvas } from "./shader-canvas";
import { FEE_THREADS } from "./shaders";
import styles from "./trust-sections.module.css";

const BENEFITS = [
  "Priority Service Line dan Relationship Manager",
  "Biaya lebih rendah",
  "Yield hingga 3,38% p.a.",
  "Expert Signals dan insight pasar eksklusif",
];

const PILLARS = [
  {
    title: "Berizin dan diawasi di Indonesia",
    description:
      "Pluang adalah aplikasi trading dan investasi terpercaya yang berizin dan diawasi oleh regulator terkait di Indonesia, termasuk OJK, Bappebti, dan Bank Indonesia, sesuai produk dan layanan yang disediakan.",
  },
  {
    title: "Keamanan bersertifikat ISO",
    description:
      "Pluang memiliki sertifikasi ISO/IEC 27001 untuk Sistem Manajemen Keamanan Informasi (ISMS), yang mengacu pada standar keamanan informasi internasional.",
  },
  {
    title: "Perlindungan aset",
    description:
      "Dana nasabah diasuransikan oleh entitas berizin terkait dan tetap terlindungi jika Pluang menghentikan operasionalnya.",
  },
];

export function ExclusiveBenefits() {
  return (
    <section className={styles.benefits}>
      <div className={styles.benefitsContent}>
        <div className={styles.intro}>
          <AssetImage file="pluangPlusLogo.webp" width={182} height={48} alt="Logo Pluang+" />
          <h2 className={styles.title}>
            Nikmati layanan prioritas
            <br />
            <span>dan benefit eksklusif</span>
          </h2>
          <p>Jadi member Pluang+ dengan nilai investasi mulai dari Rp100.000.000 dan nikmati berbagai benefit eksklusif</p>
        </div>
        <div className={styles.card}>
          <div className={styles.cardTitle}>Benefit yang kamu dapatkan:</div>
          <ul>
            {BENEFITS.map((benefit) => (
              <li key={benefit}>
                <CheckIcon />
                {benefit}
              </li>
            ))}
          </ul>
          <PageLink href="/pluang-plus" className={styles.button}>
            Pelajari tentang Pluang+
          </PageLink>
        </div>
      </div>
    </section>
  );
}

export function TransparentFees() {
  return (
    <section className={styles.fees}>
      <ShaderCanvas fragment={FEE_THREADS} className={styles.threads} />
      <div className={styles.feesContent}>
        <h2 className={styles.title}>
          Biaya transparan
          <br />
          dan kompetitif
        </h2>
        <p>Tanpa biaya tersembunyi. Pengguna baru dapat menikmati biaya transaksi 0%.</p>
        <PageLink href="/biaya" className={styles.link}>
          Pelajari lebih lanjut
          <ArrowIcon />
        </PageLink>
      </div>
    </section>
  );
}

export function MoneyProtected() {
  return (
    <section className={styles.money}>
      <AssetImage file="shiledSecurity.webp" width={713} height={695} className={styles.shield} />
      <div className={styles.scrim} />
      <div className={styles.moneyContent}>
        <h2 className={styles.title}>
          Berizin.
          <br />
          Disimpan terpisah. Dilindungi.
        </h2>
        <ul className={styles.pillars}>
          {PILLARS.map((pillar) => (
            <li key={pillar.title}>
              <h3>{pillar.title}</h3>
              <p>{pillar.description}</p>
            </li>
          ))}
        </ul>
        <PageLink href="/keamanan" className={styles.button}>
          Pelajari Tentang Keamanan Kami
        </PageLink>
      </div>
    </section>
  );
}
